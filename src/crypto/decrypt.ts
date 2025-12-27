import CryptoJS from "crypto-js";

/**
 * Decrypts AES-256 encrypted data
 *
 * @param encryptedData - Stored encrypted string (iv:ciphertext)
 * @param key - Derived AES key (hex string)
 * @returns Decrypted plaintext
 */
export function decrypt(encryptedData: string, key: string): string {
  const [ivHex, cipherTextBase64] = encryptedData.split(":");

  if (!ivHex || !cipherTextBase64) {
    throw new Error("Invalid encrypted data format");
  }

  const iv = CryptoJS.enc.Hex.parse(ivHex);

  const decrypted = CryptoJS.AES.decrypt(
    {
      ciphertext: CryptoJS.enc.Base64.parse(cipherTextBase64),
    } as CryptoJS.lib.CipherParams,
    CryptoJS.enc.Hex.parse(key),
    {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  return decrypted.toString(CryptoJS.enc.Utf8);
}
