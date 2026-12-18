// agent-notes: { ctx: "Navbar with localized navigation links, animated mobile drawer, user progress, and auth controls", deps: ["@/lib/supabase/server", "next/link", "@/components/NavbarClientLinks"], state: active, last: "sato@2026-10-31" }
import Link from 'next/link'
import Image from 'next/image'
import { Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { UserProgress } from './UserProgress'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavbarClientLinks } from './NavbarClientLinks'

export const navLinks = [
  { name: 'Learn', path: '/learn' },
  { name: 'Practice', path: '/practice' },
  { name: 'Problems', path: '/problems' },
  { name: 'Battle', path: '/battle' },
  { name: 'Leaderboard', path: '/leaderboard' },
  { name: 'Playground', path: '/playground' },
]

export default async function Navbar() {
  const supabase = await createClient()
  const cookieStore = await cookies()
  const cookieLang = cookieStore.get('learning_language')?.value
  const isLocalGuestCookie = cookieStore.get('codelol_local_guest')?.value === '1'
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
    const cookieStore = await cookies()
    cookieStore.delete('codelol_local_guest')
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <nav className="w-full max-w-full overflow-x-clip h-16 border-b border-white/[0.08] bg-[#0c0d10]/95 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-2.5 sm:px-5 lg:px-6 gap-1.5">
      <div className="flex items-center gap-2 sm:gap-4 lg:gap-5 min-w-0">
        <Link href="/" className="font-bold text-sm sm:text-lg tracking-tight flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Image
            src="/logo.png"
            alt="CodeLOL Logo"
            width={34}
            height={34}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full shadow-[0_0_16px_rgba(168,85,247,0.4)]"
            priority
          />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent font-extrabold">
            CodeLOL
          </span>
        </Link>
        {/* Nav links: visible to all users */}
        <NavbarClientLinks navLinks={navLinks} activeLang={activeLang} />
      </div>
      <div className="flex items-center gap-1 sm:gap-3 text-[#a1a6b3] shrink-0">
        {/* Language switcher for all users */}
        <LanguageSwitcher />
        {user && <div className="hidden sm:block"><UserProgress /></div>}
        <Link 
          href="/settings" 
          className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#13151a] border border-white/[0.12] text-[#f4f4f6] hover:bg-[#191c23] transition-colors text-xs flex items-center gap-1.5 shrink-0" 
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={15} strokeWidth={1.75} aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-medium">Settings</span>
        </Link>

        {user || isLocalGuestCookie ? (
          <>
            <span className="text-xs font-medium text-[#a1a6b3] hidden xl:inline-block max-w-[160px] truncate">
              {user ? user.email : 'local-guest'}
            </span>
            <form action={handleLogout}>
              <button className="text-[11px] sm:text-sm bg-[#13151a] hover:bg-[#191c23] border border-white/[0.08] text-[#f4f4f6] px-2 sm:px-3.5 py-1.5 rounded-lg transition-colors font-medium whitespace-nowrap">
                Log out
              </button>
            </form>
          </>
        ) : (
          <Link href="/login" className="text-[11px] sm:text-sm bg-[#13151a] hover:bg-[#191c23] border border-white/[0.14] text-[#f4f4f6] font-medium px-2 sm:px-3.5 py-1.5 rounded-lg transition-colors whitespace-nowrap">
            Log in
          </Link>
        )}
      </div>
    </nav>
  )
}
