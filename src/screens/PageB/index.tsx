import { View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Header } from "../../components/Header";
import { Content } from "../../components/Content";

import { styles } from "./styles";
import { useState } from "react";

interface RouteParams {
  user: {
    name: string;
    cpf: string;
  };
}
export function PageB() {
  const navigation = useNavigation();
  const route = useRoute();

  const { user } = route.params as RouteParams;

  function handleGoBack() {
    navigation.goBack();
  }

  function handleMoveToTab() {
    navigation.navigate("NavigationTab");
  }

  return (
    <View style={styles.container}>
      <Header onBack={handleGoBack} onMove={handleMoveToTab} />

      <Content name="Tela B" />
      <Content name={`Nome: ${user.name}`} />
      <Content name={`CPF: ${user.cpf}`} />
    </View>
  );
}
