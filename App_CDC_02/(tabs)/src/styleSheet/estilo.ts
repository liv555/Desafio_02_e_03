import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: 'lightgray',
        marginTop: 25,
        paddingHorizontal: 10,
        paddingVertical: 10
    },
    cabecalho: {
        flex: 0.35,
        backgroundColor: 'darkred',
        flexDirection: 'column-reverse',
        borderTopStartRadius: 25,
        borderWidth: 1,
        borderColor: "gray",
        alignItems: 'center',
        justifyContent: 'center'
    },
    cabTitulo: {
        fontSize: 20,
        color: 'white',
        fontWeight: 'bold'
    },
    cabSubTitulo: {
        fontSize: 16,
        color: 'white'
    },
    cabimagem: {
        width: 50,
        height: 50,
        marginVertical: 10
    },
    conteudo: {
        flex: 1
    },
    rodape: {
        flex: 0.1,
        backgroundColor: 'darkblue',
        alignItems: 'center',
        justifyContent: 'center'
    },
    rodAutor: {
        fontSize: 14,
        color: 'white'
    }
});

export { estilos };