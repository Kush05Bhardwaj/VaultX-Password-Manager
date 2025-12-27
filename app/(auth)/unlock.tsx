import { View, Text, TextInput, Button, Alert } from "react-native";
import { useEffect, useState } from "react";
import { verifyMasterPassword } from "../../src/auth/masterPassword";
import {
  authenticateBiometric,
  isBiometricAvailable,
} from "../../src/auth/biometric";
import { useRouter } from "expo-router";

export default function UnlockScreen() {
  const [password, setPassword] = useState("");
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function checkBiometric() {
      const available = await isBiometricAvailable();
      setBiometricAvailable(available);
    }
    checkBiometric();
  }, []);

  async function handleUnlock() {
    const ok = await verifyMasterPassword(password);

    if (!ok) {
      Alert.alert("Error", "Incorrect master password");
      return;
    }

    router.replace("/(vault)");
  }

  async function handleBiometric() {
    const success = await authenticateBiometric();
    if (success) {
      router.replace("/(vault)");
    }
  }

  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Unlock Vault</Text>

      {biometricAvailable && (
        <Button title="Unlock with Biometrics" onPress={handleBiometric} />
      )}

      <Text style={{ marginVertical: 15 }}>OR</Text>

      <TextInput
        placeholder="Master Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 15, padding: 10 }}
      />

      <Button title="Unlock" onPress={handleUnlock} />
    </View>
  );
}
