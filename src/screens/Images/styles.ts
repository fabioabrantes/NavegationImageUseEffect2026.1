import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// Exemplo: botão e cards ajustam estilos com base na largura da tela
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FA",
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1A1A1A",
  },

  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },

  sample: {
    height: width * 0.35, // imagem proporcional ao tamanho da tela
    resizeMode: "contain",
    borderRadius: 100,
  },

  status: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "bold",
    color: "#555",
  },

  dimensionsText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
});
