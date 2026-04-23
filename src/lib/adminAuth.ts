import { createClient, type User } from '@supabase/supabase-js';

const SESSION_COOKIE = 'mimos_admin_access_token';
const REFRESH_COOKIE = 'mimos_admin_refresh_token';
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

function getSupabaseCredentials() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Faltan las variables de Supabase para autenticar el admin.');
  }

  return { supabaseUrl, supabaseAnonKey };
}

function createAuthClient() {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseCredentials();

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

export function adminCookieOptions() {
  const secure = import.meta.env.PROD;
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
    maxAge: SESSION_DURATION_SECONDS,
  };
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}

export function getRefreshCookieName() {
  return REFRESH_COOKIE;
}

export async function signInAdmin(email: string, password: string) {
  const authClient = createAuthClient();
  const { data, error } = await authClient.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.session || !data.user) {
    throw new Error(error?.message || 'Credenciales invalidas.');
  }

  return {
    user: data.user,
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
  };
}

export async function getAuthenticatedAdmin(
  accessToken: string | undefined | null,
  refreshToken?: string | undefined | null
): Promise<
  | {
      authenticated: true;
      user: User;
      accessToken?: string;
      refreshToken?: string;
    }
  | {
      authenticated: false;
    }
> {
  const authClient = createAuthClient();

  if (accessToken) {
    const { data, error } = await authClient.auth.getUser(accessToken);
    if (!error && data.user) {
      return {
        authenticated: true,
        user: data.user,
      };
    }
  }

  if (refreshToken) {
    const { data, error } = await authClient.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (!error && data.session && data.user) {
      return {
        authenticated: true,
        user: data.user,
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
      };
    }
  }

  return { authenticated: false };
}
