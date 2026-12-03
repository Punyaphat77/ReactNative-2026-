import { FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Heartbeat() {
    const [count, setCount] = useState(0);

    const onPressHeart = () => {
        setCount(count + 1);
    };

    return (
        <View>
            <View style={{ flexDirection: "row", padding: 20, justifyContent: "space-around", alignItems: "center" }}>
                <TouchableOpacity onPress={onPressHeart}>
                    <FontAwesome name="heart" size={40} color="red" />
                </TouchableOpacity>
                <Text style={{ fontSize: 32 }}>{count}</Text>
            </View>
        </View>
    );
}