import { StyleSheet, View } from "react-native";

export default function Ex12() {
  return (
    <View style={styles.wrap}>
      <View style={[styles.third, { backgroundColor: "#4ECDC4" }]} />
      <View style={[styles.third, { backgroundColor: "#3B82F6" }]} />
      <View style={[styles.third, { backgroundColor: "#8B5CF6" }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
  },
  third: {
    flex: 1,
  },
});