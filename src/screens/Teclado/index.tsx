import { useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
} from "react-native";

import { Input } from "../../components/Input";
import { styles } from "./styles";

export function Teclado() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profissao, setProfissao] = useState("");

  function handleSubmit() {
    if (!name.trim() || !email.trim() || !profissao.trim()) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    Alert.alert("Cadastrado com sucesso!", `${name} - ${email} - ${profissao}`);

    // limpa os campos
    setName("");
    setEmail("");
    setProfissao("");

    Keyboard.dismiss();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Formulário</Text>

          <View style={styles.inputWrapper}>
            <Input
              namePlaceholder="Nome"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#fff"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Input
              namePlaceholder="Email"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#fff"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Input
              namePlaceholder="Profissão"
              value={profissao}
              onChangeText={setProfissao}
              returnKeyType="done"
              placeholderTextColor="#fff"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
