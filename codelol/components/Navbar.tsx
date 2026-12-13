// agent-notes: { ctx: "Navbar with localized navigation links, animated mobile drawer, user progress, and auth controls", deps: ["@/lib/supabase/server", "next/link", "@/components/NavbarClientLinks"], state: active, last: "sato@2026-10-31" }
import Link from 'next/link'
import Image from 'next/image'
import { Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { UserProgress } from './UserProgress'
import { Notifications } from './Notifications'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavbarClientLinks } from './NavbarClientLinks'

export const navLinks = [
  { name: 'Learn', path: '/learn' },
  { name: 'Practice', path: '/practice' },
  { name: 'Problems', path: '/problems' },
  { name: 'Battle', path: '/battle' },
  { name: 'Leaderboard', path: '/leaderboard' },
  { name: 'Friends', path: '/friends' },
  { name: 'Playground', path: '/playground' },
]

export default async function Navbar() {
  const supabase = await createClient()
  const cookieStore = await cookies()
  const cookieLang = cookieStore.get('learning_language')?.value
  const { data: { user } } = await supabase.auth.getUser()

  let activeLang = cookieLang
  if (!activeLang && user) {
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('learning_language')
        .eq('id', user.id)
        .single()
      if (profile?.learning_language) {
        activeLang = profile.learning_language
      }
    } catch {
      // Non-blocking
    }
  }

  const handleLogout = async () => {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/')
  }

  return (
    <nav className="w-full h-16 border-b border-white/[0.08] bg-[#0c0d10]/95 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-6">
        <Link href="/" className="font-bold text-lg tracking-tight flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="CodeLOL Logo"
            width={34}
            height={34}
            className="rounded-full shadow-[0_0_16px_rgba(168,85,247,0.4)]"
            priority
          />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent font-extrabold">
            CodeLOL
          </span>
        </Link>
        {/* Nav links: visible to all users */}
        <NavbarClientLinks navLinks={navLinks} activeLang={activeLang} />
      </div>
      <div className="flex items-center gap-3 sm:gap-4 text-[#a1a6b3]">
        {/* Language switcher for all users */}
        <LanguageSwitcher />
        {user && <UserProgress />}
        <Link 
          href="/settings" 
          className="px-2.5 py-1.5 rounded-lg text-[#a1a6b3] hover:text-[#f4f4f6] hover:bg-[#191c23] transition-colors text-sm flex items-center gap-1.5" 
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={16} strokeWidth={1.5} aria-hidden="true" />
          <span className="hidden md:inline text-xs font-medium">Settings</span>
        </Link>

        {user ? (
          <>
            <Notifications />
            <span className="text-xs font-medium text-[#a1a6b3] hidden xl:inline-block max-w-[160px] truncate">{user.email}</span>
            <form action={handleLogout}>
              <button className="text-xs sm:text-sm bg-[#13151a] hover:bg-[#191c23] border border-white/[0.08] text-[#f4f4f6] px-3.5 py-1.5 rounded-lg transition-colors font-medium">
                Log out
              </button>
            </form>
          </>
        ) : (
          <Link href="/login" className="text-xs sm:text-sm bg-[#13151a] hover:bg-[#191c23] border border-white/[0.14] text-[#f4f4f6] font-medium px-3.5 py-1.5 rounded-lg transition-colors">
            Log in
          </Link>
        )}
      </div>
    </nav>
  )
}
