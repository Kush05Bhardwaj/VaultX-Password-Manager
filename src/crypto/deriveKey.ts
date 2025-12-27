import CryptoJS from "crypto-js";

/**
 * Derives a secure AES key from master password using PBKDF2
 *
 * @param password - User master password
 * @param salt - Random salt (stored securely)
 * @returns Derived AES key (string)
 */
export function deriveKey(password: string, salt: string): string {
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32, // 256-bit key
    iterations: 100000,
    hasher: CryptoJS.algo.SHA256,
  });

  return key.toString(CryptoJS.enc.Hex);
}
