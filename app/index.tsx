import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TextInput, Button, TouchableOpacity } from "react-native";
import { getUsers, addUser, deleteUser, updateUser } from "../src/api/usersapi";

type User = { id: string; name: string; email: string };

export default function Index() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (e) {
      console.error("Error cargando usuarios:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!name || !email) return;
    if (editingUser) {
      // 🔹 Editar usuario
      await updateUser(editingUser.id, { name, email });
      setEditingUser(null);
    } else {
      // 🔹 Crear usuario
      await addUser({ name, email });
    }
    setName(""); setEmail("");
    load();
  };

  const handleDelete = async (id: string) => {
    await deleteUser(id);
    load();
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestión de Usuarios</Text>

      {/* Form */}
      <View style={styles.form}>
        <TextInput placeholder="Nombre" value={name} onChangeText={setName} style={styles.input}/>
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input}/>
        <Button title={editingUser ? "Actualizar" : "Agregar"} onPress={handleAdd}/>
      </View>

      {/* Lista */}
      {loading ? (
        <Text style={{ textAlign: "center" }}>Cargando...</Text>
      ) : users.length === 0 ? (
        <Text style={{ textAlign: "center" }}>No hay usuarios</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.email}>{item.email}</Text>
              </View>
              <View style={{ flexDirection: "row", gap: 10 }}>
                <TouchableOpacity onPress={() => handleEdit(item)}>
                  <Text style={styles.edit}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={styles.delete}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  form: { marginBottom: 16, gap: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6 },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  name: { fontSize: 16, fontWeight: "600" },
  email: { color: "#666" },
  delete: { color: "#d00", fontWeight: "600" },
  edit: { color: "#007bff", fontWeight: "600" },
});







