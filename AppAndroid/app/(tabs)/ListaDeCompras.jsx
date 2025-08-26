import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const ListaDeCompras = () => {
    // Lista predefinida de 5 itens
    const itens = ['pão', 'leite', 'ovos', 'café', 'arroz'];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Compras</Text>
            <FlatList
                data={itens}
                keyExtractor={() => Math.random().toString()} // gera chave única
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.itemText}>{item}</Text>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    item: {
        padding: 15,
        backgroundColor: '#f0f0f0',
        marginBottom: 10,
        borderRadius: 8,
    },
    itemText: {
        fontSize: 18,
    },
});

export default ListaDeCompras;
