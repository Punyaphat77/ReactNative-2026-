import React from "react";
import { StyleSheet, View } from "react-native";

export default function Ex11() {
  return (
    <View style={styles.wrap}>
      <View style={[styles.half, { backgroundColor: "#3B82F6" }]} />
      <View style={[styles.half, { backgroundColor: "#4ECDC4" }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
  },
  half: {
    flex: 1,
  },
});