import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AddVoice() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.textChrono}>00 : 00 : 00</Text>

      {/* Play / Pause Button */}
      <TouchableOpacity
        style={styles.Btn}
        onPress={() => setIsPlaying(!isPlaying)}
      >
        <Ionicons
          name={isPlaying ? "pause-circle" : "play-circle"}
          size={80}
          color="#FFFf"
        />
      </TouchableOpacity>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.BtnSave}
        onPress={() => {
          router.push("/testaudio");
        }}
      >
        <Text style={styles.textBtn}>Save Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },

  Btn: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgb(177, 77, 239)",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 12,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  BtnSave: {
    width: 290,
    height: 55,
    borderRadius: 45,
    // backgroundColor: "rgb(177, 77, 239)",
    backgroundColor: "#5aa3e8",

    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",

    shadowColor: "#eb4a8a",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
    marginTop: 20,
    marginVertical: 60,
  },

  textChrono: {
    alignSelf: "center",
    fontSize: 38,
    fontWeight: "bold",
    marginVertical: 50,
  },

  textBtn: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
