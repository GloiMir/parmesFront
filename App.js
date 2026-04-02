import { store } from './tools/Redux';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import Navigation from './tools/Navigation';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from './tools/ThemeContext';

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, StatusBar } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

import { getNew, saveNew } from './tools/Storage';

// export default function App() {

//   return (
//     <Provider store={store}>
//       {/* 2. SafeAreaProvider doit entourer toute l'application */}
//       <SafeAreaProvider>
//         <NavigationContainer>
//           {/* 3. SafeAreaView gère l'espace en haut (StatusBar) et en bas (gestes Android/iOS) */}
//           <SafeAreaView 
//             style={{ flex: 1, backgroundColor: "rgba(63,67,89,1)" }}
//             edges={['top','bottom']} 
//           >
//             <ThemeProvider>
//               <MyStatusBar />
//               <Navigation />
//             </ThemeProvider>
//           </SafeAreaView>
//         </NavigationContainer>
//       </SafeAreaProvider>
//     </Provider>
//   );
// }


const slides = [
  {
    key: '1',
    title: 'Bienvenue sur ParméS',
    text: "Ici vous trouvez les textes et eventuellement les sons de cantiques composés ou interpretés par la chorale Lumière de l'aumônerie universitaire protestante de l'ULPGL Goma.",
    backgroundColor: 'rgba(63,67,89,1)',
  },
  {
    key: '2',
    title: "C'est très simple",
    text: "Sur la page princpale, vous avez la liste de cantique et en cliquant sur l'un d'eux, vous pouvez en voir le texte et eventuellement en écouter le son.\n Connecté sur internet liste s'actualise automatiquement mais vous pour l'actualiser mannuelelment en la tirant vers le bas ",
    backgroundColor: 'rgba(63,67,89,1)',
  },
  {
    key: '3',
    title: 'Et la partie admin',
    text: "Accessible via l'icône d'utilisateur en haut a droite et protegé par le code admin, c'est de là que les entreneurs ajoutent, suppriment et modifient les cantiques, c'est de là toujours qu'ils affectent des sons aux cantiques ",
    backgroundColor: 'rgba(63,67,89,1)',
  },
  {
    key: '4',
    title: 'C\'est parti !',
    text: 'Que le contenu de ParméS vous communique la gloire de Dieu.',
    backgroundColor: 'rgba(63,67,89,1)',
  }
];

export default function App() {
  const [showRealApp, setShowRealApp] = useState(false);

  //Pour le stockage asynchrone 
  const myFunction = async ()=>{
    if(await getNew() != null) setShowRealApp(true) 
  }
  useEffect(()=>{
    myFunction()
  },[])

  const renderSlide = ({ item }) => {
    return (
      <View style={styles.slide}>
        <StatusBar
          animated={true}
          backgroundColor='rgba(63,67,89,1)'
          barStyle="light-content"
        />
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    );
  };

  if (showRealApp) {
    return (
    <Provider store={store}>
      {/* 2. SafeAreaProvider doit entourer toute l'application */}
      <SafeAreaProvider>
        <NavigationContainer>
          {/* 3. SafeAreaView gère l'espace en haut (StatusBar) et en bas (gestes Android/iOS) */}
          <SafeAreaView 
            style={{ flex: 1, backgroundColor: "rgba(63,67,89,1)" }}
            edges={['top','bottom']} 
          >
            <ThemeProvider>
              <StatusBar
                animated={true}
                backgroundColor='rgba(63,67,89,1)'
                barStyle="light-content"
              />
              <Navigation />
            </ThemeProvider>
          </SafeAreaView>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
  } else {
    return (
      <AppIntroSlider
        renderItem={renderSlide}
        data={slides}
        onDone={() => {setShowRealApp(true); saveNew('Parmes')}}
        doneLabel="Terminer"
        nextLabel="Suivant"
      />
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    backgroundColor:'rgba(63,67,89,1)'
  },
  title: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
  },
});