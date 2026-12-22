import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const url = request.nextUrl.clone();
  const path = url.pathname;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // If Supabase environment is not set up, pass through gracefully without crashing
    return supabaseResponse;
  }

  try {
    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => {
              request.cookies.set(name, value);
            });
            supabaseResponse = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) => {
              supabaseResponse.cookies.set(name, value, options);
            });
          },
        },
        global: {
          fetch: (fetchUrl, options) => {
            return fetch(fetchUrl, { ...options, cache: 'no-store' });
          },
        },
      }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const requestHost = (request.headers.get('host') || url.hostname).split(':')[0].toLowerCase();
    const isLocalhost =
      requestHost === 'localhost' ||
      requestHost === '127.0.0.1' ||
      requestHost === '::1';
    const isLocalGuest = isLocalhost && request.cookies.get('codelol_local_guest')?.value === '1';

    // All app pages require authentication except public auth/API/metadata routes
    const isPublicRoute =
      path === '/login' ||
      path.startsWith('/login/') ||
      path === '/auth' ||
      path.startsWith('/auth/') ||
      path.startsWith('/api/') ||
      path === '/sql-wasm.wasm' ||
      path === '/robots.txt' ||
      path === '/sitemap.xml';

    if (!user && !isLocalGuest && !isPublicRoute) {
      // Unauthenticated user trying to access the website
      url.pathname = '/login';
      if (path !== '/') {
        url.searchParams.set('next', path);
      }
      return NextResponse.redirect(url);
    }

    if (isLocalGuest && path.startsWith('/login')) {
      url.pathname = '/';
      return NextResponse.redirect(url);
    }

    if (user) {
      // If authenticated, check if onboarded
      const { data: profile } = await supabase
        .from('profiles')
        .select('onboarding_complete')
        .eq('id', user.id)
        .single();

      const isOnboarded = profile?.onboarding_complete;

      // Fully authenticated users shouldn't see the login page
      if (path.startsWith('/login')) {
        url.pathname = '/';
        return NextResponse.redirect(url);
      }

      // Un-onboarded users must go to /onboarding
      if (!isOnboarded && !path.startsWith('/onboarding') && !path.startsWith('/api/') && !path.startsWith('/auth/callback')) {
        url.pathname = '/onboarding';
        return NextResponse.redirect(url);
      }

      // Onboarded users shouldn't go back to /onboarding
      if (isOnboarded && path.startsWith('/onboarding')) {
        url.pathname = '/';
        return NextResponse.redirect(url);
      }
    }
  } catch (error) {
    console.warn('Proxy auth warning (non-fatal):', error);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|workers/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|wasm)$).*)',
  ],
};
