import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Input } from "../../components/Input"; // caminho conforme seu projeto
import { ButtonCustom } from "../../components/ButtonCustom";

import { styles } from "./styles";

export function AsyncStorageExample() {
  const [token, setToken] = useState<string | null>(null);
  const [list, setList] = useState<string[]>([]);
  const [newText, setNewText] = useState(""); // ← texto do Input

  useEffect(() => {
    async function loadData() {
      const savedToken = await AsyncStorage.getItem("token");
      const savedList = await AsyncStorage.getItem("myList");

      if (savedToken) setToken(savedToken);
      if (savedList) setList(JSON.parse(savedList));
    }

    loadData();
  }, []);

  async function handleAddItem() {
    if (newText.trim().length === 0) {
      Alert.alert("Atenção", "Digite algum texto antes de adicionar!");
      return;
    }

    // Adiciona o item digitado
    const updatedList = [...list, newText];
    setList(updatedList);

    // Salva no AsyncStorage
    await AsyncStorage.setItem("myList", JSON.stringify(updatedList));

    // Limpa o input
    setNewText("");
  }
  async function handleAddToken() {
    if (!token) {
      const newToken = "abc123_token";
      await AsyncStorage.setItem("token", newToken);
      setToken(newToken);
    }
  }

  async function handleClear() {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("myList");

    setToken(null);
    setList([]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de compras</Text>

      <View style={styles.form}>
        <View style={styles.inputWrapper}>
          <Input
            namePlaceholder="Digite um item..."
            value={newText}
            onChangeText={setNewText}
            placeholderTextColor="#F4F4F5"
          />

          <ButtonCustom
            iconName="add-to-list"
            variant="primary"
            onPress={handleAddItem}
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleAddToken}>
          <Text style={styles.btnText}>gerar token</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnClear]}
          onPress={handleClear}
        >
          <Text style={styles.btnText}>Limpar token e lista</Text>
        </TouchableOpacity>
      </View>

      {token ? (
        <FlatList
          data={list}
          keyExtractor={(item, index) => String(index)}
          ListEmptyComponent={
            <Text style={styles.emptyMsg}>Nenhum item cadastrado...</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.itemBox}>
              <Text style={styles.itemText}>{item}</Text>
            </View>
          )}
          style={styles.flatList}
          contentContainerStyle={styles.flatListContainer}
        />
      ) : (
        <Text style={styles.status}>
          Token atual:{" "}
          {token
            ? token
            : "Nenhum token encontrado. não pode visualizar a lista"}
        </Text>
      )}
    </View>
  );
}
