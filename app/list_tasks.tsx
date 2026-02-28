import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function list_tasks() {
  return (
    <View style={styles.container}>
      <Text> list of task</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
});
