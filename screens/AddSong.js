// Insertion des nouveaux cantiques
import { View, Text,TextInput,ScrollView,Dimensions,TouchableOpacity,FlatList, StatusBar, Alert,StyleSheet } from 'react-native'
// import InputScrollView from 'react-native-input-scroll-view'
import React,{useState} from 'react'
import { Overlay,Button } from 'react-native-elements'
import { MaterialIcons,Entypo,Ionicons } from '@expo/vector-icons'
import { Picker } from '@react-native-picker/picker'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useDispatch,useSelector } from 'react-redux'
// import { loadSongsAdmin,loadSongs,loadInters,loadIntersAdmin } from '../redux/actions'
import { addComp,addInter } from '../tools/Redux'

import axios from 'axios'
import { baseUrl } from '../tools/Api'

import * as DocumentPicker from 'expo-document-picker'
import LecteurAudio2 from '../tools/LecteurAudio2'

import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements'

import { useTheme } from '../tools/ThemeContext'

import { Dropdown } from 'react-native-element-dropdown'

const AddSong = (props) => {

  const {colors} = useTheme()

  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const windowHeight = Dimensions.get('window').height;

  // La zone utile réelle est :
  const contentHeight = windowHeight - headerHeight - insets.bottom;

  const dispatch = useDispatch()
  const internet = useSelector(state=>state.internet)
  const [showChoix,setShowChoix] = useState(true)
  const [type,setType] = useState('')
  const [auteur,setAuteur] = useState('')
  const [titre,setTitre] = useState('')
  const [corps,setCorps] = useState([{type:"type",content:""}])
  const [url,setUrl] = useState('')
  const [showAlerte,setShowAlerte] = useState(false)
  
  const ajouter = ()=> {
    setCorps([...corps,{type:"type",content:""}])
  }

    const envoyer = () =>{
        if(internet.status){
            setTextLoader("Nouveau cantique...")
            setShowLoader(true)
            axios.post(`${baseUrl}/song?type=${type}`,{auteur,titre,corps,url})
            .then((res)=>{
              if(res.data.type === 'composition'){
                setShowLoader(false)
                dispatch(addComp({...res.data.song}))
                props.navigation.replace('Home2',{screen:'Comp2'})
              }
              if(res.data.type === 'interpretation'){
                setShowLoader(false)
                dispatch(addInter({...res.data.song}))
                props.navigation.replace('Home2',{screen:'Inter2'})
              }
            })
        } else Alert.alert('Verifiez votre connexion internet')
    }
  

  // Pour le loader
  const [showLoader,setShowLoader] = useState(false)
  const [textLoader,setTextLoader] = useState('')


  // Chargement de son sur cloudinary
      const uploadSong = async()=>{
        const cloudName = "dwwuafqkd"; // à remplacer
        const uploadPreset = "Parmes"; // à créer dans Cloudinary
        const formData = new FormData();
    
        try {
          const res = await DocumentPicker.getDocumentAsync({type:"audio/*"})
          
          if(!res.canceled){
            const file = res.assets[0]
            const fileSizeInMb = file.size / (1024 * 1024); // Conversion Octets -> Mo
  
            // Vérification de la taille (20 Mo)
            if (fileSizeInMb > 50) {
              Alert.alert(
                "Fichier trop lourd", 
                `Ce fichier fait ${fileSizeInMb.toFixed(2)} Mo. Veuillez choisir un fichier audio de moins de 50 Mo.`
              );
            } else {
  
              formData.append("file", {
                uri:file.uri,
                type: "audio/mp3",
                name: titre.trim().length > 0 ? `${titre.trim()}.mp3`:'mySong.mp3'
              });
              formData.append("upload_preset", uploadPreset);
      
              if(internet.status){
                setTextLoader("Envoi au cloud...")
                setShowLoader(true)
                fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {method: "POST",body: formData})
                .then(async (res)=>{
                  // console.log(res.body);
                  // const url = `https://res.cloudinary.com/dko2ggyav/video/upload/l_strajhejdeuxrui9u2la,c_fill,w_800,h_800/fl_layer_apply/l_text:Roboto_50:©%20SecuSmart,co_white,g_south_east,x_50,y_100/${data.public_id}.mp4`
                  let mySong= await res.json();
                  setUrl(mySong.secure_url)
                  setShowLoader(false)
                })
                .catch(err=>{
                  setShowLoader(false)
                  Alert.alert("Erreur d'envoi au cloud ")
                })
              } else {
                Alert.alert("Verifiez votre connexion internet")
              }
            }
          }
  
        } catch (error) {
          Alert.alert("Erreur d'envoi au cloud")
        }
      }
  
  // return (
  //     <KeyboardAwareScrollView>
  //   <View style={{flex:1,height:Dimensions.get('window').height-StatusBar.currentHeight-50,width:Dimensions.get('window').width,alignItems:'center',backgroundColor:'rgba(63,67,89,0.5)'}} >
  //     <View style={{height:(Dimensions.get('window').height-125)*(1.5/10),width:'100%',alignItems:'center',justifyContent:'space-around'}}>
  //       <TextInput placeholderTextColor={'rgba(63,67,89,0.5'} style={{width:Dimensions.get('window').width-10,height:'40%',backgroundColor:'white',fontSize:18,fontWeight:'bold',paddingLeft:5,color:'rgba(63,67,89,1)'}} maxLength={20} value={auteur} onChangeText={setAuteur} placeholder='Auteur du cantique' />
  //       <TextInput placeholderTextColor={'rgba(63,67,89,0.5'} style={{width:Dimensions.get('window').width-10,height:'40%',backgroundColor:'white',fontSize:18,fontWeight:'bold',paddingLeft:5,color:'rgba(63,67,89,1)'}} maxLength={40} value={titre} onChangeText={setTitre} placeholder='Titre du cantique' />
  //     </View>
  //     <ScrollView>
  //         {
  //           corps.map((item,index)=>(
  //             <View key={index} style={{width:'100%',justifyContent:'flex-start',alignItems:'center',marginBottom:5}}>
  //               <Picker
  //                   style={{ width: Dimensions.get('window').width-10, height: (Dimensions.get('window').height-125)/10, fontSize:18, fontWeight:'bold',backgroundColor:'white',color:'rgba(63,67,89,1)'}}
  //                   selectedValue={item.type}
  //                   onValueChange={(itemValue, itemIndex) =>{
  //                     setCorps([...corps, corps[index].type=itemValue]);setCorps(corps.filter(e=>e.type!=undefined))
  //                   }                  
  //                   }>
  //                   <Picker.Item label="Type de cette partie" value="type" />
  //                   <Picker.Item label="Couplet" value="couplet" />
  //                   <Picker.Item label="Refrain" value="refrain" />
  //                   <Picker.Item label="Bridge" value="bridge" />
  //               </Picker>
  //               <TextInput placeholderTextColor={'rgba(63,67,89,0.5'} textAlignVertical='top' value={item.content} onChangeText={(e)=>{setCorps([...corps, corps[index].content=e]);setCorps(corps.filter(e=>e.type!=undefined))}} placeholder='Contenu de cette partie' style={{width:Dimensions.get('window').width-10,minHeight:(Dimensions.get('window').height-125)*4/40,height:(Dimensions.get('window').height-100)*6/10,backgroundColor:'white',fontSize:18,fontWeight:'bold',flexDirection:'column',justifyContent:'flex-start',alignItems:'flex-start',paddingLeft:5,color:'rgba(63,67,89,1)'}} multiline={true} />
  //             </View>
  //           ))
  //         }
  //       </ScrollView>
  //     {/* </View> */}
  //     <View style={{width:Dimensions.get('window').width, flexDirection:'row',justifyContent:'space-evenly',alignItems:'center'}}>
  //       <TouchableOpacity style={{width:50,height:50,backgroundColor:'rgba(63,67,89,1)',borderRadius:35,justifyContent:'center',alignItems:'center'}} onPress={ajouter}>   
  //         <Entypo name="plus" size={24} color="white" />
  //       </TouchableOpacity>
  //       <LecteurAudio2 url={url} upload={uploadSong} close={()=>setUrl("")} />
  //       <TouchableOpacity style={{width:50,height:50,backgroundColor:'rgba(63,67,89,1)',borderRadius:35,justifyContent:'center',alignItems:'center'}} onPress={envoyer}>
  //         <Entypo name="save" size={24} color="white" />
  //       </TouchableOpacity>
  //     </View>
  //     {/* <TouchableOpacity style={{width:60,height:60,backgroundColor:'rgba(63,67,89,1)',borderRadius:35,justifyContent:'center',alignItems:'center',position:'absolute',bottom:70,right:5}} onPress={ajouter}>   
  //       <Entypo name="plus" size={24} color="white" />
  //     </TouchableOpacity>
  //     <TouchableOpacity style={{width:60,height:60,backgroundColor:'rgba(63,67,89,1)',borderRadius:35,justifyContent:'center',alignItems:'center',position:'absolute',bottom:5,right:5}} onPress={envoyer}>
  //       <Entypo name="save" size={24} color="white" />
  //     </TouchableOpacity> */}
  //     <Overlay overlayStyle={{width:'80%',backgroundColor:'#3C4C59',padding:0,borderRadius:15,alignItems:'center'}} isVisible={showAlerte} onBackdropPress={()=>setShowAlerte(false)}>
  //         <MaterialIcons name="wifi-off" size={80} color="orange" />
  //         <Text style={{fontSize:20,fontWeight:'bold',textAlign:'center',marginTop:10,marginBottom:10,color:'white'}}>Verifiez votre connexion internet</Text>
  //     </Overlay>
  //     <Overlay isVisible={showChoix} overlayStyle={{height:'30%',width:'80%',backgroundColor:'#3C4C59',padding:0,borderRadius:15,justifyContent:'space-evenly',alignItems:'center'}}>
  //       <Text style={{fontSize:18,color:'white',fontWeight:'bold',textAlign:'center',marginTop:10,marginBottom:10}}>Que voulez-vous ajouter ?</Text>
  //       <TouchableOpacity style={{backgroundColor:'rgba(63,67,89,1)',width:200,height:50,justifyContent:'center',alignItems:'center',borderRadius:30}} onPress={()=>{setType('composition');setShowChoix(false)}}>
  //         <Text style={{fontSize:16,color:'white',fontWeight:'bold',textAlign:'center'}}>Une composition</Text>
  //       </TouchableOpacity>
  //       <TouchableOpacity style={{backgroundColor:'rgba(63,67,89,1)',width:200,height:50,justifyContent:'center',alignItems:'center',borderRadius:30}} onPress={()=>{setType('interpretation');setShowChoix(false)}}>
  //         <Text style={{fontSize:16,color:'white',fontWeight:'bold',textAlign:'center'}}>Une Interpretation</Text>
  //       </TouchableOpacity>
  //     </Overlay>

  //     {/* Overlay de loader */}
  //     <Overlay overlayStyle={{width:'80%',height:'20%',borderRadius:20,justifyContent:'space-evenly',alignItems:'center'}} isVisible={showLoader} >
  //       <Text style={{fontSize:15,fontWeight:'bold',color:'rgba(63,67,89,1)'}}>{textLoader}</Text>
  //       <Button buttonStyle={{backgroundColor:'rgba(63,67,89,1)',width:40,height:40,justifyContent:'center',alignItems:'center'}} loading ></Button>
  //     </Overlay>
  //   </View>
  //   </KeyboardAwareScrollView>
  // )

  return(
      <View style={{ flex: 1,}}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ 
            flexGrow: 1, 
            // paddingBottom: insets.bottom + 20 // S'adapte au bas de l'écran
          }}
          enableOnAndroid={true}
          extraScrollHeight={50} // Donne de l'air quand le clavier monte
        >
          {/* Container principal sans hauteur fixe */}
          <View style={{ flex: 1, alignItems: 'center', backgroundColor: 'rgba(63,67,89,0.5)' }}>
            
            {/* Section Entête (Auteur/Titre) */}
            <View style={{ width: '100%', paddingVertical: 15, alignItems: 'center' }}>
              <TextInput placeholderTextColor={colors.bg2} 
                style={[styles.inputSmall,{color:colors.bg1,backgroundColor:colors.text1}]} 
                value={auteur} 
                onChangeText={setAuteur} 
                placeholder='Auteur' 
              />
              <TextInput placeholderTextColor={colors.bg2} 
                style={[styles.inputSmall, { marginTop: 10, color:colors.bg1,backgroundColor:colors.text1 }]} 
                value={titre} 
                onChangeText={setTitre} 
                placeholder='Titre' 
              />
            </View>
  
            {/* Section Corps (Pas de ScrollView ici !) */}
            <View style={{ width: '100%' }}>
              {corps.map((item, index) => (
                <View key={index} style={styles.cardContainer}>
                  {/* <Picker
                    style={[styles.picker, {backgroundColor:colors.text1}]}
                    selectedValue={item.type}
                    onValueChange={(itemValue) => {
                        const updatedCorps = corps.map((item, i) => 
                            i === index ? { ...item, type: itemValue } : item
                        );
                        setCorps(updatedCorps);
                    }}
                  >
                    <Picker.Item label="Type de cette partie" value="type" />
                    <Picker.Item label="Couplet" value="couplet" />
                    <Picker.Item label="Refrain" value="refrain" />
                    <Picker.Item label="Bridge" value="bridge" />
                  </Picker> */}
                  <View style={{width:'95%',flexDirection:'row',justifyContent:'space-between',alignItems:'center'}} > 

                    <Dropdown
                      style={[PickerStyle.dropdown,{backgroundColor:colors.text1}]}
                      placeholderStyle={[PickerStyle.placeholderStyle,{color:colors.bg2}]}
                      selectedTextStyle={[PickerStyle.selectedTextStyle,{color:colors.bg1}]}
                      containerStyle={[PickerStyle.containerStyle,{backgroundColor:colors.bg1,borderColor:colors.text1}]} // Couleur de la liste ouverte !
                      itemTextStyle={[PickerStyle.itemTextStyle,{color:colors.text1}]}
                      activeColor={colors.text2}
                      data={[
                        { label: 'Type de cette partie', value: 'type' },
                        { label: 'Couplet', value: 'couplet' },
                        { label: 'Refrain', value: 'refrain' },
                        { label: 'Bridge', value: 'bridge' },
                      ]}
                      labelField="label"
                      valueField="value"
                      value={item.type}
                      onChange={(itemValue) => {
                          const updatedCorps = corps.map((item, i) => 
                              i === index ? { ...item, type: itemValue } : item
                          );
                          setCorps(updatedCorps);
                      }}
                      renderRightIcon={() => (
                        <Entypo name="chevron-down" size={20} color={colors.bg1} /> // Ton icône perso
                      )}
                    />
                    <TouchableOpacity style={{justifyContent:'center', alignItems:'center', width:'49%', height:40, borderTopLeftRadius:10,borderTopRightRadius:10,backgroundColor:colors.text1}}
                      onPress={()=>{
                        const myCorps = [...corps]
                        if(myCorps.length > 1){
                          myCorps.splice(index,1)
                          setCorps(myCorps);
                        }
                      }}
                    >
                      <Text style={{fontWeight:'bold', color:colors.bg1,fontSize:14}} >Retirer cette partie</Text>
                    </TouchableOpacity>
                  </View>
                  
                  
                  <TextInput placeholderTextColor={colors.bg2} 
                    textAlignVertical='top' 
                    multiline={true}
                    value={item.content} 
                    onChangeText={(text) => {
                      const updatedCorps = corps.map((item, i) => 
                          i === index ? { ...item, content: text } : item
                      );
                      setCorps(updatedCorps);
                    }} 
                    placeholder='Contenu de cette partie' 
                    style={[styles.textArea,{backgroundColor:colors.text1, color:colors.bg1}]} 
                  />
                </View>
              ))}
            </View>
  
          
          {/* Tes Overlays restent ici */}
          </View>
        </KeyboardAwareScrollView>

        {/* Choix de categorie du cantique */}
        <Overlay isVisible={showChoix} overlayStyle={{height:'30%',width:'80%',backgroundColor:colors.bg1,padding:0,borderRadius:15,justifyContent:'space-evenly',alignItems:'center'}} backdropStyle={{backgroundColor:colors.text2}} >
          <Text style={{fontSize:18,color:colors.text1,fontWeight:'bold',textAlign:'center',marginTop:10,marginBottom:10}}>Que voulez-vous ajouter ?</Text>
          <TouchableOpacity style={{backgroundColor:colors.text1,width:200,height:50,justifyContent:'center',alignItems:'center',borderRadius:30}} onPress={()=>{setType('composition');setShowChoix(false)}}>
            <Text style={{fontSize:16,color:colors.bg1,fontWeight:'bold',textAlign:'center'}}>Une composition</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{backgroundColor:colors.text1,width:200,height:50,justifyContent:'center',alignItems:'center',borderRadius:30}} onPress={()=>{setType('interpretation');setShowChoix(false)}}>
            <Text style={{fontSize:16,color:colors.bg1,fontWeight:'bold',textAlign:'center'}}>Une Interpretation</Text>
          </TouchableOpacity>
        </Overlay>
  
        {/* Le loader */}
        <Overlay overlayStyle={{width:'80%',height:'20%',borderRadius:20,justifyContent:'space-evenly',alignItems:'center'}} isVisible={showLoader} >
          <Text style={{fontSize:15,fontWeight:'bold',color:'rgba(63,67,89,1)'}}>{textLoader}</Text>
          <Button buttonStyle={{backgroundColor:'rgba(63,67,89,1)',width:40,height:40,justifyContent:'center',alignItems:'center'}} loading ></Button>
        </Overlay>
        
        {/* Boutons d'action en bas */}
          <View style={[styles.footerFixed,  { paddingBottom: insets.bottom > 0 ? insets.bottom : 15 }]}>
            <TouchableOpacity style={[styles.roundBtn, {backgroundColor:colors.bg1}]} onPress={ajouter}>
              <Entypo name="plus" size={24} color={colors.text1} />
            </TouchableOpacity>
            
            <LecteurAudio2 url={url} upload={uploadSong} close={() => setUrl("")} />
            
            <TouchableOpacity style={[styles.roundBtn, {backgroundColor:colors.bg1}]} onPress={()=>{if(titre.trim().length>0)envoyer();else Alert.alert("Le titre ne doit pas être vide")}}>
              <Entypo name="save" size={24} color={colors.text1} />
            </TouchableOpacity>
          </View>
      </View>
    )
}


