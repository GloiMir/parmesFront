import { View,TouchableOpacity, Text, TextInput, Alert } from "react-native"
import { Overlay, Button } from "react-native-elements"
import { useContext, useState } from "react"
import { NavigationContext } from "@react-navigation/native"
import { FontAwesome, MaterialIcons } from "@expo/vector-icons"
import { useSelector } from "react-redux"
import axios from "axios"
import { baseUrl } from "./Api"

import { useTheme } from "./ThemeContext"

const HeaderRight = () => {
    const { dark, colors, toggleTheme } = useTheme()
    const navigation = useContext(NavigationContext)

    const internet = useSelector(state=>state.internet)
    
    const [showPassword,setShowPassword] = useState(false)
    const [showLoader,setShowLoader] = useState(false)
    const [textLoader,setTextLoader] = useState('')
    const [code,setCode] = useState('')

    const envoyer = ()=>{
        if(internet.status){
            setTextLoader("Verification du code admin...")
            setShowLoader(true)
            axios.post(`${baseUrl}/check?code=${code}`)
            .then((res)=>{
                if(res.data.status===true) {
                    setShowLoader(false)
                    setShowPassword(false)
                    setCode('');
                    navigation.navigate('Home2')
                }else {
                    setShowLoader(false)
                    Alert.alert("Erreur","Code admin incorrect, veillez reessayer")
                }
            })
            .catch(err=>{
                setShowLoader(false)
                Alert.alert("Erreur de verification du code admin, veillez reessayer")
            })
        } else Alert.alert("Verifiez votre connexion internet")
    }

    return (
        <View style={{flexDirection:'row',alignItems:'center'}} >
            <TouchableOpacity style={{padding:5,marginRight:5}} onPress={()=>setShowPassword(true)} >
                <FontAwesome name="user-circle" size={32} color={colors.text1} />
            </TouchableOpacity>
            <TouchableOpacity style={{padding:5,marginRight:5}} onPress={()=>navigation.navigate('About')} >
                <FontAwesome name="info-circle" size={38} color={colors.text1} />
            </TouchableOpacity>
            <TouchableOpacity style={{padding:5,marginRight:5}} onPress={toggleTheme} >
                <MaterialIcons name="light-mode" size={38} color={colors.text1} />
            </TouchableOpacity>

            <Overlay isVisible={showPassword} onBackdropPress={()=>setShowPassword(false)} overlayStyle={{padding:0,height:200,width:260,backgroundColor:colors.text1,borderRadius:15,justifyContent:'space-evenly',alignItems:'center'}} backdropStyle={{backgroundColor:colors.text2}}>
                <Text style={{fontSize:18,color:colors.bg1,fontWeight:'bold',textAlign:'center',marginTop:10,marginBottom:10}}>Veillez entrez le code admin</Text>
                <TextInput placeholderTextColor={colors.bg2} value={code} onChangeText={setCode} style={{borderWidth:2, borderColor:colors.bg1,width:240,height:50,borderRadius:10, paddingLeft:5,color:colors.bg1}} placeholder="Entrez le code admin" maxLength={20} />
                <TouchableOpacity style={{backgroundColor:colors.bg1,width:240,height:50,justifyContent:'center',alignItems:'center',borderRadius:30}} onPress={()=>{if(code.trim().length == 0)Alert.alert("Veillez entrez le code admin");else envoyer()}}>
                    <Text style={{fontSize:16,color:colors.text1,fontWeight:'bold',textAlign:'center'}}>Envoyer</Text>
                </TouchableOpacity>
            </Overlay>

            {/* Overlay de loader */}
            <Overlay overlayStyle={{width:'80%',height:'20%',borderRadius:20,justifyContent:'space-evenly',alignItems:'center'}} isVisible={showLoader} >
                <Text style={{fontSize:15,fontWeight:'bold',color:'rgba(63,67,89,1)'}}>{textLoader}</Text>
                <Button buttonStyle={{backgroundColor:'rgba(63,67,89,1)',width:40,height:40,justifyContent:'center',alignItems:'center'}} loading ></Button>
            </Overlay>
        </View>
    )
}

export default HeaderRight