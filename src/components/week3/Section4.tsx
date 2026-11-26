import React from 'react';
import { Text, View } from 'react-native';

export default function Section4() {
    return (
        <View style={{ 
            padding: 20, 
            borderTopWidth: 1, 
            borderBottomWidth: 1, 
            borderColor: '#ddd' 
        }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>
                Hotel Description
            </Text>
            <Text style={{ color: '#444' }}>
                218 Austen Mountain, consectetur adipiscing, sed eiusmod tempor incididunt ut labore et dolore
            </Text>
        </View>
    );
}