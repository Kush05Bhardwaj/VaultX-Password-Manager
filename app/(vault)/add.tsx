import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { addVaultItem } from "../../src/storage/vault";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function AddVaultItem() {
  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");

  const router = useRouter();

  async function handleSave() {
    if (!title || !password) {
      Alert.alert("Error", "Title and password are required");
      return;
    }

    const encryptionKey = await SecureStore.getItemAsync("vault_master_hash");
    if (!encryptionKey) {
      Alert.alert("Error", "Vault locked");
      return;
    }

    try {
      await addVaultItem(
        {
          title,
          username,
          password,
          notes,
        },
        encryptionKey
      );

      router.back();
    } catch (err) {
      Alert.alert("Error", "Failed to save password");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Add Password</Text>

      <TextInput
        placeholder="Title (e.g. GitHub)"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Username / Email"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Notes (optional)"
        value={notes}
        onChangeText={setNotes}
        multiline
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20,
          height: 80,
        }}
      />

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
