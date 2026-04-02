// import React, { useState, useEffect } from 'react';
// import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { Audio } from 'expo-av';

// export default function LecteurAudio({ url, title }) {
//   const [sound, setSound] = useState(null);
//   const [status, setStatus] = useState(null); // Pour suivre la position, durée, etc.
//   const [loading, setLoading] = useState(false);

//   async function loadAndPlay() {
//     // 1. Si le son existe déjà, on alterne Lecture/Pause
//     if (sound) {
//       status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
//       return;
//     }

//     // 2. Sinon, on charge le son depuis Cloudinary
//     try {
//       setLoading(true);
//       const { sound: newSound } = await Audio.Sound.createAsync(
//         { uri: url },
//         { shouldPlay: true },
//         onPlaybackStatusUpdate // Fonction de suivi
//       );
//       setSound(newSound);
//       setLoading(false);
//     } catch (e) {
//       console.error("Erreur de chargement Cloudinary", e);
//       setLoading(false);
//     }
//   }

//   // Fonction pour mettre à jour l'interface (temps, chargement)
//   const onPlaybackStatusUpdate = (status) => {
//     setStatus(status);
//   };

//   // Nettoyage de la mémoire à la fermeture
//   useEffect(() => {
//     return sound ? () => { sound.unloadAsync(); } : undefined;
//   }, [sound]);

//   return (
//     <View style={{ padding: 20, backgroundColor: '#f4f4f4', borderRadius: 10 }}>
//       <Text style={{ fontWeight: 'bold' }}>{title}</Text>
      
//       <TouchableOpacity onPress={loadAndPlay} disabled={loading}>
//         {loading ? (
//           <ActivityIndicator color="#000" />
//         ) : (
//           <Text style={{ fontSize: 40 }}>
//             {status?.isPlaying ? '⏸️' : '▶️'}
//           </Text>
//         )}
//       </TouchableOpacity>

//       {status?.isLoaded && (
//         <Text>
//           {Math.floor(status.positionMillis / 1000)}s / {Math.floor(status.durationMillis / 1000)}s
//         </Text>
//       )}
//     </View>
//   );
// }




import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Dimensions, Alert } from 'react-native';
import { Audio } from 'expo-av';
import Slider from '@react-native-community/slider';
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons'; // Inclus dans Expo
import { useSelector } from 'react-redux';

import { File, Directory, Paths} from 'expo-file-system'
import * as Sharing from 'expo-sharing'

import { useTheme } from './ThemeContext'; 

const { width } = Dimensions.get('window');


