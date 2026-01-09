import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NotesList from './src/screens/NotesList';
import EditNote from './src/screens/EditNote';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="NotesList"
        screenOptions={{
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="NotesList"
          component={NotesList}
          options={{ title: 'My Notes' }}
        />
        <Stack.Screen
          name="EditNote"
          component={EditNote}
          options={({ route }) => ({
            title: route.params?.noteId ? 'Edit Note' : 'New Note',
            headerShown: false // Custom header in EditNote.js
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
