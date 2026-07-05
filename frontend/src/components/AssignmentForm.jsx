import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppButton from "./AppButton";
import PrioritySelector from "./PrioritySelector";
import { colors } from "../theme";

const initialForm = {
  title: "",
  description: "",
  dueDate: "",
  priority: "medium"
};

export default function AssignmentForm({ onAdd }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit() {
    setSaving(true);
    setError("");

    try {
      await onAdd(form);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.form}>
      <View>
        <Text style={styles.label}>Title</Text>
        <TextInput
          value={form.title}
          onChangeText={(value) => updateField("title", value)}
          style={styles.input}
          placeholder="Research paper"
          placeholderTextColor="#98a2b3"
        />
      </View>

      <View>
        <Text style={styles.label}>Description</Text>
        <TextInput
          value={form.description}
          onChangeText={(value) => updateField("description", value)}
          style={[styles.input, styles.textArea]}
          multiline
          placeholder="Notes, requirements, or class name"
          placeholderTextColor="#98a2b3"
        />
      </View>

      <View>
        <Text style={styles.label}>Due date</Text>
        <TextInput
          value={form.dueDate}
          onChangeText={(value) => updateField("dueDate", value)}
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#98a2b3"
          autoCapitalize="none"
        />
      </View>

      <PrioritySelector value={form.priority} onChange={(value) => updateField("priority", value)} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <AppButton
        label={saving ? "Adding..." : "Add assignment"}
        disabled={saving || !form.title.trim()}
        onPress={handleSubmit}
        icon={<MaterialCommunityIcons name="calendar-plus" size={20} color="#fff" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14
  },
  label: {
    marginBottom: 6,
    fontSize: 13,
    fontWeight: "700",
    color: colors.muted
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    color: colors.text,
    fontSize: 15
  },
  textArea: {
    minHeight: 86,
    paddingTop: 10,
    textAlignVertical: "top"
  },
  error: {
    color: colors.red,
    fontWeight: "600"
  }
});

