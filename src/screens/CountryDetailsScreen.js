import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "./CountryDetailsScreen.styles";

function InfoRow({ label, value, isLast = false }) {
  return (
    <View style={[styles.infoRow, isLast && styles.infoRowLast]}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function CountryDetailsScreen({ navigation, route }) {
  const [item, setItem] = useState(route.params?.item);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoadingBorder, setIsLoadingBorder] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setItem(route.params?.item);
    setIsFavorite(false);
  }, [route.params?.item]);

  useEffect(() => {
    navigation.setOptions({
      title: item?.name?.common || item?.name || "Pais sem nome",
    });
  }, [item, navigation]);

  async function handleBorderPress(code) {
    try {
      setIsLoadingBorder(true);
      setErrorMessage("");

      const response = await axios.get(
        `https://restcountries.com/v3.1/alpha/${code}`,
      );

      setItem(Array.isArray(response.data) ? response.data[0] : response.data);
      setIsFavorite(false);
    } catch (error) {
      setErrorMessage("Nao foi possivel carregar o pais fronteirico.");
    } finally {
      setIsLoadingBorder(false);
    }
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Nenhum pais encontrado.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        style={styles.screen}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#F5F7FB" />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>

        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.flagBadge}>
              {(item.flags?.png || item.flag || "").startsWith("http") ? (
                <Image
                  source={{ uri: item.flags?.png || item.flag }}
                  accessibilityLabel={item.flags?.alt || "Bandeira do pais"}
                  style={styles.flagImage}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.flag}>{item.flag}</Text>
              )}
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setIsFavorite((current) => !current)}
              style={[
                styles.favoriteButton,
                isFavorite && styles.favoriteButtonActive,
              ]}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={22}
                style={[
                  styles.favoriteIcon,
                  isFavorite && styles.favoriteIconActive,
                ]}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.countryName}>
            {item.name?.common || item.name || "Pais sem nome"}
          </Text>
          <Text style={styles.region}>
            {item.subregion || "Nao informado"} - {item.region || "Nao informado"}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informacoes gerais</Text>
          <View style={styles.infoCard}>
            <InfoRow
              label="Capital"
              value={
                Array.isArray(item.capital)
                  ? item.capital[0]
                  : item.capital || "Nao informado"
              }
            />
            <InfoRow
              label="Populacao"
              value={
                typeof item.population === "number"
                  ? item.population.toLocaleString("pt-BR")
                  : item.population || "0"
              }
            />
            <InfoRow
              label="Area"
              value={
                typeof item.area === "number"
                  ? `${item.area.toLocaleString("pt-BR")} km2`
                  : item.area || "Nao informado"
              }
            />
            <InfoRow
              label="Moeda"
              value={
                item.currencies
                  ? Object.values(item.currencies)
                      .map((currencyItem) => currencyItem.name)
                      .join(", ")
                  : item.currency || "Nao informado"
              }
            />
            <InfoRow
              label="Idiomas"
              value={
                item.languages
                  ? Array.isArray(item.languages)
                    ? item.languages.join(", ")
                    : Object.values(item.languages).join(", ")
                  : "Nao informado"
              }
              isLast
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paises fronteiricos</Text>
          <View style={styles.bordersCard}>
            {isLoadingBorder ? (
              <View style={styles.loadingBorderBox}>
                <ActivityIndicator size="small" color="#4FD1B5" />
                <Text style={styles.loadingBorderText}>
                  Carregando pais fronteirico...
                </Text>
              </View>
            ) : null}

            {errorMessage ? (
              <Text style={styles.borderErrorText}>{errorMessage}</Text>
            ) : null}

            <View style={styles.tagsContainer}>
              {(item.borders || []).length ? (
                item.borders.map((border) => (
                  <TouchableOpacity
                    key={border}
                    activeOpacity={0.85}
                    onPress={() => handleBorderPress(border)}
                    style={styles.tag}
                  >
                    <Text style={styles.tagText}>{border}</Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.emptyBordersText}>
                  Este pais nao possui fronteiras.
                </Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
