import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import {UserContext} from '../../Global/User/User';
import {useRoute} from '@react-navigation/native';
import CustomButton from '../../components/CutomButtons/CustomButton';

const LevelTestStart = props => {
  const [wordIndex, setWordIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [words, setWords] = useState([]);
  const [lections, setLections] = useState([]);
  const [test, setTest] = useState([]);
  const {user, setUser} = useContext(UserContext);
  const route = useRoute();
  const {level} = route.params;

  useEffect(() => {
    setLections(level.lections);
    if (lections.length > 0) {
      let allWords = [];
      lections.forEach(lection => {
        if (lection.words && Array.isArray(lection.words)) {
          allWords = [...allWords, ...lection.words];
        }
      });
      setWords(allWords);
    }
  }, [lections]);
  const startTest = async () => {
    try {
      const response = await fetch('http://10.0.2.2:8080/tests', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
        body: JSON.stringify({
          userId: user.user_id,
          levelId: level.level_id,
          langId: 1,
        }),
      });
      let json = await response.json();
      if (json != null) {
        setTest(json);
        return json;
      } else {
        alert(test.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleTestPress = async () => {
    const result = await startTest();
    if (result) {
      props.navigation.navigate('LevelTestScreen', {
        wordsparam: words,
        test: result,
      });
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
      <View style={styles.container}>
        <Text style={styles.text}>
          “Are you ready to start the Level Test?”{' '}
        </Text>
        <CustomButton
          text="Start Level Test"
          onPress={handleTestPress}
          type="PRIMARY"
        />
      </View>
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    top: 130,
    justifyContent: 'top',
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
    backgroundColor: '#030707',
    //opacity: 0.9,
  },
  text: {
    fontSize: 20,
    color: 'rgb(200,232,253)',
    marginVertical: 30,
  },
});
export default LevelTestStart;
