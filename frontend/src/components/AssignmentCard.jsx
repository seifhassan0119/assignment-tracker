import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../theme";

const priorityColors = {
  low: colors.sky,
  medium: colors.amber,
  high: colors.red
};

export default function AssignmentCard({ assignment, onToggle, onDelete }) {
  return (
    <View style={[styles.card, assignment.is_completed && styles.completedCard]}>
      <Pressable onPress={() => onToggle(assignment)} style={styles.checkButton}>
        <MaterialCommunityIcons
          name={assignment.is_completed ? "check-circle" : "checkbox-blank-circle-outline"}
          size={28}
          color={colors.emerald}
        />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, assignment.is_completed && styles.completedText]}>{assignment.title}</Text>
          <Text style={[styles.priority, { color: priorityColors[assignment.priority] }]}>
            {assignment.priority}
          </Text>
        </View>

        {assignment.description ? <Text style={styles.description}>{assignment.description}</Text> : null}

        <View style={styles.metaRow}>
          <MaterialCommunityIcons name="calendar-month-outline" size={16} color={colors.muted} />
          <Text style={styles.meta}>{assignment.due_date ? formatDate(assignment.due_date) : "No due date"}</Text>
        </View>
      </View>

      <Pressable onPress={() => onDelete(assignment.id)} style={styles.deleteButton}>
        <MaterialCommunityIcons name="trash-can-outline" size={22} color={colors.red} />
      </Pressable>
    </View>
  );
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface
  },
  completedCard: {
    opacity: 0.72
  },
  checkButton: {
    paddingTop: 2
  },
  content: {
    flex: 1,
    gap: 8
  },
  titleRow: {
    gap: 6
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800"
  },
  completedText: {
    textDecorationLine: "line-through"
  },
  priority: {
    alignSelf: "flex-start",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  description: {
    color: colors.muted,
    lineHeight: 20
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "600"
  },
  deleteButton: {
    paddingTop: 2
  }
});

