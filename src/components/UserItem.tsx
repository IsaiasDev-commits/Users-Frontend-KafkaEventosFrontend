import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export default function UserItem({ user }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text>{user.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
});





