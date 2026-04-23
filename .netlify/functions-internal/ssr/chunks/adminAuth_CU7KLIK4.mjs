import { createClient } from '@supabase/supabase-js';

const SESSION_COOKIE = "mimos_admin_access_token";
const REFRESH_COOKIE = "mimos_admin_refresh_token";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;
function getSupabaseCredentials() {
  const supabaseUrl = "https://tqmospycbvnxlhulbynh.supabase.co";
  const supabaseAnonKey = "sb_publishable_vpoB0pDCmpFxo8f4c4f_VA_t1x-7Lvs";
  return { supabaseUrl, supabaseAnonKey };
}
function createAuthClient() {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseCredentials();
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });
}
function adminCookieOptions() {
  const secure = true;
  return {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_DURATION_SECONDS
  };
}
function getSessionCookieName() {
  return SESSION_COOKIE;
}
function getRefreshCookieName() {
  return REFRESH_COOKIE;
}
async function signInAdmin(email, password) {
  const authClient = createAuthClient();
  const { data, error } = await authClient.auth.signInWithPassword({
    email,
    password
  });
  if (error || !data.session || !data.user) {
    throw new Error(error?.message || "Credenciales invalidas.");
  }
  return {
    user: data.user,
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token
  };
}
async function getAuthenticatedAdmin(accessToken, refreshToken) {
  const authClient = createAuthClient();
  if (accessToken) {
    const { data, error } = await authClient.auth.getUser(accessToken);
    if (!error && data.user) {
      return {
        authenticated: true,
        user: data.user
      };
    }
  }
  if (refreshToken) {
    const { data, error } = await authClient.auth.refreshSession({
      refresh_token: refreshToken
    });
    if (!error && data.session && data.user) {
      return {
        authenticated: true,
        user: data.user,
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token
      };
    }
  }
  return { authenticated: false };
}

export { getSessionCookieName as a, getRefreshCookieName as b, adminCookieOptions as c, getAuthenticatedAdmin as g, signInAdmin as s };
