import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { Audio } from 'expo-av';
import Slider from '@react-native-community/slider';
import { Entypo, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme } from './ThemeContext';

const { width } = Dimensions.get('window');

export default function LecteurAudio2({ url, upload, close }) {

    const {colors} = useTheme()

  const [sound, setSound] = useState(null);
  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fonction pour mettre à jour l'état pendant la lecture
  const onPlaybackStatusUpdate = (newStatus) => {
    if (newStatus.isLoaded) {
      setStatus(newStatus);
    }
    if (newStatus.didJustFinish) {
      // Optionnel : remettre à zéro à la fin
      if (sound) sound.setPositionAsync(0);
    }
  };

  async function handlePlayPause() {
    if (sound) {
      // Si le son est déjà chargé, on bascule entre Play et Pause
      status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
    } else {
      // Sinon, on charge le streaming depuis Cloudinary
      loadStreamingAudio();
    }
  }

  async function loadStreamingAudio() {
    setIsLoading(true);
    try {
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: url }, // Ton lien Cloudinary
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );
      setSound(newSound);
    } catch (error) {
      console.error("Erreur de streaming Cloudinary", error);
    } finally {
      setIsLoading(false);
    }
  }

  // Changer la position quand on glisse le curseur
  const seekUpdate = async (value) => {
    if (sound && status?.isLoaded) {
      await sound.setPositionAsync(value);
    }
  };

  const formatTime = (millis) => {
    if (!millis) return "00:00";
    const minutes = Math.floor(millis / 60000);
    const seconds = ((millis % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    return sound ? () => sound.unloadAsync() : undefined;
  }, [sound]);

  return (
    <View style={styles.container}>
      <View style={[styles.card, {backgroundColor:colors.text1}]}>
        {/* <Text style={styles.title}>{nom || "Streaming en cours..."}</Text> */}
        
        {/* Progress Bar */}
        <Slider
          style={styles.slider}
          value={status?.positionMillis || 0}
          minimumValue={0}
          maximumValue={status?.durationMillis || 1} // Évite division par zéro
          minimumTrackTintColor={colors.bg1}
          maximumTrackTintColor={colors.bg2}
          thumbTintColor={colors.bg1}
          onSlidingComplete={seekUpdate}
        />

        {/* Timers */}
        <View style={styles.timerRow}>
          <Text style={[styles.timeText,{color:colors.bg1}]}>{formatTime(status?.positionMillis)}</Text>
          <Text style={[styles.timeText,{color:colors.bg1}]}>{formatTime(status?.durationMillis)}</Text>
        </View>

        <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.playBtn,{backgroundColor:colors.bg1}]} onPress={upload}>
                <Entypo 
                    name={url.length >0 ? "edit" : "upload"} 
                    size={28} 
                    color={colors.text1} 
                />
            </TouchableOpacity>
            {/* Bouton Play/Pause */}
            <TouchableOpacity style={url.length > 0 ? [styles.playBtn,{backgroundColor:colors.bg1}]:[styles.playBtn,{backgroundColor:colors.bg2}]} onPress={()=>{if(url.length > 0)  handlePlayPause()}}>
            {isLoading ? (
                <ActivityIndicator color={colors.text1} />
            ) : (
                <MaterialCommunityIcons 
                name={status?.isPlaying ? "pause" : "play"} 
                size={28} 
                color={colors.text1} 
                />
            )}
            </TouchableOpacity>
            <TouchableOpacity style={[styles.playBtn,{backgroundColor:colors.bg1}]} onPress={close}>
                <MaterialCommunityIcons 
                    name={ "delete"} 
                    size={28} 
                    color={colors.text1} 
                />
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', width: width-120, marginVertical: 5 },
  card: {
    width: width -120,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    alignItems: 'center'
  },
//   title: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  slider: { width: '100%', height: 5 },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%',paddingHorizontal:10,marginTop:3 },
  timeText: { fontSize: 11, color: 'rgba(63,67,89,1)' },
  buttonRow: { flexDirection: 'row', justifyContent:"space-evenly" , width: '100%' },
  playBtn: {
    backgroundColor: 'rgba(63,67,89,1)',
    width: 40, height: 40,
    borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
  }
});