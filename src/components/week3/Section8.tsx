import React from 'react';
import { Button, Text, View } from 'react-native';

export default function Section8() {
    return (
        <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: 20 
        }}>
            <View>
                <Text style={{ fontSize: 12, color: 'gray' }}>Price</Text>
                <Text style={{ fontSize: 20, color: '#e76f51', fontWeight: 'bold' }}>$399.99</Text>
                <Text style={{ fontSize: 12, color: 'gray' }}>AVG/Night</Text>
            </View>
            <View>
                <Button title="Book Now" color="#e76f51" onPress={() => {}} />
            </View>
        </View>
    );
}