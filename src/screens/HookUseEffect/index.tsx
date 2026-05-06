import { useState, useEffect } from "react";
import { View, Button, Text, FlatList } from "react-native";

import { styles } from "./styles";

type Receitatype = {
  name: string;
  ingredientes: string[];
};
export function HookUseEffect() {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState(" ");
  const [receitas, setReceitas] = useState<Receitatype[]>([]);

  function handleIncrement() {
    setCount((count) => count + 1);
  }
  async function getReceitas() {
    const lista = [
      // chamada api
      {
        name: "leguminosas",
        ingredientes: ["verdura", "pimentão"],
      },
    ];

    setReceitas((anterior) => [...anterior, ...lista]);
  }

  useEffect(() => {
    setMsg("O componente foi montado/atualizado " + count + " vez(es)");
    getReceitas();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Você clicou {count} vez(es)</Text>

      <Text style={styles.texto}>{msg}</Text>

      <View style={styles.botaoArea}>
        <Button title="Clique Aqui" onPress={handleIncrement} />
      </View>

      <FlatList
        data={receitas}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.receitaCard}>
            <Text style={styles.receitaTitulo}>🍲 {item.name}</Text>
            <Text style={styles.ingredientes}>
              Ingredientes: {item.ingredientes.join(", ")}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
