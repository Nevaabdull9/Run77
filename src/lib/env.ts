// Public build-time settings. Expo inlines EXPO_PUBLIC_* variables when the app
// is bundled, so each one must be read with its full name like this. Nothing
// here is a secret: the publishable key is safe in the app because every table
// is protected by row level security.

export const env = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabasePublishableKey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '',
} as const;
