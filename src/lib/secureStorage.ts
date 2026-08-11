import * as SecureStore from 'expo-secure-store';

// Supabase keeps the signed-in session (access and refresh tokens) under one
// storage key. Sessions can be larger than the Keychain/Keystore comfortably
// holds in one entry, so each value is split into chunks:
//
//   <key>.count  -> number of chunks
//   <key>.0, <key>.1, ...  -> the chunks
//
// The count is written last, so a half-finished write reads as "no session"
// rather than a corrupted one.

export const CHUNK_SIZE = 1800;

const options: SecureStore.SecureStoreOptions = {
  // Readable after the first unlock (so tokens can refresh in the background),
  // and never copied to backups or other devices.
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

const countKey = (key: string) => `${key}.count`;
const chunkKey = (key: string, index: number) => `${key}.${index}`;

function splitIntoChunks(value: string): string[] {
  if (value.length === 0) return [''];
  const chunks: string[] = [];
  for (let start = 0; start < value.length; start += CHUNK_SIZE) {
    chunks.push(value.slice(start, start + CHUNK_SIZE));
  }
  return chunks;
}

async function readCount(key: string): Promise<number> {
  const raw = await SecureStore.getItemAsync(countKey(key), options);
  const count = Number(raw);
  return Number.isInteger(count) && count > 0 ? count : 0;
}

async function getItem(key: string): Promise<string | null> {
  const count = await readCount(key);
  if (count === 0) return null;

  const chunks = await Promise.all(
    Array.from({ length: count }, (_, index) =>
      SecureStore.getItemAsync(chunkKey(key, index), options),
    ),
  );
  if (chunks.some((chunk) => chunk === null)) return null;
  return chunks.join('');
}

async function removeItem(key: string): Promise<void> {
  const count = await readCount(key);
  await SecureStore.deleteItemAsync(countKey(key), options);
  await Promise.all(
    Array.from({ length: count }, (_, index) =>
      SecureStore.deleteItemAsync(chunkKey(key, index), options),
    ),
  );
}

async function setItem(key: string, value: string): Promise<void> {
  await removeItem(key);
  const chunks = splitIntoChunks(value);
  await Promise.all(
    chunks.map((chunk, index) => SecureStore.setItemAsync(chunkKey(key, index), chunk, options)),
  );
  await SecureStore.setItemAsync(countKey(key), String(chunks.length), options);
}

export const secureStorage = { getItem, setItem, removeItem };
