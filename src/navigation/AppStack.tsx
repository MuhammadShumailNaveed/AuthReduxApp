import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {home} from '../screen/home';
import {profile} from '../screen/profile';
import {ROUTES} from '../constants/routes';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={ROUTES.HOME}
        component={home}
      />

      <Stack.Screen
        name={ROUTES.PROFILE}
        component={profile}
      />
    </Stack.Navigator>
  );
};

export default AppStack;