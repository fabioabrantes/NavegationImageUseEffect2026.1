import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationStack } from "../NavigationStack";
import { AntDesign } from "@expo/vector-icons";

import { Perfil } from "../../screens/Perfil";
import { Config } from "../../screens/Config";

const { Navigator, Screen } = createDrawerNavigator();

export function NavigationDrawer() {
  return (
    <Navigator screenOptions={{headerShown:true,}}>
      <Screen
        name="NavigationStack"
        component={NavigationStack}
        options={{
          title: "Página Inicial",
          drawerIcon: ({ color, size }) => (
            <AntDesign name="profile" size={size} color={color} />
          ),
        }}
      />

      <Screen name="Perfil" component={Perfil} />

      <Screen name="Configurações" component={Config} />
    </Navigator>
  );
}
