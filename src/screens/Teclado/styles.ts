import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1D",
  },

  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: 100,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 40,
  },

  button: {
    marginTop: 30,
    width: "100%",
    height: 54,
    backgroundColor: "#0EA5E9",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  inputWrapper: {
    height: 80,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
  },
});
