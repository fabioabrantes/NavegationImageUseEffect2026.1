import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18181B",
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: 30,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#F4F4F5",
  },
  emptyMsg: {
    textAlign: "center",
    color: "#777",
    fontSize: 16,
    marginTop: 20,
  },
  flatList: {
    width: "100%",
  },
  flatListContainer: {
    paddingTop: 20,
  },
  itemBox: {
    backgroundColor: "#F4F4F5",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    width: "100%",
  },
  itemText: {
    fontWeight: "bold",
  },
  status: {
    fontSize: 16,
    color: "#F4F4F5",
    marginBottom: 10,
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#008cff",
    padding: 12,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  btnClear: {
    backgroundColor: "#ff4d4d",
    marginBottom: 40,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  form: {
    width: "100%",
    marginBottom: 10,
    gap: 20,
  },
  inputWrapper: {
    height: 80,
    width: "100%",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
  },
});
