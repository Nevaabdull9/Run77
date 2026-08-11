import 'react-native-url-polyfill/auto';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { env } from './env';
import { secureStorage } from './secureStorage';

let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return env.supabaseUrl !== '' && env.supabasePublishableKey !== '';
}

// The app shares one client. It's created on first use so screens that don't
// need the backend still work before .env.local is filled in.
export function getSupabase(): SupabaseClient {
  if (client) return client;

  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Copy .env.example to .env.local and set ' +
        'EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY.',
    );
  }

  const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

  client = createClient(env.supabaseUrl, env.supabasePublishableKey, {
    auth: {
      // Tokens live in the Keychain (iOS) or Keystore (Android), never in plain storage.
      ...(isNative ? { storage: secureStorage } : {}),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });

  // Only refresh tokens while the app is on screen.
  if (isNative) {
    const auth = client.auth;
    AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void auth.startAutoRefresh();
      } else {
        void auth.stopAutoRefresh();
      }
    });
  }

  return client;
}
