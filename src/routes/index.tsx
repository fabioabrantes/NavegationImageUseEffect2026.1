import { NavigationContainer } from "@react-navigation/native";

import { NavigationDrawer } from "./NavigationDrawer";

/**
 * Componente raiz de rotas.
 * Aqui você pode trocar qual "root navigator" usar (drawer / stack / tab)
 * para fins didáticos. Por padrão usamos o Drawer que engloba o Stack.
 */
export function Routes() {
  return (
    <NavigationContainer>
      {/* Drawer contém o Stack, que por sua vez pode abrir Tabs */}
      <NavigationDrawer />
    </NavigationContainer>
  );
}
