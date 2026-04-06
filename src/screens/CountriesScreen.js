import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import CategoryFilter from "../components/CategoryFilter";
import CountryItem from "../components/CountryItem";
import SearchBar from "../components/SearchBar";
import styles from "./CountriesScreen.styles";

const categories = ["Todos", "América", "Europa", "Ásia", "África", "Oceania"];

const mapRegion = {
  Todos: "Todos",
  América: "Americas",
  Europa: "Europe",
  Ásia: "Asia",
  África: "Africa",
  Oceania: "Oceania",
};

const sortOptions = [
  { label: "Nome (A-Z)", value: "name-asc" },
  { label: "Nome (Z-A)", value: "name-desc" },
  { label: "População (maior)", value: "population-desc" },
  { label: "População (menor)", value: "population-asc" },
];

export default function CountriesScreen({ navigation }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedSort, setSelectedSort] = useState("name-asc");
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      setIsLoading(true);

      try {
        const response = await axios.get(
          "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,area,region,subregion,languages,currencies,borders",
        );

        setCountries(response.data);
        setErrorMessage("");
      } catch (error) {
        setErrorMessage("Nao foi possivel carregar os paises.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((item) => {
    const matchesRegion =
      selectedCategory === "Todos" ||
      item.region === mapRegion[selectedCategory];

    const matchesText =
      searchTerm.trim() === "" ||
      item.name?.common?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.capital?.[0]?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesRegion && matchesText;
  });

  const sortedCountries = [...filteredCountries];

  if (selectedSort === "name-asc") {
    sortedCountries.sort((a, b) =>
      (a.name?.common || "").localeCompare(b.name?.common || ""),
    );
  }

  if (selectedSort === "name-desc") {
    sortedCountries.sort((a, b) =>
      (b.name?.common || "").localeCompare(a.name?.common || ""),
    );
  }

  if (selectedSort === "population-desc") {
    sortedCountries.sort((a, b) => (b.population || 0) - (a.population || 0));
  }

  if (selectedSort === "population-asc") {
    sortedCountries.sort((a, b) => (a.population || 0) - (b.population || 0));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <FlatList
          data={sortedCountries}
          keyExtractor={(item, index) => item.name?.common || String(index)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.overline}>Atlas App</Text>
              <Text style={styles.title}>Explorar paises</Text>

              <SearchBar value={searchTerm} onChangeText={setSearchTerm} />

              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              <View style={styles.sortWrapper}>
                <Text style={styles.sortLabel}>Ordenar por</Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setShowSortOptions(!showSortOptions)}
                  style={styles.sortButton}
                >
                  <Text style={styles.sortButtonText}>
                    {
                      sortOptions.find(
                        (option) => option.value === selectedSort,
                      )?.label
                    }
                  </Text>
                  <Ionicons
                    name={showSortOptions ? "chevron-up" : "chevron-down"}
                    size={18}
                    color="#4FD1B5"
                  />
                </TouchableOpacity>

                {showSortOptions ? (
                  <View style={styles.sortDropdown}>
                    {sortOptions.map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        activeOpacity={0.85}
                        onPress={() => {
                          setSelectedSort(option.value);
                          setShowSortOptions(false);
                        }}
                        style={[
                          styles.sortOption,
                          selectedSort === option.value &&
                            styles.sortOptionActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.sortOptionText,
                            selectedSort === option.value &&
                              styles.sortOptionTextActive,
                          ]}
                        >
                          {option.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ) : null}
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Lista de paises</Text>
                <Text style={styles.resultCount}>
                  {sortedCountries.length}{" "}
                  {sortedCountries.length === 1 ? "pais" : "paises"}
                </Text>
              </View>

              {isLoading ? (
                <View style={styles.statusCard}>
                  <ActivityIndicator size="small" color="#4FD1B5" />
                  <Text style={styles.statusText}>Carregando paises...</Text>
                </View>
              ) : null}

              {errorMessage ? (
                <View style={styles.statusCard}>
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}
            </View>
          }
          renderItem={({ item }) => (
            <CountryItem
              item={item}
              onPress={() =>
                navigation.navigate("CountryDetailsScreen", { item })
              }
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}
