import { View, Text,Dimensions,StatusBar, } from 'react-native'
import React,{useEffect} from 'react'
import { useDispatch } from 'react-redux'
import * as NetInfo from '@react-native-community/netinfo'

import { setInternet } from '../tools/Redux'
import { getComps, getInters } from '../tools/Storage'
import { loadComps,loadInters } from '../tools/Redux'

const Chargement = (props) => {
    const dispatch = useDispatch()

    // Pour la connexion internet
    useEffect(()=>{
        const unsubscribe = NetInfo.addEventListener(state=>{
            dispatch(setInternet(state.isConnected ?? false))
        })
        return ()=>unsubscribe()
    },[dispatch])
    

    //Pour le stockage asynchrone 
    const myFunction = async ()=>{
        props.navigation.replace('Home')
        if(await getComps() != null) dispatch(loadComps(await getComps()))
        if(await getInters() != null) dispatch(loadInters(await getInters()))
    }
    useEffect(()=>{
      myFunction()
    },[])

    return (
        <View style={{flex:1,backgroundColor:'#FFFFFF',width:Dimensions.get('window').width,height:Dimensions.get('window').height-StatusBar.currentHeight,justifyContent:'space-evenly',alignItems:'center'}}>
            <Text style={{color:'rgba(63,67,89,1)'}} >Bienvenu sur ParmèS</Text>
        </View>
    )
}


export default Chargement