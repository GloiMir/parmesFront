import { StatusBar } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { useSelector } from "react-redux";

import HeaderRight from "./HeaderRight";
import HeaderRight2 from "./HeaderRight2";

import Chargement from "../screens/Chargement";
import Home from "../screens/Home";
import Lecture from "../screens/Lecture";
import Home2 from "../screens/Home2";
import AddSong from "../screens/AddSong";
import EditSong from "../screens/EditSong";
import About from "../screens/About";

import { useTheme } from "./ThemeContext";

const MyStack = createStackNavigator()

const Stack = ()=>{
    const {colors} = useTheme()
    const song = useSelector(state=>state.song)
    return(
        <MyStack.Navigator screenOptions={{headerTintColor:colors.text1}}>
            <MyStack.Screen name='Chargement' component={Chargement} options={{ headerShown:false, }}  />
            <MyStack.Screen name='Home' component={Home} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0, shadowOpacity:0 }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: 'ParméS',headerRight:()=><HeaderRight />, headerLeft:()=>null }}  />
            <MyStack.Screen name='Lecture' component={Lecture} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0,shadowOpacity:0 }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: song.titre == null || song.titre == undefined ? 'Cantique sans titre' :song.titre }}  />
            <MyStack.Screen name='Home2' component={Home2} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0, shadowOpacity:0  }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: 'Gestion des cantiques',headerRight:()=><HeaderRight2 /> }}  />
            <MyStack.Screen name='AddSong' component={AddSong} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0, shadowOpacity:0 }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: 'Nouveau cantique'}}  />
            <MyStack.Screen name='EditSong' component={EditSong} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0,shadowOpacity:0 }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: "Modification d'un cantique"}}  />
            <MyStack.Screen name='About' component={About} options={{ headerStyle: { backgroundColor: colors.bg1, elevation:0, shadowOpacity:0  }, headerTitleStyle: { fontSize:20, color:colors.text1,fontWeight:'bold' }, headerTitle: 'A propos de ParméS'}}  />
        </MyStack.Navigator>
    )
}

const Navigation = () => {
  return (
    <Stack />
  )
}

export default Navigation