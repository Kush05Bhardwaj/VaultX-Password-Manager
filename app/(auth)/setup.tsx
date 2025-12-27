import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { setMasterPassword } from "../../src/auth/masterPassword";
import { useRouter } from "expo-router";

export default function SetupScreen() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const router = useRouter();

  async function handleSetup() {
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters long");
      return;
    }

    if (password !== confirm) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      await setMasterPassword(password);
      Alert.alert(
        "Success",
        "Master password set. Do not forget it!"
      );
      router.replace("/(auth)/unlock");
    } catch (err) {
      Alert.alert("Error", "Failed to set master password");
    }
  }

  return (
    <View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Create Master Password
      </Text>

      <TextInput
        placeholder="Master Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Confirm Password"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button title="Set Password" onPress={handleSetup} />
    </View>
  );
}
