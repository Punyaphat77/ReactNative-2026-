import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

const ROW_1 = ["Ex1", "Ex2", "Ex3", "Ex4", "Ex5", "Ex6"] as const;
const ROW_2 = ["Ex7", "Ex8", "Ex9", "Ex10", "Ex11", "Ex12"] as const;
const ALL_EXERCISES = [...ROW_1, ...ROW_2] as const;

type ExKey = (typeof ALL_EXERCISES)[number];

const C_MINT = "#4CE0B3";
const C_BLUE = "#3B82F6";
const C_PURPLE = "#8B5CF6";

export default function Index() {
  const [activeEx, setActiveEx] = useState<ExKey>("Ex1");

  const renderExercise = () => {
    switch (activeEx) {
      case "Ex1":
        return (
          <View style={styles.ex1Wrap}>
            <View style={[styles.box, { backgroundColor: C_MINT, height: 85 }]} />
          </View>
        );
      case "Ex2":
        return (
          <View style={styles.ex2Wrap}>
            <View style={[styles.box, { backgroundColor: C_MINT, width: 85 }]} />
          </View>
        );
      case "Ex3":
        return (
          <View style={styles.ex3Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex4":
        return (
          <View style={styles.ex4Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex5":
        return (
          <View style={styles.ex5Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex6":
        return (
          <View style={styles.ex6Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex7":
        return (
          <View style={styles.ex7Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex8":
        return (
          <View style={styles.ex8Wrap}>
            <View style={[styles.sq, { backgroundColor: C_MINT }]} />
            <View style={[styles.sq, { backgroundColor: C_BLUE }]} />
            <View style={[styles.sq, { backgroundColor: C_PURPLE }]} />
          </View>
        );
      case "Ex9":
        return (
          <View style={styles.ex9Wrap}>
            {[C_MINT, C_BLUE, C_PURPLE].map((color, rowIdx) => (
              <View key={rowIdx} style={styles.ex9Row}>
                {[0, 1, 2].map((colIdx) => (
                  <View
                    key={colIdx}
                    style={[styles.sqEx9, { backgroundColor: color }]}
                  />
                ))}
              </View>
            ))}
          </View>
        );
      case "Ex10":
        return (
          <View style={styles.ex10Wrap}>
            <View style={{ flex: 1, backgroundColor: C_BLUE }} />
          </View>
        );
      case "Ex11":
        return (
          <View style={styles.ex11Wrap}>
            <View style={{ flex: 1, backgroundColor: C_BLUE }} />
            <View style={{ flex: 1, backgroundColor: C_MINT }} />
          </View>
        );
      case "Ex12":
        return (
          <View style={styles.ex12Wrap}>
            <View style={{ flex: 1, backgroundColor: C_MINT }} />
            <View style={{ flex: 1, backgroundColor: C_BLUE }} />
            <View style={{ flex: 1, backgroundColor: C_PURPLE }} />
          </View>
        );
    }
  };

  const renderButtonRow = (items: readonly ExKey[]) => (
    <View style={styles.btnRow}>
      {items.map((ex) => {
        const isActive = activeEx === ex;
        return (
          <TouchableOpacity
            key={ex}
            activeOpacity={0.75}
            onPress={() => setActiveEx(ex)}
            style={[styles.btn, isActive && styles.btnActive]}
          >
            <Text style={[styles.btnText, isActive && styles.btnTextActive]}>
              {ex}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.canvas}>{renderExercise()}</View>

      <View style={styles.selectorBox}>
        {renderButtonRow(ROW_1)}
        {renderButtonRow(ROW_2)}
      </View>
    </View>
  );
}

const fullArea: ViewStyle = {
  flex: 1,
  width: "100%",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  canvas: {
    flex: 1,
    position: "relative",
    paddingTop: 44,
  },
  selectorBox: {
    paddingTop: 8,
    paddingBottom: 28,
    paddingHorizontal: 8,
    backgroundColor: "#F3F4F6",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 6,
    zIndex: 20,
  },
  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
  },
  btn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  btnActive: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },
  btnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  btnTextActive: {
    color: "#FFFFFF",
  },
  box: {
    width: "100%",
  },
  sq: {
    width: 76,
    height: 76,
  },
  sqEx9: {
    width: 88,
    height: 88,
  },
  ex1Wrap: {
    ...fullArea,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  ex2Wrap: {
    ...fullArea,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  ex3Wrap: {
    ...fullArea,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  ex4Wrap: {
    ...fullArea,
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  ex5Wrap: {
    ...fullArea,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  ex6Wrap: {
    ...fullArea,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  ex7Wrap: {
    ...fullArea,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  ex8Wrap: {
    ...fullArea,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  ex9Wrap: {
    ...fullArea,
    flexDirection: "column",
    justifyContent: "space-between",
    paddingVertical: 28,
    paddingHorizontal: 12,
  },
  ex9Row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  ex10Wrap: {
    ...fullArea,
  },
  ex11Wrap: {
    ...fullArea,
    flexDirection: "column",
  },
  ex12Wrap: {
    ...fullArea,
    flexDirection: "row",
  },
});