import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import SignUpScreen from '../SingUpScreen';
import SignInScreen from '../SingInScreen';
import ConfirmEmailScreen from '../ConfirmEmailScreen';
import ForgotPasswordScreen from '../ForgotPasswordScreen';
import NewPasswordScreen from '../NewPasswordScreen/NewPasswordScreen';
import React, {useContext, useState} from 'react';
import {UserContext} from '../../Global/User/User';
import HomeScreen from '../HomeScreen';
import WordScreen from '../WordScreen';
import LevelScreen from '../LevelScreen/LevelScreen';
import LanguagesScreen from '../LanguagesScreen/LanguagesScreen';
import LevelTestScreen from '../LevelTestScreen';
import LevelTestStart from '../LevelTestStart';
import LevelTestClosedScreen from "../LevelTestClosedScreen/LevelTestClosedScreen";

const Stack = createStackNavigator();

function Navigation() {
  const {user, setUser} = useContext(UserContext);
  /*  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };*/

  // @ts-ignore
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        {user ? (
          <>
            <Stack.Screen name="Home Screen" component={HomeScreen} />
            <Stack.Screen
              name="WordScreen"
              component={WordScreen}
              options={{
                title: 'Learning',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 20,
                },
              }}
            />
            <Stack.Screen name="LevelScreen" component={LevelScreen} />
            <Stack.Screen
              name="LanguagesScreen"
              component={LanguagesScreen}
              options={{
                title: 'Choose a language',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 20,
                },
              }}
            />
            <Stack.Screen name="LevelTestStart" component={LevelTestStart} />
            <Stack.Screen name="LevelTestScreen" component={LevelTestScreen} />
            <Stack.Screen
              name="LevelTestClosedScreen"
              component={LevelTestClosedScreen}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Sign In"
              component={SignInScreen}
              options={{
                title: 'Sign In',
                headerStyle: {
                  backgroundColor: 'rgb(0,0,0)',
                },
                headerTitleStyle: {
                  fontSize: 30,
                  fontWeight: 'bold',
                  color: 'white',
                },
                headerTitleAlign: 'center',
              }}
            />
            <Stack.Screen
              name="Sign Up"
              component={SignUpScreen}
              options={{
                title: 'Create Account',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 30,
                  paddingLeft: 20,
                  paddingTop: 17,
                },
              }}
            />
            <Stack.Screen
              name="Confirm Email"
              component={ConfirmEmailScreen}
              options={{
                title: 'Confirm Email',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 30,
                  paddingLeft: 100,
                  paddingTop: 17,
                },
              }}
            />
            <Stack.Screen
              name="Forgot Password"
              component={ForgotPasswordScreen}
              options={{
                title: 'Reset your password',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 30,
                  paddingTop: 17,
                },
              }}
            />
            <Stack.Screen
              name="Reset Password"
              component={NewPasswordScreen}
              options={{
                title: 'Enter your new password',
                headerStyle: {opacity: 0.7},
                headerTitleStyle: {
                  fontSize: 25,
                  paddingTop: 17,
                },
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigation;
