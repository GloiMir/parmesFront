//Pour à propos de l'application
import { View, Text,Dimensions, StatusBar, ScrollView } from 'react-native'
import {useHeaderHeight} from '@react-navigation/elements'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import React from 'react'

import { useTheme } from '../tools/ThemeContext'


const About = () => {

  const {colors} = useTheme()

  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const windowHeight = Dimensions.get('window').height;

  // La zone utile réelle est :
  const contentHeight = windowHeight - headerHeight - insets.bottom;

  return (
    <View style={{flex:1,width:Dimensions.get('window').width,height:contentHeight,alignItems:'center',backgroundColor:'rgba(63,67,89,0.5)',justifyContent:'space-evenly'}}>
        <ScrollView>
          <View style={{width:Dimensions.get('window').width-10,backgroundColor:colors.bg1,justifyContent:'space-around',borderRadius:10,paddingLeft:5, marginTop:5}}>
            <Text style={{fontSize:18,fontWeight:'bold',textAlign:'center',color:colors.text1}}>APPLICATION</Text>
            <View style={{flexDirection:'row'}}>
              <Text style={{fontSize:18,color:colors.text1}}>Nom :</Text><Text style={{fontSize:18,fontWeight:'bold',fontStyle:'italic',color:colors.text1}}>  ParméS (Parfum mélodie pour le Seigneur) </Text>
            </View>
            <View style={{flexDirection:'row'}}>
              <Text style={{fontSize:18,color:colors.text1}}>Version :</Text><Text style={{fontSize:18,fontWeight:'bold',fontStyle:'italic',color:colors.text1}}>  2.0.0</Text>
            </View>
            <View style={{flexDirection:'row'}}>
              <Text style={{fontSize:18,color:colors.text1}}>Propriétaire :</Text><Text style={{fontSize:18,fontWeight:'bold',fontStyle:'italic',maxWidth:'70%',textAlign:'center',color:colors.text1}}>  Chorale Lumière  de l'aumonerie universitaire de l'ULPGL Goma</Text>
            </View>
            <View style={{flexDirection:'row'}}>
              <Text style={{fontSize:18,color:colors.text1}}>Contenu :</Text><Text style={{fontSize:18,fontWeight:'bold',fontStyle:'italic',maxWidth:'70%',textAlign:'center',color:colors.text1}}>  Textes des cantiques composés ou interpretés par la chorale Lumière de l'ULPGL Goma</Text>
            </View>
          </View>
          <View style={{width:Dimensions.get('window').width-10,backgroundColor:colors.bg1,justifyContent:'space-around',borderRadius:10,paddingLeft:5, marginTop:5}}>
            <Text style={{fontSize:18,fontWeight:'bold',textAlign:'center',color:colors.text1}}>FONCTIONNEMENT</Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>La page principale est constituée de deux onglets; l'un dedié aux compositions et d'autre dedié aux interpretations de la chorale </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>Pour actualiser la liste de cantiques, vous pouvez tirer la liste vers le bas </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>Pour voir le texte d'un cantique et eventuellement en télécharger le son, vous pouvez cliquer dessus à partir de la page principale </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>Au délà de l'accès principal, les entraîneurs peuvent se connecter à l'espace admin </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>C'est dans l'espace admin que sont effectuées les operations comme l'ajout, la Modification, la suppression des cantiques. C'est là que s'effectue aussi l'affectation des sons aux cantiques </Text>
          </View>
          <View style={{width:Dimensions.get('window').width-10,backgroundColor:colors.bg1,justifyContent:'space-around',borderRadius:10,paddingLeft:5, marginTop:5}}>
            <Text style={{fontSize:18,fontWeight:'bold',textAlign:'center',color:colors.text1}}>HONNEUR</Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>ParméS ne collecte aucune donnée utilisateur </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>Les entraîneurs sont garants du droit d'auteur des cantiques de ParméS </Text>
              <Text style={{fontSize:18,color:colors.text1,textAlign:'center',marginBottom:5}}>Pour assurer l'integrité des données, ParméS stock les téléchargements dans un dossier sécuisé accessible seulement via ParméS pour lecture ou partage integral  </Text>
          </View>
        </ScrollView>
    </View>
  )
}

export default About