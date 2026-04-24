import React from 'react';
import { View } from 'react-native';
import Cabecalho from './src/Cabecalho';
import Conteudo from './src/Conteudo';
import Rodape from './src/Rodape';
import { estilos } from './src/styleSheet/estilo';

function App() {
  let logo1 = require('../../assets/images/react-logo.png');

  let autorNovo = "Lívia Conti Ferreira";
  let dataNova = "23/04/2026";

  return (
    <View style={estilos.fundo}>
      <Cabecalho logoSecundaria={logo1} />
      <Conteudo />
      <Rodape autor={autorNovo} data={dataNova} />
    </View>
  );
}

export default App;