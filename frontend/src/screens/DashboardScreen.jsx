import { useEffect, useMemo, useState } from "react";
import { RefreshControl, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppButton from "../components/AppButton";
import AssignmentCard from "../components/AssignmentCard";
import AssignmentForm from "../components/AssignmentForm";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { colors, spacing } from "../theme";

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAssignments() {
    setLoading(true);
    setError("");

    try {
      const data = await api("/assignments");
      setAssignments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  async function addAssignment(payload) {
    const created = await api("/assignments", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    setAssignments((current) => [created, ...current]);
  }

  async function toggleAssignment(assignment) {
    const updated = await api(`/assignments/${assignment.id}`, {
      method: "PATCH",
      body: JSON.stringify({ isCompleted: !assignment.is_completed })
    });

    setAssignments((current) => current.map((item) => (item.id === updated.id ? updated : item)));
  }

  async function deleteAssignment(id) {
    await api(`/assignments/${id}`, { method: "DELETE" });
    setAssignments((current) => current.filter((item) => item.id !== id));
  }

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const matchesStatus =
        status === "all" ||
        (status === "active" && !assignment.is_completed) ||
        (status === "completed" && assignment.is_completed);
      const matchesSearch = assignment.title.toLowerCase().includes(search.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [assignments, search, status]);

  const completed = assignments.filter((assignment) => assignment.is_completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={loadAssignments} tintColor={colors.emerald} />}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome, {user.name}</Text>
            <Text style={styles.title}>Assignment Tracker</Text>
          </View>
          <AppButton
            label="Logout"
            variant="secondary"
            onPress={logout}
            icon={<MaterialCommunityIcons name="logout" size={18} color={colors.text} />}
          />
        </View>

        <View style={styles.metrics}>
          <Metric label="Total" value={assignments.length} />
          <Metric label="Done" value={completed} />
          <Metric label="Open" value={assignments.length - completed} />
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="calendar-plus" size={22} color={colors.emerald} />
            <Text style={styles.sectionTitle}>Add assignment</Text>
          </View>
          <AssignmentForm onAdd={addAssignment} />
        </View>

        <View style={styles.card}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            style={styles.search}
            placeholder="Search assignments"
            placeholderTextColor="#98a2b3"
          />

          <View style={styles.filters}>
            {["all", "active", "completed"].map((item) => (
              <AppButton
                key={item}
                label={item}
                variant={status === item ? "primary" : "secondary"}
                onPress={() => setStatus(item)}
              />
            ))}
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.list}>
          {filteredAssignments.length ? (
            filteredAssignments.map((assignment) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                onToggle={toggleAssignment}
                onDelete={deleteAssignment}
              />
            ))
          ) : (
            <Text style={styles.empty}>{loading ? "Loading..." : "No assignments match this view."}</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Metric({ label, value }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  container: {
    padding: spacing.page,
    gap: 18
  },
  header: {
    gap: 14
  },
  welcome: {
    color: colors.emeraldDark,
    fontSize: 14,
    fontWeight: "800"
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900"
  },
  metrics: {
    flexDirection: "row",
    gap: 10
  },
  metric: {
    flex: 1,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    backgroundColor: colors.surface
  },
  metricValue: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900"
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  card: {
    gap: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: spacing.radius,
    padding: 16,
    backgroundColor: colors.surface
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900"
  },
  search: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: colors.text,
    fontSize: 15
  },
  filters: {
    flexDirection: "row",
    gap: 8
  },
  list: {
    gap: 12
  },
  empty: {
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: spacing.radius,
    color: colors.muted,
    backgroundColor: colors.surface,
    fontWeight: "700"
  },
  error: {
    color: colors.red,
    fontWeight: "700"
  }
});

