import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CardLivro({ livro }) {
    return (
        <View style={styles.cardContainer}>
            <Image source={{ uri: livro.imagem }} style={styles.imagem} />
            <Text style={styles.titulo} numberOfLines={2}>{livro.titulo}</Text>
            <Text style={styles.autor} numberOfLines={1}>{livro.autor}</Text>


            <Text style={styles.descricao} numberOfLines={2}>{livro.descricao}</Text>

            <TouchableOpacity style={styles.botaoDetalhes}>
                <Text style={styles.textoBotao}>Ver detalhes</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        width: "48%",
        backgroundColor: "#FFFFFF",
        borderRadius: 8,
        padding: 8,
        marginBottom: 16,
    },
    imagem: {
        width: "100%",
        height: 200,
        borderRadius: 6,
        marginBottom: 8,
    },
    titulo: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#222222",
    },
    autor: {
        fontSize: 12,
        color: "#666666",
        marginTop: 2,
    },
    descricao: {
        fontSize: 11,
        color: "#888888",
        marginTop: 4,
    },
    botaoDetalhes: {
        marginTop: 10,
        width: "100%",
        paddingVertical: 8,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "#1E50A2",
        alignItems: "center",
    },
    textoBotao: {
        fontSize: 12,
        color: "#1E50A2",
        fontWeight: "600",
    },
});