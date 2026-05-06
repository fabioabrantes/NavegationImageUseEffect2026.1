import {AntDesign}  from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Home } from "../../screens/Home";
import { Config } from "../../screens/Config";
import { Perfil } from "../../screens/Perfil";

const { Navigator, Screen } = createBottomTabNavigator();

/**
 * Navegação em abas (Tab Navigation).
 * Perfeita para menus fixos como: Home, Perfil, Configurações etc.
 */
export function NavigationTab() {
  return (
    <Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "yellow",
        tabBarLabelStyle: {
          fontSize: 16,
          color: "black",
          fontWeight: "bold",
        },
        tabBarLabelPosition: "below-icon",
        tabBarActiveBackgroundColor: "pink",
        tabBarInactiveBackgroundColor: "#5cd46e12",
        tabBarStyle: {
          height: 80,
        },
      }}
    >
      <Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ size, color }) => (
            <AntDesign name="folder-add" size={size} color="blue" />
          ),
           tabBarLabel: () => null, // remove apenas dessa aba
        }}
      />
      <Screen
        name="Perfil"
        component={Perfil}
        options={{
          title: "Perfil usuário",
          tabBarIcon: ({ size, color }) => (
            <AntDesign name="usb" size={size} color="red" />
          ),
        }}
      />
      <Screen
        name="Config"
        component={Config}
        options={{
          title: "Configuração",
          tabBarIcon: ({ size, color }) => (
            <AntDesign name="check-circle" size={size} color="green" />
          ),
        }}
      />
    </Navigator>
  );
}
