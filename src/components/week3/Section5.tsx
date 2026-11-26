import React from 'react';
import { View } from 'react-native';
import MyIcon from './MyIcon'; // หรือ '@/components/week3/MyIcon'

export default function Section5() {
    return (
        <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-around', 
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderColor: '#ddd'
        }}>
            <MyIcon title="wifi" name="wifi" size={24} color="#4ea8de" />
            <MyIcon title="coffee" name="mug-saucer" size={24} color="#4ea8de" />
            <MyIcon title="bath" name="bath" size={24} color="#4ea8de" />
            <MyIcon title="car" name="car" size={24} color="#4ea8de" />
            <MyIcon title="paw" name="paw" size={24} color="#4ea8de" />
        </View>
    );
}