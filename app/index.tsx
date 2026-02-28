import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StatusBar, StyleSheet, Text, View } from "react-native";
import JelloButton from "../components/JelloButton";

export default function App() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#fff", "#E9B3FB"]}
      //9CD5FF
      start={[0, 0]}
      end={[1, 1]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      {/* Top decorative circle */}
      <View style={styles.topLeftCircle} />

      {/* Bottom decorative circle */}
      <View style={styles.bottomLeftCircle} />

      {/* Center Content */}
      <View style={styles.centerContent}>
        <Text style={styles.curvedTextTop}>VoiceNote AI</Text>

        {/* Logo with subtle halo */}
        <View style={styles.logoWrapper}>
          <Image
            source={require("../assets/images/L1.png")}
            style={styles.imagelogo}
          />
        </View>

        <Text style={styles.curvedTextBottom}>Smart Voice Notes with AI</Text>

        {/* Button */}
        <View style={{ marginTop: 100 }}>
          <JelloButton />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  centerContent: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
    paddingHorizontal: 26,
  },

  logoWrapper: {
    shadowColor: "#ec1fdb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 12,
    borderRadius: 150,
  },

  imagelogo: {
    width: 250,
    height: 240,
    marginTop: 15,
    resizeMode: "contain",
  },

  curvedTextTop: {
    color: "#6a85f0",
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 5,
    marginBottom: 25,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.15)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },

  curvedTextBottom: {
    color: "#6a85f0", // slightly darker pink for contrast
    fontSize: 18,
    letterSpacing: 3,
    marginTop: 35,
    textAlign: "center",
    textShadowColor: "#7616ec",
    textShadowOffset: { width: 2, height: 0 },
    textShadowRadius: 1,
  },

  /* Decorative circles */
  topLeftCircle: {
    position: "absolute",
    top: -120,
    right: -8,
    width: 540,
    height: 255,
    borderRadius: 170,
    backgroundColor: "#D78FEE",
    zIndex: 1,
  },

  bottomLeftCircle: {
    position: "absolute",
    bottom: -120,
    left: -8,
    width: 540,
    height: 220,
    borderRadius: 170,
    // backgroundColor: "rgba(140, 4, 209, 0.4)",
    // backgroundColor: "rgba(199, 101, 248, 0.4)",
    backgroundColor: "#D78FEE",

    // backgroundColor: "#e964f5",
    // backgroundColor: "#fb6eb5",
    zIndex: 1,
  },
});
