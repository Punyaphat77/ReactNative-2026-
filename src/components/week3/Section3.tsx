import React from 'react';
import { Text, View } from 'react-native';

export default function Section3() {
    return (
        <View style={{ flexDirection: 'row', padding: 20, alignItems: 'center' }}>
            {/* วงกลมคะแนน */}
            <View style={{ 
                height: 50, 
                width: 50, 
                borderRadius: 25, 
                backgroundColor: '#e76f51', 
                justifyContent: 'center', 
                alignItems: 'center' 
            }}>
                <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>9.5</Text>
            </View>
            {/* ข้อความด้านขวา */}
            <View style={{ paddingLeft: 15 }}>
                <Text style={{ fontSize: 18, color: '#e76f51', fontWeight: 'bold' }}>Excellent</Text>
                <Text style={{ color: 'gray' }}>See 801 reviews</Text>
            </View>
        </View>
    );
}