// agent-notes: { ctx: "Battles library for multiplayer room creation, joining, and realtime game state", deps: ["@/lib/supabase/client"], state: active, last: "sato@2026-10-31" }

import { createClient } from '@/lib/supabase/client';

export type BattleStatus = 'waiting' | 'active' | 'finished';

export interface Battle {
  id: string;
  created_by: string;
  problem_id: string;
  status: BattleStatus;
  max_players: number;
  time_limit_seconds: number;
  started_at: string | null;
  room_code: string;
  language?: string;
  created_at: string;
}

export interface BattleParticipant {
  id: string;
  battle_id: string;
  user_id: string;
  joined_at: string;
  solved_at: string | null;
  passed_tests: number;
  total_tests: number | null;
  submission_code: string | null;
  finished: boolean;
  profiles?: {
    id: string;
    display_name: string | null;
    current_level: number;
  };
}

function generateRoomCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function createBattle(problemId: string, maxPlayers: number, timeLimitSeconds: number, language: string = 'javascript'): Promise<{ id: string, room_code: string } | null> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) {
    console.warn('createBattle: User is not authenticated.');
    return null;
  }

  const roomCode = generateRoomCode();

  const basePayload = {
    created_by: userData.user.id,
    problem_id: problemId,
    max_players: maxPlayers,
    time_limit_seconds: timeLimitSeconds,
    room_code: roomCode,
    status: 'waiting' as BattleStatus,
  };

  // Attempt insert with language if table schema includes it
  let { data, error } = await supabase
    .from('battles')
    .insert({
      ...basePayload,
      language
    })
    .select('id, room_code')
    .single();

  // If column does not exist (PGRST204) in schema cache, retry without language column
  if (error && (error.code === 'PGRST204' || error.message?.includes('language'))) {
    console.warn("Retrying battle creation without 'language' column due to database schema mismatch.");
    const fallback = await supabase
      .from('battles')
      .insert(basePayload)
      .select('id, room_code')
      .single();
    data = fallback.data;
    error = fallback.error;
  }

  if (error) {
    console.error('Error creating battle:', JSON.stringify(error, null, 2));
    console.error('Details - message:', error.message, 'code:', error.code, 'details:', error.details);
    return null;
  }

  // Automatically join the battle
  await joinBattle(roomCode);

  return data;
}

export async function getBattleByRoomCode(roomCode: string): Promise<Battle | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('battles')
    .select('*')
    .eq('room_code', roomCode.toUpperCase())
    .single();

  if (error) {
    return null;
  }

  return data as Battle;
}

export async function joinBattle(roomCode: string): Promise<boolean> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return false;

  const battle = await getBattleByRoomCode(roomCode);
  if (!battle || battle.status !== 'waiting') return false;

  const { error } = await supabase
    .from('battle_participants')
    .insert({
      battle_id: battle.id,
      user_id: userData.user.id
    });

  if (error) {
    // If unique constraint violated (already joined), we just return true
    if (error.code === '23505') return true;
    console.error('Error joining battle:', JSON.stringify(error, null, 2));
    return false;
  }

  return true;
}

export async function startBattle(battleId: string): Promise<boolean> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return false;

  const { error } = await supabase
    .from('battles')
    .update({ 
      status: 'active',
      started_at: new Date().toISOString()
    })
    .eq('id', battleId)
    .eq('created_by', userData.user.id);

  if (error) {
    console.error('Error starting battle:', error);
    return false;
  }

  return true;
}

export async function updateParticipantProgress(battleId: string, passedTests: number, totalTests: number, code: string, finished: boolean, solvedAt?: string): Promise<boolean> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user) return false;

  const updateData: any = {
    passed_tests: passedTests,
    total_tests: totalTests,
    submission_code: code,
    finished
  };

  if (solvedAt) {
    updateData.solved_at = solvedAt;
  }

  const { error } = await supabase
    .from('battle_participants')
    .update(updateData)
    .eq('battle_id', battleId)
    .eq('user_id', userData.user.id);

  if (error) {
    console.error('Error updating progress:', error);
    return false;
  }

  return true;
}

export async function getBattleParticipants(battleId: string): Promise<BattleParticipant[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('battle_participants')
    .select('*, profiles(id, display_name, current_level)')
    .eq('battle_id', battleId);

  if (error) {
    console.error('Error fetching participants:', error);
    return [];
  }

  return data as BattleParticipant[];
}

export async function finishBattle(battleId: string): Promise<boolean> {
  const supabase = createClient();
  
  const { error } = await supabase
    .from('battles')
    .update({ status: 'finished' })
    .eq('id', battleId);

  return !error;
}

export async function sendBattleInvite(
  friendUserId: string,
  roomCode: string,
  problemTitle: string
): Promise<boolean> {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  const sender = userData?.user;
  if (!sender || !friendUserId || !roomCode) return false;

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', sender.id)
    .single();
  const senderName = profile?.display_name || 'A friend';

  // Persist notification if permitted by RLS
  try {
    await supabase.from('notifications').insert({
      user_id: friendUserId,
      type: 'battle_invite',
      title: `Battle invite from ${senderName}`,
      payload: {
        sender_id: sender.id,
        sender_name: senderName,
        room_code: roomCode,
        problem_title: problemTitle,
      },
      is_read: false,
    });
  } catch {}

  // Also broadcast in real-time so the friend receives an instant battle call
  try {
    const channel = supabase.channel(`battle-invites:${friendUserId}`);
    await channel.subscribe();
    await channel.send({
      type: 'broadcast',
      event: 'invite',
      payload: {
        id: `battle-${roomCode}-${Date.now()}`,
        user_id: friendUserId,
        type: 'battle_invite',
        title: `Battle invite from ${senderName}`,
        payload: {
          sender_id: sender.id,
          sender_name: senderName,
          room_code: roomCode,
          problem_title: problemTitle,
        },
        is_read: false,
        created_at: new Date().toISOString(),
      },
    });
    await supabase.removeChannel(channel);
  } catch {}

  return true;
}
