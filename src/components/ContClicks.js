import React, { Component } from "react";
import { Text, StyleSheet, Pressable, View } from "react-native";

class ContClicks extends Component {
    constructor(props) {
        super(props);
        this.state = {
            curClicks: 0,
        };
    }

    contClicker() {
        this.setState({ curClicks: this.state.curClicks + 1 });
    }

    render() {
        return (
            <View style={styles.container}>
                <Text>Clicks: {this.state.curClicks}</Text>
                <Pressable style={styles.boton} onPress={() => this.contClicker()}>
                    <Text style={styles.texto}>Contador</Text>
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
        backgroundColor: "blue",
    },
    texto: {
        color: "white",
    }
});

export default ContClicks;