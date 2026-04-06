import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#13233A",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#233754",
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    marginBottom: 16,
  },
  cardDisabled: {
    opacity: 0.98,
  },
  flagWrapper: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#18263D",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    overflow: "hidden",
  },
  flag: {
    fontSize: 30,
  },
  flagImage: {
    width: "100%",
    height: "100%",
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  name: {
    color: "#F5F7FB",
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    marginRight: 8,
  },
  meta: {
    color: "#9AAECC",
    fontSize: 14,
    lineHeight: 20,
  },
  heart: {
    color: "#FF7188",
    fontSize: 18,
  },
  chevron: {
    color: "#4FD1B5",
    marginLeft: 12,
  },
});

export default styles;
