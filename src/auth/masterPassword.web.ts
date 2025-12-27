// Web implementation using localStorage
const MASTER_PASSWORD_KEY = "master_password_hash";

/**
 * Sets the master password
 */
export async function setMasterPassword(password: string): Promise<void> {
  // Simple hash for demo - in production use proper crypto
  const hash = btoa(password);
  localStorage.setItem(MASTER_PASSWORD_KEY, hash);
}

/**
 * Verifies the master password
 */
export async function verifyMasterPassword(password: string): Promise<boolean> {
  const storedHash = localStorage.getItem(MASTER_PASSWORD_KEY);
  if (!storedHash) return false;
  
  const hash = btoa(password);
  return hash === storedHash;
}

/**
 * Checks if master password exists
 */
export async function hasMasterPassword(): Promise<boolean> {
  return !!localStorage.getItem(MASTER_PASSWORD_KEY);
}

/**
 * Gets the encryption key derived from master password
 */
export async function getEncryptionKey(password: string): Promise<string> {
  // Simple key derivation for demo
  return btoa(password + "salt");
}
