import { View, Text } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export default function Episodies() {
    const insets = useSafeAreaInsets()
    
    return (
        <View style={{
            flex: 1,
            paddingTop: insets.top
        }}
        >
            <Text>Episodies</Text>
        </View>
    )
}