const styles = StyleSheet.create({
  inputSmall: {
    width: '95%',
    height: 45, // Hauteur fixe simple
    backgroundColor: 'white',
    paddingLeft: 10,
    borderRadius: 10,fontSize:14
  },
  cardContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 15
  },
  picker: {
    width: '95%',
    backgroundColor: 'white',
    height: 50
  },
  textArea: {
    width: '95%',
    minHeight: 150, // Laisse le contenu respirer
    backgroundColor: 'white',
    padding: 10,
    marginTop: 2,
    borderBottomLeftRadius:10,
    borderBottomRightRadius:10,fontSize:14
  },
  footerButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: 20
  },
  // roundBtn: {
  //   width: 50,
  //   height: 50,
  //   backgroundColor: 'rgba(63,67,89,1)',
  //   borderRadius: 25,
  //   justifyContent: 'center',
  //   alignItems: 'center'
  // },
  footerFixed: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: 'rgba(63,67,89,0.5)', // Couleur pleine pour bien séparer du contenu qui défile
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)', // Légère bordure pour le relief
  },
  roundBtn: {
    width: 55,
    height: 55,
    backgroundColor: 'rgba(63,67,89,1)', // Une couleur un peu plus claire pour les détacher du footer
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // elevation: 5, // Ombre sur Android
    // shadowColor: '#000', // Ombre sur iOS
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
  }
});

// Styles du picker :
const PickerStyle = StyleSheet.create({
  dropdown: {
    backgroundColor: 'rgba(63,67,89,1)',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius:10,
    width: '49%',height:40
  },
  selectedTextStyle: {
    color: 'white', // Couleur du texte
    fontWeight: 'bold',fontSize:14
  },
  containerStyle: {
    backgroundColor: '#3C4C59', // Couleur de fond de la liste une fois ouverte
    borderBottomLeftRadius:10,
    borderBottomRightRadius:10,
    borderWidth:2,
  },
  itemTextStyle: {
    fontSize:14,
    color: '#FFFFFF', // Couleur de tous les textes dans la liste
  },
});


export default AddSong