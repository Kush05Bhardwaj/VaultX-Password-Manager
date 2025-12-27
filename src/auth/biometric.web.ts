/**
 * Web doesn't support biometric authentication in React Native context
 */
export async function isBiometricAvailable(): Promise<boolean> {
  return false;
}

export async function authenticateWithBiometrics(): Promise<boolean> {
  return false;
}
