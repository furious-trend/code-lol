// agent-notes: { ctx: "Navbar with flat wordmark, nav links from NAV_ITEMS, language and auth controls", deps: ["@/lib/supabase/server", "next/link", "@/components/NavbarClientLinks", "@/components/ui/Wordmark", "@/lib/navigation"], state: "active", last: "sato@2026-12-20" }
import Link from 'next/link'
import { Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { UserProgress } from './UserProgress'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavbarClientLinks } from './NavbarClientLinks'
import { Wordmark } from './ui/Wordmark'
import { NAV_ITEMS } from '@/lib/navigation'

export const navLinks = NAV_ITEMS.map(({ label, href }) => ({ name: label, path: href }))

export default async function Navbar() {
  const [supabase, cookieStore] = await Promise.all([createClient(), cookies()])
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
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 flex h-16 w-full max-w-full items-center border-b border-line bg-background/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4 lg:gap-5">
          <div className="shrink-0">
            <Wordmark href="/" size="md" />
          </div>
          <NavbarClientLinks navLinks={navLinks} activeLang={activeLang} />
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-muted sm:gap-2.5">
          <LanguageSwitcher />
          {user && <div className="hidden xl:block"><UserProgress /></div>}
          <Link
            href="/settings"
            className="focus-ring flex min-h-11 items-center justify-center gap-1.5 rounded-control border border-line bg-surface px-2 py-1.5 text-xs text-foreground transition-colors hover:bg-surface-raised sm:px-2.5"
            aria-label="Settings"
          >
            <Settings size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden text-xs font-medium sm:inline">Settings</span>
          </Link>

          {user || isLocalGuestCookie ? (
            <>
              <span className="hidden max-w-[160px] truncate text-xs font-medium text-muted xl:inline-block">
                {user ? user.email : 'Guest'}
              </span>
              <form action={handleLogout}>
                <button
                  type="submit"
                  className="focus-ring inline-flex min-h-11 items-center whitespace-nowrap rounded-control border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-raised sm:px-3.5 sm:text-sm"
                >
                  Log out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="focus-ring inline-flex min-h-11 items-center whitespace-nowrap rounded-control border border-line-strong bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-raised sm:px-3.5 sm:text-sm"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
