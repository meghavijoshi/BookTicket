import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './Screens/HomeScreen';
import MovieScreen from './Screens/MovieScreen';
import TheatreScreen from './Screens/TheatreScreen';
import TicketScreen from './Screens/TicketScreen';

const StackNavigator = () => {
    const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name='Home' component={HomeScreen}  options={{headerShown:false}}/>
            <Stack.Screen name='Movies' component={MovieScreen}  options={{headerShown:false}}/>
            <Stack.Screen name='Theatre' component={TheatreScreen} options={{headerShown:false}}/>
            <Stack.Screen name ='Ticket' component={TicketScreen} options={{headerShown:false}}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default StackNavigator

const styles = StyleSheet.create({})