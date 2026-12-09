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
      <Button title="Person Generator" onPress={() => router.push("/person")} />
      <Button title="Score Generator" onPress={() => router.push("/score")} />
      <Button title="Building Generator" onPress={() => router.push("/building")} />
      <Button title="Street Generator" onPress={() => router.push("/street")} />
      <Button title="Cult Generator" onPress={() => router.push("/cults")} />
      <Button title="Devil Generator" onPress={() => router.push("/devils")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
});
