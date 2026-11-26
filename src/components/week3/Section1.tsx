import React from 'react';
import { Image, View } from 'react-native';

export default function Section1() {
    return (
        <View style={{ flexDirection: 'row' }}>
            <Image
                style={{ flex: 1, resizeMode: 'cover', aspectRatio: 5 / 2 }}
                source={{ uri: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1000&q=80' }}
            />
        </View>
    );
}