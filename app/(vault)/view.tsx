import { View, Text, Button, Alert } from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getAllVaultItems, deleteVaultItem, VaultItem } from "../../src/storage/vault";
import * as Clipboard from "expo-clipboard";
import * as SecureStore from "expo-secure-store";

export default function ViewVaultItem() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [item, setItem] = useState<VaultItem | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function loadItem() {
    const key = await SecureStore.getItemAsync("vault_master_hash");
    if (!key) return;

    const items = await getAllVaultItems(key);
    const found = items.find(i => i.id === Number(id));
    if (found) setItem(found);
  }

  async function copyPassword() {
    if (!item) return;
    await Clipboard.setStringAsync(item.password);
    Alert.alert("Copied", "Password copied to clipboard");
  }

  async function handleDelete() {
    if (!item?.id) return;

    await deleteVaultItem(item.id);
    router.back();
  }

  useEffect(() => {
    loadItem();
  }, []);

  if (!item) return null;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>{item.title}</Text>
      <Text style={{ marginVertical: 10 }}>{item.username}</Text>

      <Text>
        Password: {showPassword ? item.password : "••••••••"}
      </Text>

      <Button
        title={showPassword ? "Hide Password" : "Show Password"}
        onPress={() => setShowPassword(!showPassword)}
      />

      <Button title="Copy Password" onPress={copyPassword} />

      <Button title="Delete" color="red" onPress={handleDelete} />
    </View>
  );
}
