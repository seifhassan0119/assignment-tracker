import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";

const priorities = ["low", "medium", "high"];

export default function PrioritySelector({ value, onChange }) {
  return (
    <View>
      <Text style={styles.label}>Priority</Text>
      <View style={styles.group}>
        {priorities.map((priority) => {
          const active = priority === value;

          return (
            <Pressable
              key={priority}
              onPress={() => onChange(priority)}
              style={[styles.option, active && styles.active]}
            >
              <Text style={[styles.optionText, active && styles.activeText]}>{priority}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontSize: 13,
    fontWeight: "700",
    color: colors.muted
  },
  group: {
    flexDirection: "row",
    gap: 8
  },
  option: {
    flex: 1,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    backgroundColor: colors.surface
  },
  active: {
    borderColor: colors.emerald,
    backgroundColor: "#ecfdf3"
  },
  optionText: {
    color: colors.muted,
    fontWeight: "700",
    textTransform: "capitalize"
  },
  activeText: {
    color: colors.emeraldDark
  }
});

