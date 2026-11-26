import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section6() {
    return (
        <View style={{ padding: 20, borderBottomWidth: 1, borderColor: '#ddd' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>Location</Text>
            <Text style={{ color: '#444', marginBottom: 10 }}>
                218 Austen Mountain, consectetur adipiscing, sed do eiusmod tempor incididunt ut labore et...
            </Text>
            <View style={{ flexDirection: 'row' }}>
                <Image
                    style={{ flex: 1, resizeMode: 'cover', aspectRatio: 16 / 6 }}
                    source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1000&q=80' }}
                />
            </View>
        </View>
    );
}