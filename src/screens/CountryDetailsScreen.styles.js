import { StyleSheet } from "react-native";

const cardBase = {
  backgroundColor: "#13233A",
  borderRadius: 24,
  borderWidth: 1,
  borderColor: "#233754",
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#09111F",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#09111F",
  },
  emptyText: {
    color: "#F5F7FB",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  screen: {
    flex: 1,
    backgroundColor: "#09111F",
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 42,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F5F7FB",
  },
  section: {
    marginTop: 10,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backText: {
    color: "#F5F7FB",
    fontSize: 16,
    fontWeight: "600",
  },
  heroCard: {
    paddingTop: 22,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  flagBadge: {
    width: 82,
    height: 82,
    borderRadius: 24,
    backgroundColor: "#18263D",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  flag: {
    fontSize: 42,
  },
  flagImage: {
    width: "100%",
    height: "100%",
  },
  favoriteButton: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#18263D",
    borderWidth: 1,
    borderColor: "#233754",
  },
  favoriteButtonActive: {
    backgroundColor: "rgba(255, 113, 136, 0.12)",
    borderColor: "#FF7188",
  },
  favoriteIcon: {
    fontSize: 22,
    color: "#9AAECC",
  },
  favoriteIconActive: {
    color: "#FF7188",
  },
  countryName: {
    color: "#F5F7FB",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 6,
  },
  region: {
    color: "#4FD1B5",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 18,
  },
  infoCard: {
    ...cardBase,
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#233754",
    gap: 16,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoLabel: {
    color: "#9AAECC",
    fontSize: 14,
  },
  infoValue: {
    flex: 1,
    color: "#F5F7FB",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
  },
  bordersCard: {
    ...cardBase,
    marginTop: 14,
    padding: 18,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  loadingBorderBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  loadingBorderText: {
    color: "#9AAECC",
    fontSize: 14,
  },
  borderErrorText: {
    color: "#FF7188",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 14,
  },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "rgba(79, 209, 181, 0.15)",
  },
  tagText: {
    color: "#4FD1B5",
    fontSize: 13,
    fontWeight: "700",
  },
  emptyBordersText: {
    color: "#9AAECC",
    fontSize: 14,
    lineHeight: 22,
  },
});

export default styles;
