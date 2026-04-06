import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#09111F",
  },
  screen: {
    flex: 1,
    backgroundColor: "#09111F",
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 36,
  },
  header: {
    marginBottom: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#F5F7FB",
    letterSpacing: 0.3,
    marginTop: 6,
    marginBottom: 10,
  },
  overline: {
    color: "#F4B860",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F5F7FB",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 22,
    marginBottom: 16,
  },
  sortWrapper: {
    marginTop: 18,
  },
  sortLabel: {
    color: "#9AAECC",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#13233A",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#233754",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  sortButtonText: {
    color: "#F5F7FB",
    fontSize: 15,
    fontWeight: "600",
  },
  sortDropdown: {
    marginTop: 8,
    backgroundColor: "#13233A",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#233754",
    overflow: "hidden",
  },
  sortOption: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#233754",
  },
  sortOptionActive: {
    backgroundColor: "rgba(79, 209, 181, 0.15)",
  },
  sortOptionText: {
    color: "#9AAECC",
    fontSize: 14,
    fontWeight: "600",
  },
  sortOptionTextActive: {
    color: "#4FD1B5",
  },
  resultCount: {
    color: "#9AAECC",
    fontSize: 13,
    fontWeight: "600",
    backgroundColor: "#18263D",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#13233A",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#233754",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 18,
  },
  statusText: {
    color: "#9AAECC",
    fontSize: 14,
  },
  errorText: {
    color: "#FF7188",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default styles;
