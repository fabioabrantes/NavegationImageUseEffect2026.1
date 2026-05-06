import { View, Text, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

export function Home() {
  const navigation = useNavigation();

  function goToPageA() {
    navigation.navigate("PageA");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Home</Text>

      <Button title="Ir para PageA" onPress={goToPageA} />
    </View>
  );
}
