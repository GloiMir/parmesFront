import { View,TouchableOpacity } from "react-native"
import { useContext } from "react"
import { NavigationContext } from "@react-navigation/native"
import { FontAwesome } from "@expo/vector-icons"
import { useTheme } from "./ThemeContext"


const HeaderRight2 = () => {
    const {colors} = useTheme()
    const navigation = useContext(NavigationContext)
    return (
        <TouchableOpacity style={{padding:5,marginRight:5}} onPress={()=>navigation.navigate('AddSong')} >
            <FontAwesome name="plus-circle" size={32} color={colors.text1} />
        </TouchableOpacity>
    )
}

export default HeaderRight2