import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import AllScreen from './src/screens/tabs/AllScreen'
import Completed from './src/screens/tabs/Completed'
import Pending from './src/screens/tabs/Pending'
export default function App() {
  const Tab = createBottomTabNavigator();
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name='AllScreen' component={AllScreen}/>
        <Tab.Screen name='Completed' component={Completed}/>
        <Tab.Screen name='Pending' component={Pending}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
