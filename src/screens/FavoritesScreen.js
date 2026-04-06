import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "./FavoritesScreen.styles";

export default function FavoritesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={styles.overline}>Selecao rapida</Text>
            <Text style={styles.title}>Favoritos</Text>
            <Text style={styles.subtitle}>
              Nenhum pais marcado como favorito.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
