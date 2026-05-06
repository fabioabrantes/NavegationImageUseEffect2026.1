import { useState } from "react";
import { Image, Text, View, Dimensions } from "react-native";

import LogoIFPB from "../../assets/logoIFPB.png";
import DefaultImage from "../../assets/placeholder.png";
import LogoZumbi from "../../assets/zumbi.svg";

import { styles } from "./styles";

export function Images() {
  const [status, setStatus] = useState("");

  const { width, height } = Dimensions.get("window");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demonstração de Imagens</Text>

      {/* PNG / JPEG */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Logo PNG (local)</Text>
        <Image style={[styles.sample, { width: width * 0.35 }]} source={LogoIFPB} />
      </View>

      {/* Imagem remota com estado */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Imagem Remota com Placeholder</Text>

        <Image
          style={[styles.sample, { width: width * 0.35 }]}
          source={{ uri: "https://github.com/fabioabrantes.png" }}
          defaultSource={DefaultImage}
          onLoadStart={() => setStatus("Carregando...")}
          onLoad={() => setStatus("Carregada!")}
        />

        <Text style={styles.status}>{status}</Text>
      </View>

      {/* SVG */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>SVG como Componente</Text>
        <LogoZumbi width={width * 0.3} height={width * 0.3} />
      </View>

      <Text style={styles.dimensionsText}>
        Tela: {width.toFixed(0)}px × {height.toFixed(0)}px
      </Text>
    </View>
  );
}
