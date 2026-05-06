import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { Header } from "../../components/Header";
import { Content } from "../../components/Content";

import { styles } from "./styles";

export function PageC() {
  const navigation = useNavigation();

  function handleGoTelaA() {
    navigation.navigate("PageA");
  }

  function handleGoTelaDrawer() {
    navigation.navigate("NavigationDrawer");
  }
  return (
    <View style={styles.container}>
      <Header onBack={handleGoTelaA} onMove={handleGoTelaDrawer} />

      <Content name="Tela C" />
    </View>
  );
}
