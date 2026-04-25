import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Component: session refresh is handled in middleware.
          }
        },
      } satisfies {
        getAll: () => { name: string; value: string }[];
        setAll: (
          cookies: {
            name: string;
            value: string;
            options: CookieOptions;
          }[],
        ) => void;
      },
    },
  );
}
