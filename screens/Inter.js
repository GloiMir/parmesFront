//Liste de chansons de la chorale
import { View, Text, TouchableOpacity,ScrollView,Dimensions, StatusBar, Alert, RefreshControl, TextInput } from 'react-native'
import React,{useState,useEffect,useCallback} from 'react'
import { useSelector,useDispatch } from 'react-redux';
import { loadInters,setSong } from '../tools/Redux';
// import { loadSongs,loadSongsAdmin,setTitre } from '../redux/actions';
// import { getSongs } from '../storage';

import axios from 'axios';
import { baseUrl } from '../tools/Api';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHeaderHeight } from '@react-navigation/elements'

import { useTheme } from '../tools/ThemeContext';

const Inter = (props) => {
    const {colors} = useTheme()

    const insets = useSafeAreaInsets();
    const headerHeight = useHeaderHeight();
    const windowHeight = Dimensions.get('window').height;

    // La zone utile réelle est :
    const contentHeight = windowHeight - headerHeight - insets.bottom;

    const dispatch = useDispatch()
    const inters  = useSelector((state) => state.inters);
    const internet  = useSelector((state) => state.internet);

    // Chargement des cantiques
    const loadSongs = ()=>{
      if(internet.status){
        axios.get(`${baseUrl}/songs?type=interpretation`)
        .then(res=>dispatch(loadInters(res.data)))
      }
    }
    useEffect(()=>{
      loadSongs();
    },[internet])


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
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={actualiser} colors={['rgba(63,67,89,0.5)']} />}
      >
        {
          copyInters.length > 0 ?
          copyInters.map((item,index)=>{
            return(
              <TouchableOpacity key={index} style={{width:Dimensions.get('window').width-10,borderRadius:5,height:Dimensions.get('window').height/12,backgroundColor:colors.bg1,marginTop:2,justifyContent:'space-evenly'}}
                onPress={()=>{dispatch(setSong({...item}));props.navigation.navigate('Lecture')}}
              >
                <Text style={{fontSize:16,fontWeight:'bold',marginLeft:10,color:colors.text1,maxWidth:'100%'}}>{`${index+1}. ${item.titre}`}</Text>
                <Text style={{fontSize:14,fontWeight:'bold',marginLeft:10,fontStyle:'italic',color:colors.text2}}>{item.auteur}</Text>
              </TouchableOpacity>
            )
          }) : inters.map((item,index)=>{
            return(
              <TouchableOpacity key={index} style={{width:Dimensions.get('window').width-10,borderRadius:5,height:Dimensions.get('window').height/12,backgroundColor:colors.bg1,marginTop:2,justifyContent:'space-evenly'}}
                onPress={()=>{dispatch(setSong({...item}));props.navigation.navigate('Lecture')}}
              >
                <Text style={{fontSize:16,fontWeight:'bold',marginLeft:10,color:colors.text1,maxWidth:'100%'}}>{`${index+1}. ${item.titre}`}</Text>
                <Text style={{fontSize:14,fontWeight:'bold',marginLeft:10,fontStyle:'italic',color:colors.text2}}>{item.auteur}</Text>
              </TouchableOpacity>
            )
          })
        }
      </ScrollView>
    </View>
  )
}

export default Inter