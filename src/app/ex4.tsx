import React from "react";
import { StyleSheet, View } from "react-native";

export default function Ex4() {
  return (
    <View style={styles.wrap}>
      <View style={[styles.sq, { backgroundColor: "#4ECDC4" }]} />
      <View style={[styles.sq, { backgroundColor: "#3B82F6" }]} />
      <View style={[styles.sq, { backgroundColor: "#8B5CF6" }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  sq: {
    width: 76,
    height: 76,
  },
});