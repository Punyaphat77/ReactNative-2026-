import React from "react";
import { StyleSheet, View } from "react-native";

const ROWS = ["#4ECDC4", "#3B82F6", "#8B5CF6"];

export default function Ex9() {
  return (
    <View style={styles.wrap}>
      {ROWS.map((color, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {[0, 1, 2].map((colIdx) => (
            <View key={colIdx} style={[styles.sq, { backgroundColor: color }]} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    justifyContent: "space-between",
    paddingVertical: 28,
    paddingHorizontal: 12,
  },
  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  sq: {
    width: 88,
    height: 88,
  },
});