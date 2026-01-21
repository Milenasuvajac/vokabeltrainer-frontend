/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  SafeAreaView,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import SignUpScreen from './scr/screen/SingUpScreen';
import SignInScreen from './scr/screen/SingInScreen';
import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import ConfirmEmailScreen from './scr/screen/ConfirmEmailScreen';
import ForgotPasswordScreen from './scr/screen/ForgotPasswordScreen';
import NewPasswordScreen from './scr/screen/NewPasswordScreen/NewPasswordScreen';
import Navigation from './scr/screen/Navigation/Navigation';
import {UserProvider} from './scr/Global/User/User';

const image = {
  uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};

const Stack = createStackNavigator();

function App() {
  /*  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };*/

  return (
    <UserProvider>
      <ImageBackground source={image} resizeMode="cover" style={styles.image}>
        <Navigation />
      </ImageBackground>
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
  container: {
    flex: 1,
    //backgroundColor: '#0A1214ff',
    opacity: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    backgroundColor: '#0A1214ff',
    opacity: 0.9,
  },
  text: {
    flex: 2,
    fontSize: 152,
    lineHeight: 94,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#000000c0',
    opacity: 0.9,
  },
});

export default App;
