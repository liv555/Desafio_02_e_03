import React from "react";
import { View, Text, Image } from "react-native";

function Item(props) {
    let nomePais    = props.nomePais;
    let corFundo    = props.corFundo;
    let corFonte    = props.corFonte;
    let bandeira    = props.bandeira;    
    let habitantes  = props.habitantes;
    let pib         = props.pib;

    return (
        <View style={{ backgroundColor: corFundo, padding: 10, marginVertical: 5 }}>
            <Text style={{ color: corFonte, fontSize: 18, fontWeight: 'bold' }}>{nomePais}</Text>
            <Text style={{ color: corFonte }}>Habitantes: {habitantes}</Text>
            <Text style={{ color: corFonte }}>PIB: {pib}</Text>
            {bandeira && <Image source={bandeira} style={{ width: 30, height: 20, marginTop: 5 }} />}
        </View>
    );
}

export default Item;