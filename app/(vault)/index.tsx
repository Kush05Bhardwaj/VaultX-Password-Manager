import { View, Text, FlatList, TouchableOpacity, Button } from "react-native";
import { useEffect, useState } from "react";
import { getAllVaultItems, VaultItem } from "../../src/storage/vault";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { deriveKey } from "../../src/crypto/deriveKey";

export default function VaultHome() {
  const [items, setItems] = useState<VaultItem[]>([]);
  const router = useRouter();

  async function loadVault() {
    // ⚠️ Temporary approach
    // Later we store this key in session context
    const salt = await SecureStore.getItemAsync("vault_salt");
    const hash = await SecureStore.getItemAsync("vault_master_hash");

    if (!salt || !hash) return;

    // Using hash as key for now (same derived key)
    const encryptionKey = hash;

    const data = await getAllVaultItems(encryptionKey);
    setItems(data);
  }

  useEffect(() => {
    loadVault();
  }, []);

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 24, marginBottom: 15 }}>My Vault</Text>

      <Button title="Add Password" onPress={() => router.push("/(vault)/add")} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id!.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(vault)/view",
                params: { id: item.id },
              })
            }
            style={{
              padding: 15,
              borderBottomWidth: 1,
            }}
          >
            <Text style={{ fontSize: 18 }}>{item.title}</Text>
            <Text style={{ color: "#666" }}>{item.username}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
