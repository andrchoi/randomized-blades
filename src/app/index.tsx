import { useRouter } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: "#000" },
      ]}
    >
      <Button title="NPC Generator" onPress={() => router.push("/npc")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
