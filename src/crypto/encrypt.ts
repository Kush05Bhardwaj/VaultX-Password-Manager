import CryptoJS from "crypto-js";

/**
 * Encrypts sensitive data using AES-256
 *
 * @param plaintext - Data to encrypt
 * @param key - Derived AES key (hex string)
 * @returns Encrypted string (iv:ciphertext)
 */
export function encrypt(plaintext: string, key: string): string {
  // Generate random 16-byte IV
  const iv = CryptoJS.lib.WordArray.random(16);

  // Encrypt
  const encrypted = CryptoJS.AES.encrypt(
    plaintext,
    CryptoJS.enc.Hex.parse(key),
    {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  // Store iv + ciphertext together
  return `${iv.toString(CryptoJS.enc.Hex)}:${encrypted.ciphertext.toString(
    CryptoJS.enc.Base64
  )}`;
}
