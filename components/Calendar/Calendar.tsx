import { useState } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface CalendarProps {
  /** Selected date */
  value?: Date;
  /** Callback when date changes */
  onChange?: (date: Date) => void;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Whether the calendar is disabled */
  disabled?: boolean;
  /** Custom style */
  style?: StyleProp<ViewStyle>;
}

/** Calendar component for date selection */
export const Calendar = ({
  value,
  onChange,
  minDate,
  maxDate,
  disabled = false,
  style,
}: CalendarProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const date = value || selectedDate;

  const handleSelectDate = (day: Date) => {
    if (disabled) return;
    if (minDate && day < minDate) return;
    if (maxDate && day > maxDate) return;

    if (!value) {
      setSelectedDate(day);
    }
    onChange?.(day);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty cells for days before the first of the month
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const goToPreviousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1),
    );
  };

  const goToNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1),
    );
  };

  const isSelected = (day: Date | null) => {
    if (!day) return false;
    return day.toDateString() === date.toDateString();
  };

  const isDisabled = (day: Date | null) => {
    if (!day) return true;
    if (minDate && day < minDate) return true;
    if (maxDate && day > maxDate) return true;
    return false;
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <Pressable onPress={goToPreviousMonth} disabled={disabled}>
          <Text style={[styles.navButton, disabled && styles.disabled]}>‹</Text>
        </Pressable>
        <Text style={styles.monthYear}>
          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </Text>
        <Pressable onPress={goToNextMonth} disabled={disabled}>
          <Text style={[styles.navButton, disabled && styles.disabled]}>›</Text>
        </Pressable>
      </View>

      <View style={styles.weekDays}>
        {weekDays.map((day) => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.days}>
        {days.map((day, index) => (
          <Pressable
            key={index}
            onPress={() => day && handleSelectDate(day)}
            disabled={disabled || !day || isDisabled(day)}
            style={[
              styles.day,
              isSelected(day) && styles.selectedDay,
              (disabled || isDisabled(day)) && styles.disabledDay,
            ]}
          >
            {day && (
              <Text
                style={[
                  styles.dayText,
                  isSelected(day) && styles.selectedDayText,
                  (disabled || isDisabled(day)) && styles.disabledDayText,
                ]}
              >
                {day.getDate()}
              </Text>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  navButton: {
    fontSize: 24,
    color: "#007AFF",
    paddingHorizontal: 12,
  },
  monthYear: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  weekDays: {
    flexDirection: "row",
    marginBottom: 8,
  },
  weekDay: {
    width: `${100 / 7}%`,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#8E8E93",
    paddingVertical: 8,
  },
  days: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  day: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
  },
  selectedDay: {
    backgroundColor: "#007AFF",
  },
  disabledDay: {
    opacity: 0.3,
  },
  dayText: {
    fontSize: 14,
    color: "#000000",
  },
  selectedDayText: {
    color: "white",
    fontWeight: "600",
  },
  disabledDayText: {
    color: "#C7C7CC",
  },
  disabled: {
    opacity: 0.5,
  },
});
