import React from "react";
import { StyleSheet, View } from "react-native";

export default function Ex10() {
  return (
    <View style={styles.wrap}>
      <View style={styles.fill} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
  },
  fill: {
    flex: 1,
    backgroundColor: "#3B82F6",
  },
});