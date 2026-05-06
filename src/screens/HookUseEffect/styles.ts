import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#211f1fff",
    paddingHorizontal: 20,
    paddingTop: 80,
  },

  texto: {
    fontSize: 20,
    color: "#e2dadaff",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#e2dadaff",
  },

  receitaCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },

  receitaTitulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#2C3E50",
  },

  ingredientes: {
    fontSize: 16,
    color: "#555",
  },

  botaoArea: {
    marginVertical: 20,
    alignSelf: "center",
  },
});
