import React, {useContext, useEffect, useState} from 'react';
import {UserContext} from '../../Global/User/User';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import CustomButton from '../../components/CutomButtons/CustomButton';

const LanguagesScreen = props => {
  const {user, setUser} = useContext(UserContext);
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    fetchLanguages();
  }, []);

  const fetchLanguages = async () => {
    try {
      const response = await fetch('http://10.0.2.2:8080/languages', {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
      });
      let jsonLanguages = await response.json();

      if (jsonLanguages) {
        console.log(jsonLanguages);
        setLanguages(jsonLanguages);
      } else {
        alert(jsonLanguages.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const changeLearningLang = async language => {
    console.log(language.langId);
    try {
      const response = await fetch('http://10.0.2.2:8080/learningLang', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
        body: JSON.stringify({
          learningLanguagePK: {
            userId: user.user_id,
            langId: language.langId,
          },
        }),
      });
      let jsonResponse = await response.json();
      console.log(jsonResponse);
      alert(jsonResponse.message);
      const newUser = {...user, learning_lang: language.langId};
      setUser(newUser);
      console.log('User language: ' + user.learning_lang);
    } catch (error) {
      console.warn(error);
    }
  };
  const handleLanguagePress = language => {
    changeLearningLang(language);
    props.navigation.navigate('Home Screen');
  };

  const handleBackPress = () => {
    props.navigation.goBack();
  };

  const image = {
    uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };
  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>

    <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
        <Image
          source={require('../../assets/back-arrow.png')} // Replace with the correct path to your back arrow image
          style={styles.backIcon}
        />
      </TouchableOpacity>

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Choose a language</Text>
        {languages &&
          languages.map((languages, i) => (
            <CustomButton
              text={languages.name}
              onPress={() => handleLanguagePress(languages)}
              type="TERITARY"
              key={i}
            />
          ))}
      </ScrollView>
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    marginVertical: 95,
  },
  backIcon: {
    position: 'absolute',
    top: 30,
    left: 20,
    zIndex: 1,
    width: 35,
    height: 35,
  },
  image: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    backgroundColor: '#0A1214ff',
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    alignSelf: 'center',
    marginVertical: '5%',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    alignSelf: 'center',
    marginVertical: 20,
  },
  text: {
    fontSize: 14,

  },
});
export default LanguagesScreen;
