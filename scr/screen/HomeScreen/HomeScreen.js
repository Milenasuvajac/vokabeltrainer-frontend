import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  useWindowDimensions,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Button,
  TouchableOpacity,
} from 'react-native';
import {UserContext, UserProvider} from '../../Global/User/User';
import LevelCards from '../../components/LevelCards';
import CustomButton from '../../components/CutomButtons/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = props => {
  const {user, setUser, signout} = useContext(UserContext);
  const [level, setLevel] = useState([]);

  useEffect(() => {
    fetchLevels();
  }, []);

  const handleLevelPress = level => {
    props.navigation.navigate('LevelScreen', {level});
  };
  const image = {
    uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };
  const handleSignOutPress = async () => {
    signout();
    await AsyncStorage.removeItem('userStorage');
    props.navigation.navigate('Sign In');
  };
  const fetchLevels = async () => {
    try {
      const response = await fetch('http://10.0.2.2:8080/levels', {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
      });
      let jsonLevels = await response.json();
      if (jsonLevels != null) {
        setLevel(jsonLevels);
      } else {
        alert(jsonLevels.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onAnotherLanguagePressed = () => {
    props.navigation.navigate('LanguagesScreen');
  };

  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>
      <ScrollView style={styles.container}>
        <Text style={styles.welcomeText}>Welcome {user?.firstname}</Text>
        <View style={styles.levelContainer}>
          {level &&
            level.map((level, index) => (
              <LevelCards
                key={index}
                level={level}
                onPress={level => handleLevelPress(level)}
              />
            ))}
        </View>
        <UserProvider>
          <CustomButton text="Sign Out" onPress={handleSignOutPress} type="PRIMARY" />
        </UserProvider>
        <CustomButton
          text="Learn another language"
          onPress={onAnotherLanguagePressed}
          type="SECONDARY"
        />
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#0A1214ff',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    alignSelf: 'center',
    marginVertical: 20,
  },
  levelContainer: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    alignSelf: 'center',
    marginVertical: 40,
  },
  text: {
    fontSize: 14,
    color: 'black',
  },
});
export default HomeScreen;
