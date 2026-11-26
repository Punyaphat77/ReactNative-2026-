import React from "react";
import { StyleSheet, View } from "react-native";

export default function Ex1() {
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
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  bar: {
    width: "100%",
    height: 85,
    backgroundColor: "#4ECDC4", // สีเขียวมิ้นต์ (สามารถเปลี่ยนรหัสสีได้ตามต้องการ)
  },
});