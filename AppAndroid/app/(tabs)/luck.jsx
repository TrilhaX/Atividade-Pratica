import React, { useState } from "react";
import { StyleSheet, Text, View, Button } from 'react-native';

const Luck = () => {
    const [sorte, setSorte] = useState(Math.floor(Math.random() * 100) + 1);

    const ChangeLuck = () => {
        setSorte(Math.floor(Math.random() * 100) + 1);
    };

    return (
        <>
            <Text style={styles.text}>Your luck is {sorte}%</Text>
            <Button title="Reroll" onPress={ChangeLuck} />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 30,
        marginBottom: 10,
        color: '#cff6ee',
    },
});

export default Luck;
