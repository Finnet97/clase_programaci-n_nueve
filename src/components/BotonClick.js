import React, { Component } from "react";
import { Text, StyleSheet, Pressable, View } from "react-native";

class BotonClick extends Component {
    saludar() {
        console.log("Me clickearon!");
    }

    render() {
        return (
            <View style={styles.container}>
                <Text>Hola mundo!</Text>
                <Pressable style={styles.boton} onPress={() => this.saludar()}>
                    <Text style={styles.texto}>Clickeame!</Text>
                </Pressable>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        
    },
    boton: {
        padding: 6,
        backgroundColor: "red",
    },
    texto: {
        color: "white",
    }
});

export default BotonClick;