import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardLivro from "../components/CardLivro";

export default function Home() {
    const [livros, setLivros] = useState([]);
    const [busca, setBusca] = useState("");

    async function buscarLivros(setLivros) {
        var url = "https://apps-api-livros.ucxocw.easypanel.host/livros";

        var retorno = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        retorno = await retorno.json();

        setLivros(retorno.livros);
    }

    useEffect(() => {
        buscarLivros(setLivros);
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.logoText}>
                    SENAI <Text style={styles.logoSubtext}>Book</Text>
                </Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.banner}>
                    <Text style={styles.bannerTitulo}>Encontre seu próximo livro</Text>
                    <Text style={styles.bannerSubtitulo}>
                        Conhecimento que inspira. Histórias que transformam.
                    </Text>

                    <View style={styles.buscaContainer}>
                        <TextInput
                            style={styles.inputBusca}
                            placeholder="Buscar livros..."
                            placeholderTextColor="#999999"
                            value={busca}
                            onChangeText={setBusca}
                        />
                    </View>
                </View>

                <Text style={styles.secaoTitulo}>Livros em destaque</Text>

                <View style={styles.gridLivros}>
                    {livros.map(function (livro, index) {
                        return <CardLivro key={livro.id || index} livro={livro} />;
                    })}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 45,
        paddingBottom: 12,
    },
    logoText: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1E50A2",
    },
    logoSubtext: {
        color: "#333333",
        fontWeight: "normal",
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    banner: {
        marginTop: 8,
        marginBottom: 20,
    },
    bannerTitulo: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222222",
    },
    bannerSubtitulo: {
        fontSize: 13,
        color: "#666666",
        marginTop: 4,
        marginBottom: 16,
    },
    buscaContainer: {
        backgroundColor: "#F2F4F7",
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 44,
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    inputBusca: {
        fontSize: 14,
        color: "#333333",
    },
    secaoTitulo: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#222222",
        marginBottom: 16,
    },
    gridLivros: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
});