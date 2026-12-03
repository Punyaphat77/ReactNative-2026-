import React from "react";
import { Text, View } from "react-native";
import Bmi from "../components/week5/Bmi";
import Heartbeat from "../components/week5/Heartbeat";

export default function Health() {
    return (
        <View style={{ flex: 1 , backgroundColor : 'lightblue', justifyContent : "center", padding : 20 }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 15 }}>
                นายปุญญพัฒน์ กลิ่นทอง 67122420029
            </Text>
            <Bmi />
            <Heartbeat />
        </View>
    );
}