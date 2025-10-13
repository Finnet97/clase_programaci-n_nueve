import React from "react";
import { Text, View } from "react-native";
import BotonClick from "../components/BotonClick";
import ContClicks from "../components/ContClicks";

function Home() {
    return (
        <View>
            <BotonClick/>
            <ContClicks/>
        </View>
    );
}

export default Home;