import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import { useAuth } from "../context/AuthContext";
import { colors, spacing } from "../theme";

export default function AuthScreen() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const isRegister = mode === "register";

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit() {
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await register(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.brandIcon}>
            <MaterialCommunityIcons name="book-open-page-variant" size={32} color="#fff" />
          </View>

          <View style={styles.header}>
            <Text style={styles.title}>Assignment Tracker</Text>
            <Text style={styles.subtitle}>Track deadlines, priorities, and progress from your phone.</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.tabs}>
              <AppButton label="Login" variant={isRegister ? "secondary" : "primary"} onPress={() => setMode("login")} />
              <AppButton
                label="Register"
                variant={isRegister ? "primary" : "secondary"}
                onPress={() => setMode("register")}
              />
            </View>

            <View style={styles.form}>
              {isRegister ? (
                <Field
                  label="Name"
                  value={form.name}
                  onChangeText={(value) => updateField("name", value)}
                  autoComplete="name"
                />
              ) : null}

              <Field
                label="Email"
                value={form.email}
                onChangeText={(value) => updateField("email", value)}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
              />

              <Field
                label="Password"
                value={form.password}
                onChangeText={(value) => updateField("password", value)}
                secureTextEntry
                autoComplete={isRegister ? "new-password" : "password"}
              />

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <AppButton
                label={loading ? "Please wait..." : isRegister ? "Create account" : "Login"}
                disabled={loading}
                onPress={handleSubmit}
                icon={<MaterialCommunityIcons name={isRegister ? "account-plus" : "login"} size={20} color="#fff" />}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, ...props }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor="#98a2b3" {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  keyboard: {
    flex: 1
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.page,
    gap: 24
  },
  brandIcon: {
    width: 58,
    height: 58,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.emerald
  },
  header: {
    gap: 8
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 17,
    lineHeight: 25
  },
  card: {
    gap: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: spacing.radius,
    backgroundColor: colors.surface
  },
  tabs: {
    flexDirection: "row",
    gap: 10
  },
  form: {
    gap: 14
  },
  label: {
    marginBottom: 6,
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700"
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: colors.text,
    fontSize: 15
  },
  error: {
    color: colors.red,
    fontWeight: "700"
  }
});

