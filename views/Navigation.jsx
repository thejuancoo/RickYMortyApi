import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import Settings from "./Settings"
import Location from "./Location"
import Episodies from "./Episodies"
import Home from "./Home"

const Tab = createBottomTabNavigator()

export default function Navigation() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Episodies" component={Episodies} />
      <Tab.Screen name="Location" component={Location} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  )
}