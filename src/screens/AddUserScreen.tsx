import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import axios from "axios";
import React, { useState } from "react";
import { Alert, Button, TextInput, View } from "react-native";
import { RootStackParamList } from "../../App";

export default function AddUserScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleSave = async () => {
    try {
      await axios.post("http://localhost:3000/api/users", { name, email });
      Alert.alert("Éxito", "Usuario creado");
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo crear el usuario");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
        style={{ borderBottomWidth: 1, marginBottom: 15 }}
      />
      <TextInput
        placeholder="Correo"
        value={email}
        onChangeText={setEmail}
        style={{ borderBottomWidth: 1, marginBottom: 15 }}
      />
      <Button title="Guardar" onPress={handleSave} />
    </View>
  );
}



