import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import Settings from "./Settings"
import Location from "./Location"
import Episodies from "./Episodies"
import Home from "./Home"

const Tab = createBottomTabNavigator()

export default function Navigation() {
  return (
    <Tab.Navigator
        screenOptions={{
            headerShown: false
        }}
    >
      <Tab.Screen name="Inicio" component={Home} />
      <Tab.Screen name="Episodios" component={Episodies} />
      <Tab.Screen name="Locación" component={Location} />
      <Tab.Screen name="Configuración" component={Settings} />
    </Tab.Navigator>
  )
}