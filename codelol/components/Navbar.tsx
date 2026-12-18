// agent-notes: { ctx: "Minimalist IMAX Noir floating glass Navbar", deps: ["@/lib/supabase/server", "next/link", "@/components/NavbarClientLinks"], state: active, last: "antigravity@2026-12-18" }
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
    <nav className="w-full max-w-full overflow-x-clip h-16 border-b border-white/[0.08] bg-[rgba(18,18,22,0.72)] backdrop-blur-xl sticky top-0 z-50 flex items-center justify-between px-3 sm:px-6 lg:px-8 gap-2">
      <div className="flex items-center gap-3 sm:gap-5 lg:gap-7 min-w-0">
        <Link href="/" className="font-display font-extrabold text-base sm:text-xl tracking-tight flex items-center gap-2 shrink-0 group">
          <Image
            src="/logo.png"
            alt="CodeLOL Logo"
            width={32}
            height={32}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 group-hover:border-[#E5B84B]/60 transition-colors"
            priority
          />
          <span className="text-[#F5F2EB] font-extrabold tracking-[-0.03em]">
            code<span className="text-[#E5B84B]">-lol</span>
          </span>
        </Link>
        <NavbarClientLinks navLinks={navLinks} activeLang={activeLang} />
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2.5 text-[#8E8E93] shrink-0">
        <LanguageSwitcher />
        {user && <div className="hidden sm:block"><UserProgress /></div>}
        <Link
          href="/settings"
          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#F5F2EB] hover:bg-white/[0.10] hover:border-white/[0.18] transition-all text-xs flex items-center gap-1.5 shrink-0 font-medium"
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="text-[11px] sm:text-xs">Settings</span>
        </Link>

        {user || isLocalGuestCookie ? (
          <>
            <span className="text-xs font-medium text-[#8E8E93] hidden xl:inline-block max-w-[160px] truncate px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
              {user ? user.email : 'local-guest'}
            </span>
            <form action={handleLogout}>
              <button className="text-[11px] sm:text-xs bg-white/[0.06] hover:bg-[#FF2E3B]/20 border border-white/[0.10] hover:border-[#FF2E3B]/50 text-[#F5F2EB] px-3 sm:px-4 py-1.5 rounded-full transition-all font-medium whitespace-nowrap cursor-pointer">
                Log out
              </button>
            </form>
          </>
        ) : (
          <Link href="/login" className="text-[11px] sm:text-xs bg-[#F5F2EB] hover:bg-[#E5B84B] text-[#08080A] font-bold px-3.5 sm:px-4 py-1.5 rounded-full transition-colors whitespace-nowrap">
            Log in
          </Link>
        )}
      </div>
    </nav>
  )
}