export default function LecteurAudio({ url, title }) {

    const {colors} = useTheme()

    const internet = useSelector(state=>state.internet)
  const [sound, setSound] = useState(null);
  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
//   const [isDownloaded, setIsDownloaded] = useState(false);
  const [isLocal, setIsLocal] = useState(false);

  // Formater les millisecondes en mm:ss
  const formatTime = (millis) => {
    if (!millis) return "00:00";
    const minutes = Math.floor(millis / 60000);
    const seconds = ((millis % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

//   async function handlePlayPause() {
//     if (sound) {
//       status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
//     } else {
//       loadAudio();
//     }
//   }

//   async function loadAudio() {
//     setIsLoading(true);
//     const { sound: newSound } = await Audio.Sound.createAsync(
//       { uri: url },
//       { shouldPlay: true },
//       (s) => setStatus(s)
//     );
//     setSound(newSound);
//     setIsLoading(false);
//   }

  // Déplacement manuel dans la barre de progression
  const onSliderValueChange = async (value) => {
    if (sound && status.isLoaded) {
      await sound.setPositionAsync(value);
    }
  };

  useEffect(() => {
    setIsLocal(localFile.exists)
    return sound ? () => sound.unloadAsync() : undefined;
  }, [sound]);


//   // 1. Définir le chemin du fichier (Permanent)
//   const folder = new Directory(Path.documentDirectory.join('Parmes/'));
//   const localFile = new File(folder.path.join(`${title}.mp3`));

//   const checkIfDownloaded = () => {
//     setIsDownloaded(localFile.exists);
//   };


  // Définition du chemin : document est plus permanent que cache
  const folder = new Directory(Paths.document, 'Parmes');
  const localFile = new File(folder, `${title}.mp3`);


//   const handlePlayPause = async () => {
//     // console.log("Gloire MIRINDI".replaceAll(" ","_"))

//     try {
//       if (sound) {
//         status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
//         return;
//       }

//       setIsLoading(true);

//       // 1. Si le fichier n'est pas là, on le télécharge
//       if (!localFile.exists) {
//         if (!folder.exists) folder.create();
//         if(url.length>0){
//             if(internet.status){
//                 await File.downloadFileAsync(url, localFile);
//                 setIsLocal(true);
//             } else Alert.alert("Verifiez votre connexion internet")
//         } else Alert.alert("Le contenu audio de ce cantique n'est encore enregistré sur le cloud")
//       }

//       // 2. Lecture depuis le fichier local
//       const { sound: newSound } = await Audio.Sound.createAsync(
//         { uri: localFile.uri },
//         { shouldPlay: true },
//         (s) => setStatus(s)
//       );
      
//       setSound(newSound);
//     } catch (error) {
//       console.error("Erreur de lecture/téléchargement:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

const handlePlayPause = async () => {
  try {
    if (sound) {
      status.isPlaying ? await sound.pauseAsync() : await sound.playAsync();
      return;
    }

    setIsLoading(true);

    // 1. Si le fichier n'est pas là localement
    if (!localFile.exists) {
      if (!folder.exists) folder.create();

      if (url && url.length > 0) { // Vérifie que l'URL existe
        if (internet.status) {
          await File.downloadFileAsync(url, localFile);
          setIsLocal(true);
        } else {
          Alert.alert("Connexion requise", "Vérifiez votre connexion internet pour télécharger ce titre.");
          setIsLoading(false); // Stop le loader
          return; // <--- TRÈS IMPORTANT : On s'arrête ici
        }
      } else {
        Alert.alert("Indisponible", "Le contenu audio de ce cantique n'est pas encore enregistré sur le cloud.");
        setIsLoading(false);
        return; // <--- TRÈS IMPORTANT : On s'arrête ici aussi
      }
    }

    // 2. Lecture depuis le fichier local (seulement si on est arrivé jusqu'ici)
    // On vérifie quand même si le fichier existe vraiment avant de lancer Audio
    if (localFile.exists) {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: localFile.uri },
          { shouldPlay: true },
          (s) => setStatus(s)
        );
        setSound(newSound);
    }

  } catch (error) {
    console.error("Erreur de lecture/téléchargement:", error);
  } finally {
    setIsLoading(false);
  }
};


const exportToPhone = async () => {
  if (localFile.exists) {
    // Cela ouvrira une fenêtre permettant à l'utilisateur 
    // d'enregistrer le fichier dans ses documents publics
    await Sharing.shareAsync(localFile.uri);
  } else {
    Alert.alert("Erreur", "Téléchargez d'abord la musique");
  }
};

  return (
    <View style={styles.container}>
      <View style={[styles.card,{backgroundColor:colors.text1}]}>
        {/* <Text style={styles.title} numberOfLines={1}>{title || "Musique en streaming"}</Text> */}
        
        {/* Barre de progression */}
        <Slider
          style={styles.slider}
          value={status?.positionMillis || 0}
          minimumValue={0}
          maximumValue={status?.durationMillis || 1}
          minimumTrackTintColor={colors.bg1} // Style Spotify
          maximumTrackTintColor={colors.bg2}
          thumbTintColor={colors.bg1}
          onSlidingComplete={onSliderValueChange}
        />

        {/* Temps */}
        <View style={styles.timeContainer}>
          <Text style={[styles.timeText,{color:colors.bg1}]}>{formatTime(status?.positionMillis)}</Text>
          <Text style={[styles.timeText,{color:colors.bg1}]}>{formatTime(status?.durationMillis)}</Text>
        </View>

        {/* Contrôles */}
            <View style={styles.boutonContainer}>
                <TouchableOpacity style={[styles.playButton,{backgroundColor:colors.bg1}]} onPress={handlePlayPause}>
                    {isLoading ? 
                        (
                            <ActivityIndicator color={colors.text1} />
                        ) : 
                        (
                            <MaterialCommunityIcons 
                                name={!isLocal ? "download": status?.isPlaying ? "pause" : "play"} 
                                size={32} 
                                color={colors.text1}
                            />
                        )
                    }
                </TouchableOpacity>
                <TouchableOpacity style={isLocal ? [styles.playButton,{backgroundColor:colors.bg1}] : [styles.playButton,{backgroundColor:colors.bg2}]} onPress={()=>{if(isLocal) exportToPhone() }}>
                    <MaterialCommunityIcons 
                        name="share" 
                        size={32} 
                        color={colors.text1} 
                    />
                </TouchableOpacity>
            </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 5,
  },
  card: {
    width: width -20, // 90% de la largeur de l'écran
    backgroundColor: '#fff',
    borderRadius: 20,
    // padding: 10,
    // Ombre pour iOS et Android
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    // marginBottom: 10,
    color: 'rgba(63,67,89,1)',
  },
  slider: {
    width: width -40,
    height: 10,
    marginTop:10
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width -60,
    marginBottom: 10
  },
  timeText: {
    color: 'rgba(63,67,89,1)',
    fontSize: 12,
  },
  boutonContainer:{
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: width -60,
    marginBottom: 10
  },
  playButton: {
    backgroundColor: 'rgba(63,67,89,1)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
  },
});