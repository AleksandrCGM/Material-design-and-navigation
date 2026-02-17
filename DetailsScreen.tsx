import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { TextInput, Button } from "react-native-paper";

console.log("LOGIN DETAILS SCREEN LOADED");

type LoginFormState = {
  username: string;
  password: string;
};

export default function DetailsScreen() {
  const [form, setForm] = useState<LoginFormState>({ username: "", password: "" });
  const [showError, setShowError] = useState(false);

  const handleSubmit = () => {
    setShowError(true);

    if (form.username.trim().length > 0 && form.password.trim().length > 0) {
      console.log("Form submitted:", form);
      setForm({ username: "", password: "" });
      setShowError(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Username"
        style={styles.field}
        keyboardType="email-address"
        value={form.username}
        onChangeText={(text) => setForm((prev) => ({ ...prev, username: text }))}
        error={form.username.trim() === "" && showError}
      />

      <TextInput
        label="Password"
        secureTextEntry
        style={styles.field}
        value={form.password}
        onChangeText={(text) => setForm((prev) => ({ ...prev, password: text }))}
        error={form.password.trim() === "" && showError}
      />

      <Button mode="contained" onPress={handleSubmit}>
        Submit
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  field: {
    marginTop: 16,
    marginHorizontal: 8,
    marginBottom: 16,
  },
});
