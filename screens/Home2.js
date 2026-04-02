//Page principale
import Comp2 from "./Comp2"
import Inter2 from "./Inter2"
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"

import { useTheme } from "../tools/ThemeContext"

const Tab = createMaterialTopTabNavigator()

const Home2 = () => {
  const {colors} = useTheme()
  return (
    <Tab.Navigator
        initialRouteName="Comp2"
        screenOptions={{
            tabBarStyle: {
            backgroundColor: colors.bg1,
            },
            tabBarActiveTintColor: colors.text1,
            tabBarInactiveTintColor: colors.text2,
            tabBarLabelStyle: { fontWeight: "bold", fontSize: 15, },
            tabBarIndicatorStyle: { backgroundColor: colors.text1, height: 5 },
        }}
    >
        <Tab.Screen name="Comp2" component={Comp2} options={{title:"Compositions"}} />
        <Tab.Screen name="Inter2" component={Inter2} options={{title:"Interpretations"}} />
    </Tab.Navigator>
  )
}

export default Home2