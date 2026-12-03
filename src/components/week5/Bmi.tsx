import React, { useState } from "react";
import { Keyboard, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";

export default function Bmi() {
    const [weight, setWeight] = useState('70');
    const [height, setHeight] = useState('170');
    const [bmi, setBmi] = useState('24.22');
    const [text, setText] = useState('Normal');

    const onPressButton = () => {
        Keyboard.dismiss(); // สั่งหุบคีย์บอร์ดอัตโนมัติเมื่อกดปุ่ม
        console.log("Calculate button is pressed!!!");
        let w = parseFloat(weight);
        let h = parseFloat(height) / 100;
        let output = w / (h * h);

        setBmi(output.toFixed(2));

        let description = "";
        if (output < 18.5) {
            description = "Underweight";
        } else if (output >= 18.5 && output <= 24.99) {
            description = "Normal";
        } else if (output >= 25 && output <= 29.99) {
            description = "Overweight";
        } else if (output >= 30 && output <= 34.99) {
            description = "Obese";
        } else {
            description = "Extremely Obese";
        }
        setText(description);
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View>
                {/* แถวที่ 1 */}
                <View style={{ backgroundColor: "white", padding: 20, marginVertical: 10, borderRadius: 10, height: 100, justifyContent: "space-around" }}>
                    <Text style={{ fontSize: 16 }}>Weight (kg.)</Text>
                    <TextInput
                        value={weight}
                        onChangeText={(newWeight) => setWeight(newWeight)}
                        keyboardType="numeric"
                        placeholder="Input your Weight ..."
                        style={{ fontSize: 16 }}
                    />
                </View>

                {/* แถวที่ 2 */}
                <View style={{ backgroundColor: "white", padding: 20, marginVertical: 10, borderRadius: 10, height: 100, justifyContent: "space-around" }}>
                    <Text style={{ fontSize: 16 }}>Height (cm.)</Text>
                    <TextInput
                        value={height}
                        onChangeText={(newHeight) => setHeight(newHeight)}
                        keyboardType="numeric"
                        placeholder="Input your Height ..."
                        style={{ fontSize: 16 }}
                    />
                </View>

                {/* แถวที่ 3 */}
                <View style={{ flexDirection: "row", marginVertical: 10 }}>
                    <View style={{ flex: 1, backgroundColor: "white", borderRadius: 10, height: 100, justifyContent: "center", alignItems: "center", marginRight: 10 }}>
                        <Text style={{ fontSize: 24 }}>{bmi}</Text>
                    </View>
                    <View style={{ flex: 1, backgroundColor: "white", borderRadius: 10, height: 100, justifyContent: "center", alignItems: "center", marginLeft: 10 }}>
                        <Text style={{ fontSize: 20 }}>{text}</Text>
                    </View>
                </View>

                {/* แถวที่ 4 */}
                <TouchableOpacity
                    onPress={onPressButton}
                    style={{ backgroundColor: "#2196F3", padding: 12, borderRadius: 5, marginVertical: 10, alignItems: "center" }}
                >
                    <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>CALCULATE</Text>
                </TouchableOpacity>
            </View>
        </TouchableWithoutFeedback>
    );
}