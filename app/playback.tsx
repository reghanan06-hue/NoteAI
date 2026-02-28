import { Audio } from "expo-av";
import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function playback() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const startRecording = async () => {
    const permission = await Audio.requestPermissionsAsync();
    if (!permission.granted) return;

    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    const { recording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY,
    );

    setRecording(recording);
  };

  const stopRecording = async () => {
    if (!recording) return;

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();

    setAudioUri(uri);
    setRecording(null);

    console.log("🎤 Audio path:", uri);
  };

  // 🔊 PLAY AUDIO
  const playAudio = async () => {
    if (!audioUri) return;

    const { sound } = await Audio.Sound.createAsync({ uri: audioUri });
    setSound(sound);
    await sound.playAsync();
  };

  // ⏹ STOP AUDIO
  const stopAudio = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
    }
  };

  return (
    <View style={styles.container}>
      <Button
        title={recording ? "Stop Recording" : "Start Recording"}
        onPress={recording ? stopRecording : startRecording}
      />

      {audioUri && (
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontWeight: "bold" }}>📁 Audio file:</Text>
          <Text selectable>{audioUri}</Text>

          <View style={{ marginTop: 10 }}>
            <Button title="▶️ Play Audio" onPress={playAudio} />
            <View style={{ height: 10 }} />
            <Button title="⏹ Stop Audio" onPress={stopAudio} />
          </View>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
