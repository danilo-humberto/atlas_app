import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 18,
  },
  content: {
    paddingVertical: 4,
  },
  button: {
    marginRight: 12,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
    backgroundColor: "#101B2D",
    borderWidth: 1,
    borderColor: "#233754",
  },
  buttonActive: {
    backgroundColor: "rgba(79, 209, 181, 0.15)",
    borderColor: "#4FD1B5",
  },
  label: {
    color: "#9AAECC",
    fontSize: 14,
    fontWeight: "600",
  },
  labelActive: {
    color: "#4FD1B5",
  },
});

export default styles;
