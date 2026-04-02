//Page principale
import Comp from "./Comp"
import Inter from "./Inter"
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import { useTheme } from "../tools/ThemeContext"

const Tab = createMaterialTopTabNavigator()

const Home = () => {
  const {colors} = useTheme()
  return (
    <Tab.Navigator
        initialRouteName="Compositions"
        screenOptions={{
            tabBarStyle: {
            backgroundColor: colors.bg1
            },
            tabBarActiveTintColor: colors.text1,
            tabBarInactiveTintColor: colors.text2,
            tabBarLabelStyle: { fontWeight: "bold", fontSize: 15, },
            tabBarIndicatorStyle: { backgroundColor: colors.text1, height: 5 },
        }}
    >
        <Tab.Screen name="Compositions" component={Comp} />
        <Tab.Screen name="Interpretations" component={Inter} />
    </Tab.Navigator>
  )
}

export default Home