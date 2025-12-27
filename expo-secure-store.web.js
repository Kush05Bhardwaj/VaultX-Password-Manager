/**
 * Web polyfill for expo-secure-store using localStorage
 */

export async function setItemAsync(key: string, value: string): Promise<void> {
  localStorage.setItem(key, value);
}

export async function getItemAsync(key: string): Promise<string | null> {
  return localStorage.getItem(key);
}

export async function deleteItemAsync(key: string): Promise<void> {
  localStorage.removeItem(key);
}

// Export as default for compatibility
const SecureStore = {
  setItemAsync,
  getItemAsync,
  deleteItemAsync,
};

export default SecureStore;
