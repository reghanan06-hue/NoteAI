import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StatusBar, StyleSheet, Text, View } from "react-native";
import AddVoice from "../components/AddVoice";

export default function Task() {
  const router = useRouter();
  return (
    <LinearGradient
      colors={["#FFFFFF", "#f1b6f7"]}
      start={[0, 0]}
      end={[1, 1]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      {/* Top decorative circle */}
      <View style={styles.topLeftCircle} />
      {/* Text */}
      <Text style={styles.curvedTextBottom}>Turn your voice into tasks</Text>

      {/* Add voice component */}
      {/* Logo with subtle halo */}
      <View style={styles.logoWrapper}>
        <Image
          source={require("../assets/images/Tlogo.png")}
          style={styles.imagelogo}
        />
      </View>

      <AddVoice />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logoWrapper: {
    shadowColor: "#fa07b5",
    shadowOffset: { width: 3, height: 18 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 12,
    borderRadius: 150,
    marginBottom: -30, // Ajout pour espacer du texte
  },

  imagelogo: {
    width: 230,
    height: 220,
    resizeMode: "contain",
  },

  curvedTextBottom: {
    color: "#021f23",
    fontSize: 20,
    letterSpacing: 3,
    textAlign: "center",
    textShadowColor: "#f895da",
    textShadowOffset: { width: 2, height: 0 },
    textShadowRadius: 1,
    marginVertical: 100, // Remplace marginTop + marginBottom
  },

  /* Decorative circles */
  topLeftCircle: {
    position: "absolute",
    top: -30,
    right: -19,
    // left: -19,
    width: 540,
    height: 240,
    borderRadius: 120, // Cercle plus harmonieux
    backgroundColor: "rgba(186, 27, 255, 0.4)",
    zIndex: 0,
  },
});
