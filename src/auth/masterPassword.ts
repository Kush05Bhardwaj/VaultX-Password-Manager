import * as SecureStore from "expo-secure-store";
import CryptoJS from "crypto-js";
import { deriveKey } from "../crypto/deriveKey";

const SALT_KEY = "vault_salt";
const HASH_KEY = "vault_master_hash";

/**
 * Sets master password on first app launch
 */
export async function setMasterPassword(password: string): Promise<void> {
  const salt = CryptoJS.lib.WordArray.random(16).toString();
  const derivedKey = deriveKey(password, salt);

  // Store salt and derived key hash securely
  await SecureStore.setItemAsync(SALT_KEY, salt);
  await SecureStore.setItemAsync(HASH_KEY, derivedKey);
}

/**
 * Verifies master password on unlock
 */
export async function verifyMasterPassword(
  inputPassword: string
): Promise<boolean> {
  const salt = await SecureStore.getItemAsync(SALT_KEY);
  const storedHash = await SecureStore.getItemAsync(HASH_KEY);

  if (!salt || !storedHash) return false;

  const derivedKey = deriveKey(inputPassword, salt);

  return derivedKey === storedHash;
}

/**
 * Checks if master password exists
 */
export async function hasMasterPassword(): Promise<boolean> {
  const salt = await SecureStore.getItemAsync(SALT_KEY);
  const hash = await SecureStore.getItemAsync(HASH_KEY);

  return !!(salt && hash);
}
