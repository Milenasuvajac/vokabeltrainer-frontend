import React, { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  Button,
  TouchableHighlight,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {UserContext} from '../../Global/User/User';
import Icon from 'react-native-vector-icons/FontAwesome';
const WordScreen = props => {
  const route = useRoute();
  const {user, setUser} = useContext(UserContext);
  const {lection} = route.params;
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);



  useEffect(() => {
    setWords(lection.words);
  }, []);

  useEffect(() => {
    if (words) {
      renderNextWord();
    } else {
      alert('There are no more words for you to learn today.');
      props.navigation.goBack();
    }
  }, [words]);

  const renderNextWord = () => {
    setCurrentWordIndex(prevIndex => {
      const newIndex = Math.floor(Math.random() * words.length);
      setCurrentWord(words[newIndex]);
      setShowTranslation(false);
      return newIndex;
    });
  };
  const handleCorrect = async () => {
    console.log('Correct');
    console.log(currentWord.wordId);
    console.log(lection.levelId);
    /*    try {
      const response = await fetch('http://10.0.2.2/userActivity', {
        method: 'PUT',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: `token ${user.token}`,
          Lang_id: user.learning_lang,
        },
        body: JSON.stringify({
          word_id: currentWord.word_id,
          level_id: lection.level_id,
          correct: 1,
        }),
      });
      console.log(response);
      if (response.ok) {
        const jsonActivity = await response.json();
        console.log('User activity response:', jsonActivity);
      } else {
        console.error('User activity request failed. Status:', response.status);
        console.log('User activity request failed. Status:', response.error);
        // Handle specific error cases based on response status code
      }
    } catch (error) {
      console.error('Error during user activity request:', error);
    }*/
    renderNextWord();
  };

  const handleIncorrect = async () => {
    console.log('Incorrect');
    /*    try {
      const response = await fetch('http://10.0.2.2/userActivity', {
        method: 'PUT',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: `token ${user.token}`,
          Lang_id: user.learning_lang,
        },
        body: JSON.stringify({
          word_id: currentWord.word_id,
          level_id: lection.level_id,
          correct: 0,
        }),
      });

      if (response.ok) {
        const jsonActivity = await response.json();
        console.log('User activity response:', jsonActivity);
      } else {
        console.log(response);
        console.error('User activity request failed. Status:', response.status);
        console.log('User activity request failed. Status:', response.error);
        // Handle specific error cases based on response status code
      }
    } catch (error) {
      console.log(error);
      console.error('Error during user activity request:', error);
    }*/
    renderNextWord();
  };

  const isValidUrl = url => {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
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
      {currentWord && (
        <View style={styles.content}>
          {isValidUrl(currentWord.picture) ? (
            <Image
              source={{uri: currentWord.picture}}
              style={{
                width: 250,
                height: 250,
                alignSelf: 'center',
                marginVertical: 15,
                borderRadius: 50,
              }}
            />
          ) : (
            <Text>No image available</Text>
          )}
          {!showTranslation ? (
            currentWord.translations && currentWord.translations.length > 0 ? (
              <Text
                style={{
                  fontSize: 50,
                  alignSelf: 'center',
                  color: 'rgb(250,252,253)',
                }}>
                {currentWord.translations[0].translation}
              </Text>
            ) : (
              <Text>No translation available</Text>
            )
          ) : (
            <Text>{currentWord}</Text>
          )}
          <View
            style={{
              flexDirection: 'row',
              width: '40%',
              justifyContent: 'space-between',
              paddingVertical: 20,
            }}>
            <TouchableOpacity onPress={handleCorrect}>
              <Icon name="check" size={60} color={'rgb(171,216,250)'} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleIncorrect}>
              <Icon name="remove" size={60} color={'rgb(171,216,250)'} />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              fontSize: 30,
              alignSelf: 'center',
              color: 'rgb(250,252,253)',
            }}>
            {currentWord?.translations[0].example}
          </Text>
        </View>
      )}
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',

    paddingHorizontal: 20,
    marginVertical: 15,
  },
  backIcon: {
    position: 'absolute',
    top: 30,
    left: 20,
    zIndex: 1,
    width: 35,
    height: 35,
  },
  content: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    backgroundColor: '#030707',
    //opacity: 0.9,
  },
});
export default WordScreen;
