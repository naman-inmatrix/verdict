import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function readEnv(name: string): string {
  const value = process.env[name];
  if (typeof value !== "string" || value.trim().length === 0) {
    const scope = name.startsWith("NEXT_PUBLIC_")
      ? "Add it to .env.local so server and browser code can reach Supabase."
      : "Add it to .env.local. This secret is server-only and must not be exposed to the browser.";
    throw new Error(`Missing environment variable ${name}. ${scope}`);
  }
  return value;
}

function createSupabaseAdmin(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error(
      "supabaseAdmin is server-only. Import it from a Route Handler, Server Action, or Server Component.",
    );
  }

  return createClient(
    readEnv("NEXT_PUBLIC_SUPABASE_URL"),
    readEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false } },
  );
}

function createSupabaseBrowserClient(): SupabaseClient {
  return createClient(
    readEnv("NEXT_PUBLIC_SUPABASE_URL"),
    readEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  );
}

function lazyClient(factory: () => SupabaseClient): SupabaseClient {
  let instance: SupabaseClient | undefined;

  return new Proxy({} as SupabaseClient, {
    get(_target, prop, receiver) {
      instance ??= factory();
      const value = Reflect.get(instance, prop, receiver) as unknown;
      return typeof value === "function" ? value.bind(instance) : value;
    },
  });
}

/** Service-role client for API routes and other server code. */
export const supabaseAdmin: SupabaseClient = lazyClient(createSupabaseAdmin);

/** Anon client for read-only browser queries. */
export const supabaseClient: SupabaseClient = lazyClient(
  createSupabaseBrowserClient,
);
