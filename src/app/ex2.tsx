import React from "react";
import { StyleSheet, View } from "react-native";

export default function Ex2() {
  return (
    <View style={styles.wrap}>
      <View style={styles.bar} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  bar: {
    width: 85,
    height: "100%",
    backgroundColor: "#4ECDC4", // สีเขียวมิ้นต์
  },
});