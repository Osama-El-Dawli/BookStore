import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CustomBottomTab from '../components/CustomBottomTab';
import { tabs } from './tabs';

const Tab = createBottomTabNavigator();

export default function TabsNav() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomBottomTab {...props} />}
    >
      {tabs.map(screen => (
        <Tab.Screen
          key={screen.name}
          name={screen.name}
          component={screen.component}
          options={{
            tabBarLabelVisibilityMode: 'unlabeled',
            tabBarIcon: ({ color, size }) => (
              <Icon name={screen.icon} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
