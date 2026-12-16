import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { screens } from './screens';
import { useAppTheme } from '../theme/ThemeContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { colors } = useAppTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      {screens.map(screen => (
        <Stack.Screen name={screen.name} component={screen.component} />
      ))}
    </Stack.Navigator>
  );
}
