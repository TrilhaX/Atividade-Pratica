import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ColorGenerator = () => {
    const [color, setColor] = useState(gerarHexAleatorio());

    function gerarHexAleatorio() {
        return Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    }

    function changeColor() {
        setColor(gerarHexAleatorio());
    }

    return (
        <View style={[styles.container, { backgroundColor: `#${color}` }]}>
            <Text style={styles.text}>Cor atual: #{color}</Text>
            <Button title="Reroll" onPress={changeColor} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        marginBottom: 10,
        color: '#000',
    },
});

export default ColorGenerator;