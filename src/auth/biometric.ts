import * as LocalAuthentication from "expo-local-authentication";

/**
 * Checks if biometric authentication is available
 */
export async function isBiometricAvailable(): Promise<boolean> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();

  return hasHardware && isEnrolled;
}

/**
 * Prompts biometric authentication
 */
export async function authenticateBiometric(): Promise<boolean> {
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Unlock Password Vault",
    fallbackLabel: "Use Master Password",
    disableDeviceFallback: false,
  });

  return result.success;
}
