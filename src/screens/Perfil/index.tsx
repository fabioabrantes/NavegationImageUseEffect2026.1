import { View, Text, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

export function Perfil() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil do usuário</Text>
    </View>
  );
}
