import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handlePress = (value: string) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch (error) {
      setInput("Error");
    }
  };

  const buttons = [
    ["C", "DEL", "/", "*"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", "."],
  ];

  return (
    <View style={styles.container}>
      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || "0"}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  btn === "=" && styles.equalButton,
                  btn === "C" && styles.clearButton,
                ]}
                onPress={() => {
                  if (btn === "C") handleClear();
                  else if (btn === "DEL") handleDelete();
                  else if (btn === "=") handleCalculate();
                  else handlePress(btn);
                }}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "flex-end",
    padding: 20,
  },
  display: {
    marginBottom: 20,
    alignItems: "flex-end",
  },
  displayText: {
    fontSize: 48,
    color: "#fff",
    fontWeight: "bold",
  },
  buttonsContainer: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    backgroundColor: "#1e293b",
    margin: 5,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "600",
  },
  equalButton: {
    backgroundColor: "#22c55e",
  },
  clearButton: {
    backgroundColor: "#ef4444",
  },
});
