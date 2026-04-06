import { Image, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import styles from "./CountryItem.styles";

export default function CountryItem({
  item,
  onPress,
  showHeart = false,
  showChevron = true,
  showPopulation = true,
}) {
  const flag = item.flags?.png || item.flag || "";
  const name = item.name?.common || item.name || "Pais sem nome";
  const capital = Array.isArray(item.capital)
    ? item.capital[0]
    : item.capital || "Nao informado";
  const population =
    typeof item.population === "number"
      ? item.population.toLocaleString("pt-BR")
      : item.population || "0";

  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.92}
        disabled={!onPress}
        onPress={onPress}
        style={[styles.card, !onPress && styles.cardDisabled]}
      >
        <View style={styles.flagWrapper}>
          {flag.startsWith("http") ? (
            <Image
              source={{ uri: flag }}
              accessibilityLabel={item.flags?.alt || "Bandeira do pais"}
              style={styles.flagImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.flag}>{flag}</Text>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.name}>{name}</Text>
            {showHeart ? (
              <Ionicons name="heart" size={18} style={styles.heart} />
            ) : null}
          </View>
          <Text style={styles.meta}>Capital: {capital}</Text>
          {showPopulation ? (
            <Text style={styles.meta}>Populacao: {population}</Text>
          ) : null}
        </View>

        {showChevron ? (
          <Ionicons name="chevron-forward" size={20} style={styles.chevron} />
        ) : null}
      </TouchableOpacity>
    </View>
  );
}
