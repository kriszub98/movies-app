import { Ionicons } from "@expo/vector-icons"; // expo install @expo/vector-icons
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginForm() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused] = useState(false);
  const [secure, setSecure] = useState(true);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={80} color="#1E90FF" />
        <Text style={styles.title}>Logowanie</Text>
      </View>

      {/* Login */}
      <View>
        <View style={styles.labelRow}>
          <Ionicons name="person" size={16} color="#333" />
          <Text style={styles.label}>Login:</Text>
        </View>
        <TextInput
          style={[styles.input, { color: focused ? "#000" : "#555" }]}
          value={login}
          onChangeText={setLogin}
          placeholder="Wpisz login"
          placeholderTextColor="#aaa"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>

      {/* Password */}
      <View>
        <View style={styles.labelRow}>
          <Ionicons name="lock-closed" size={16} color="#333" />
          <Text style={styles.label}>Hasło:</Text>
        </View>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { flex: 1, borderWidth: 0 }]}
            value={password}
            onChangeText={setPassword}
            placeholder="Wpisz hasło"
            placeholderTextColor="#aaa"
            secureTextEntry={secure}
          />
          <TouchableOpacity
            onPress={() => setSecure(!secure)}
            style={styles.eyeButton}
          >
            <Ionicons
              name={secure ? "eye-off" : "eye"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Zaloguj</Text>
      </TouchableOpacity>

      {/* Footer text */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Losowy napis na dole ekranu 🙂</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
    color: "#1E90FF",
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  eyeButton: {
    padding: 10,
  },
  button: {
    backgroundColor: "#1E90FF",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  footerText: {
    color: "#666",
    fontSize: 14,
  },
});
