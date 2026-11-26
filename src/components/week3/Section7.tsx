import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section7() {
    return (
        <View style={{ padding: 20, borderBottomWidth: 1, borderColor: '#ddd' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Room Type</Text>
            <View style={{ flexDirection: 'row' }}>
                <Image
                    style={{ width: 90, height: 90, borderRadius: 10 }}
                    source={{ uri: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80' }}
                />
                <View style={{ paddingLeft: 15, justifyContent: 'space-between', flex: 1 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Standard Twin Room</Text>
                    <View>
                        <Text style={{ fontSize: 18, color: '#e76f51', fontWeight: 'bold' }}>$399.99</Text>
                        <Text style={{ fontSize: 12, color: '#4ea8de' }}>Hurry Up! This is your last room!</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}