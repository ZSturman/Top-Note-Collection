import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SettingsScreen from './SettingsScreen';
import StacksScreen from './Stacks';

const Tab = createBottomTabNavigator();

/* eslint-disable-next-line */
export interface BottomTabsProps {}

export function BottomTabs(props: BottomTabsProps) {
  return (
    <Tab.Navigator>
          <Tab.Screen name="Stacks" component={StacksScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
  );
}

export default BottomTabs;



