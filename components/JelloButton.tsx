import { useRouter } from "expo-router";
import { useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function JelloButton() {
  const scale = useRef(new Animated.Value(1)).current;
  const router = useRouter();
  const jelloAnimation = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.25,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.75,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.15,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.05,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        jelloAnimation();
        console.log("Button pressed");
        router.push("/task");
      }}
    >
      <Animated.View style={[styles.Btn, { transform: [{ scale }] }]}>
        {/* Light top line */}
        <View style={styles.topLine} />

        <Text style={styles.text}>Get started</Text>

        {/* Light bottom line */}
        <View style={styles.bottomLine} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  Btn: {
    width: 290,
    height: 55,
    borderRadius: 45,
    // backgroundColor: "rgb(197, 110, 250)",
    backgroundColor: "#5aa3e8",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  topLine: {
    position: "absolute",
    top: 7,
    width: "70%",
    height: 2,
    backgroundColor: "rgba(250,250,250,0.15)",
    borderRadius: 50,
  },

  bottomLine: {
    position: "absolute",
    bottom: 7,
    width: "70%",
    height: 2,
    backgroundColor: "rgba(250,250,250,0.15)",
    borderRadius: 50,
  },
});
