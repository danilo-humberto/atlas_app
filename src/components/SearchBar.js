import React from "react";
import { TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import styles from "./SearchBar.styles";

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={15} style={styles.icon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Buscar país..."
        placeholderTextColor="#9AAECC"
        selectionColor="#4FD1B5"
        style={styles.input}
      />
    </View>
  );
}
