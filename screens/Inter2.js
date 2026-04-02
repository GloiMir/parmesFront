//Gestion des chansons de la chorale
import { View, Text,ScrollView,TouchableOpacity,Dimensions,StatusBar, Alert, RefreshControl, TextInput } from 'react-native'
import { Overlay, Button } from 'react-native-elements'
import React,{useEffect, useState, useCallback} from 'react'
import {Entypo,MaterialIcons} from '@expo/vector-icons' 
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { deleteInter, loadInters, setSong } from '../tools/Redux'
// import { loadInters,loadIntersAdmin,setTitre,setPast } from '../redux/actions'

import axios from 'axios'
import { baseUrl } from '../tools/Api'

import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements'

import { useTheme } from '../tools/ThemeContext'

// import NetInfo from '@react-native-community/netinfo'
// let timer
const Inter2 = (props) => {

  const {colors} = useTheme()

  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const windowHeight = Dimensions.get('window').height;

  // La zone utile réelle est :
  const contentHeight = windowHeight - headerHeight - insets.bottom;

  const inters = useSelector((state) => state.inters);
  const internet = useSelector((state) => state.internet);
  // const [showAlerte,setShowAlerte] = useState(false)
  const [showWarning,setShowWarning] = useState(false)
  const [id,setId] = useState('')
  const dispatch = useDispatch()

//   const receiving = ()=>{
//     NetInfo.addEventListener((net)=>{
//       if(net.isConnected===true){
//           axios.get(`${baseUrl}/songs?type=interpretation`)
//           .then(res=>{
//               dispatch(loadIntersAdmin(res.data))
//               dispatch(loadInters(res.data))
//           })
//       }else setShowAlerte(true)
//     })
//   }
//   const passer = ()=>{
//     clearInterval(timer)
//     timer = setInterval(()=>{
//       if(past){
//         props.navigation.navigate('NewSong')
//         dispatch(setPast(false))
//       }
//     },100)
//   }
//   passer()
  const deleteSong = () =>{
    if(internet.status){
      setTextLoader("Suppression d'un cantique...")
      setShowLoader(true)
      axios.delete(`${baseUrl}/delete?id=${id}&type=interpretation`)
      .then((resp)=>{
        dispatch(deleteInter(resp.data))
        setShowLoader(false)
        setId('')
        setShowWarning(false)
      })
      .catch(err=>{
        setShowLoader(false)
        Alert.alert("Erreur de suppression de cantique, veillez reessayer")
      })
    }else Alert.alert('Verifiez votre connexion internet')
  }
//   useEffect(()=>{
//     receiving();
//   },[])

  // Pour le loader 
  const [showLoader,setShowLoader] = useState(false)
  const [textLoader,setTextLoader] = useState('')


  // Pour l'actualisation
    const [refreshing,setRefreshing] = useState(false)
    const actualiser = useCallback(()=>{
      if(internet.status){
        setRefreshing(true)
        axios.get(`${baseUrl}/songs?type=interpretation`)
        .then(res=>{
          setRefreshing(false)
          dispatch(loadInters(res.data))
          setCopyInters([])
          setSearch('')
        })
        .catch(err=>{
          console.log(err)
          setRefreshing(false)
          Alert.alert("Erreur de chargement des cantiques, veillez reessayer")
        }) 

      } else {
        setRefreshing(false)
        Alert.alert("Verifiez votre connexion intenet")
      }
    },[])


    // Pour le filtre
        const [copyInters,setCopyInters] = useState([])
        const [search,setSearch] = useState('') 
        const filtre = (text) => {
          if (text) {
              const newData = inters.filter(
                  (item) => {
                      const itemData = item.titre ? item.titre.toUpperCase() : ''.toUpperCase();
                      const textData = text.toUpperCase();
                      return itemData.indexOf(textData) > -1;
                  }
              );
              setCopyInters(newData);
              setSearch(text);
          } else {
              setCopyInters([]);
              setSearch(text);
          }
        };


  return (
    <View style={{flex:1,height:contentHeight,alignItems:'center',backgroundColor:'rgba(63,67,89,0.5)',paddingBottom:5}}>
      <TextInput placeholderTextColor={colors.bg2} value={search} onChangeText={(text) => filtre(text)} placeholder="Titre du cantique" style={{width:Dimensions.get('window').width-10,height:40, borderRadius:20,backgroundColor:colors.text1,fontSize:16,paddingLeft:5,marginTop:5,marginBottom:3,color:colors.bg1}} />
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={actualiser} colors={["rgba(63,67,89,0.5)"]} />}
      >
        {
          copyInters.length > 0 ?
          copyInters.map((item,index)=>{
            return(
              <View key={index} style={{flexDirection:'row',width:Dimensions.get('window').width-10,borderRadius:5,height:Dimensions.get('window').height/12,backgroundColor:colors.bg1,marginTop:2}} >
                <TouchableOpacity style={{width:'80%',height:'100%',justifyContent:'space-evenly',paddingLeft:5}} 
                    onPress={()=>{dispatch(setSong({...item}));props.navigation.navigate('Lecture')}}
                >
                  <Text style={{fontWeight:'bold',fontSize:16,color:colors.text1}}>{`${index+1}. ${item.titre}`}</Text>
                  <Text style={{fontWeight:'bold',fontSize:14,color:colors.text2,fontStyle:'italic'}}>{item.auteur}</Text>
                </TouchableOpacity>
                <View style={{flexDirection:'row',alignItems:'center',width:'20%',height:'100%',justifyContent:'space-around'}}>
                    <TouchableOpacity onPress={()=>props.navigation.navigate('EditSong',{data:{...item,type:'interpretation'}})}>
                      <MaterialIcons name='edit' size={24} color={colors.text1} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{setId(item._id);setShowWarning(true)}}>
                      <MaterialIcons name='delete' size={24} color={colors.text1} />
                    </TouchableOpacity>
                </View>
              </View>
            )
          }) : inters.map((item,index)=>{
            return(
              <View key={index} style={{flexDirection:'row',width:Dimensions.get('window').width-10,borderRadius:5,height:Dimensions.get('window').height/12,backgroundColor:colors.bg1,marginTop:2}} >
                <TouchableOpacity style={{width:'80%',height:'100%',justifyContent:'space-evenly',paddingLeft:5}} 
                    onPress={()=>{dispatch(setSong({...item}));props.navigation.navigate('Lecture')}}
                >
                  <Text style={{fontWeight:'bold',fontSize:16,color:colors.text1}}>{`${index+1}. ${item.titre}`}</Text>
                  <Text style={{fontWeight:'bold',fontSize:14,color:colors.text2,fontStyle:'italic'}}>{item.auteur}</Text>
                </TouchableOpacity>
                <View style={{flexDirection:'row',alignItems:'center',width:'20%',height:'100%',justifyContent:'space-around'}}>
                    <TouchableOpacity onPress={()=>props.navigation.navigate('EditSong',{data:{...item,type:'interpretation'}})}>
                      <MaterialIcons name='edit' size={24} color={colors.text1} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>{setId(item._id);setShowWarning(true)}}>
                      <MaterialIcons name='delete' size={24} color={colors.text1} />
                    </TouchableOpacity>
                </View>
              </View>
            )
          })
        }
      </ScrollView>
      {/* <Overlay overlayStyle={{width:'80%',backgroundColor:'#3C4C59',padding:0,borderRadius:15,alignItems:'center'}} isVisible={showAlerte} onBackdropPress={()=>setShowAlerte(false)}>
          <MaterialIcons name="wifi-off" size={80} color="orange" />
          <Text style={{fontSize:20,fontWeight:'bold',textAlign:'center',marginTop:10,marginBottom:10,color:'white'}}>Verifiez votre connexion internet</Text>
      </Overlay> */}
      
      <Overlay visible={showWarning} onBackdropPress={()=>{setShowWarning(false)}} overlayStyle={{width:'80%',height:'30%',justifyContent:'space-evenly',alignItems:'center',backgroundColor:colors.text1,borderRadius:10}} backdropStyle={{backgroundColor:colors.text2}}>
        <MaterialIcons name="error" size={48} color="orange" />
        <Text style={{color:colors.bg1,fontWeight:'bold',fontSize:18,textAlign:'center'}}>Etes-vous sûr de vouloir supprimer ce cantique ?</Text>
        <View style={{width:'100%',flexDirection:'row',justifyContent:'space-around'}}>
          <TouchableOpacity style={{backgroundColor:colors.bg1,borderRadius:10,height:40,width:50,justifyContent:'center',alignItems:'center'}} onPress={deleteSong}>
              <Text style={{color:colors.text1,fontSize:16,fontWeight:'bold'}}>Oui</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{backgroundColor:colors.bg1,borderRadius:10,height:40,width:50,justifyContent:'center',alignItems:'center'}} onPress={()=>setShowWarning(false)}>
              <Text style={{color:colors.text1,fontSize:16,fontWeight:'bold'}}>Non</Text>
          </TouchableOpacity>
        </View>
    </Overlay>

      {/* Overlay de loader */}
      <Overlay overlayStyle={{width:'80%',height:'20%',borderRadius:20,justifyContent:'space-evenly',alignItems:'center'}} isVisible={showLoader} >
        <Text style={{fontSize:15,fontWeight:'bold',color:'rgba(63,67,89,1)'}}>{textLoader}</Text>
        <Button buttonStyle={{backgroundColor:'rgba(63,67,89,1)',width:40,height:40,justifyContent:'center',alignItems:'center'}} loading ></Button>
      </Overlay>
    </View>
  )
}

export default Inter2