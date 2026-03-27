import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 25,
  },
  header: {
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    borderRadius: 5,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
  },
  infoPokemon: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  info: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  infoDimensions: {
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
  },
  footerCardContainer: {
    width: 88,
    height: 88,
  },
  footerCard: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 5,
  },
});
