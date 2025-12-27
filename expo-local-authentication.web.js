/**
 * Web polyfill for expo-local-authentication
 */

export async function hasHardwareAsync(): Promise<boolean> {
  return false;
}

export async function isEnrolledAsync(): Promise<boolean> {
  return false;
}

export async function authenticateAsync(options?: any): Promise<{ success: boolean }> {
  return { success: false };
}

const LocalAuthentication = {
  hasHardwareAsync,
  isEnrolledAsync,
  authenticateAsync,
};

export default LocalAuthentication;
