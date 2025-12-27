import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { initDatabase } from "../src/storage/database";
import { hasMasterPassword } from "../src/auth/masterPassword";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [hasPassword, setHasPassword] = useState(false);

  useEffect(() => {
    async function init() {
      initDatabase();
      const exists = await hasMasterPassword();
      setHasPassword(exists);
      setLoading(false);
    }
    init();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!hasPassword ? (
        <Stack.Screen name="(auth)/setup" />
      ) : (
        <Stack.Screen name="(auth)/unlock" />
      )}
    </Stack>
  );
}
