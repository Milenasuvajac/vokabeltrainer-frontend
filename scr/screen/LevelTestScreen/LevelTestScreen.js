import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import {UserContext} from '../../Global/User/User';
import {useRoute} from '@react-navigation/native';
import CustomButton from '../../components/CutomButtons/CustomButton';

const LevelTestScreen = props => {
  const [wordIndex, setWordIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);
  const {user, setUser} = useContext(UserContext);
  const route = useRoute();
  const {wordsparam, test} = route.params;
  const [words, setWords] = useState([]);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    setWords(wordsparam);
  }, [wordsparam]);

  useEffect(() => {
    console.log('words: ', words);
    if (words) {
      renderNextWord();
    } else {
      return <Text>Loading...</Text>;
    }
  }, [words]);

  const renderNextWord = () => {
    const newIndex = currentWordIndex + 1;
    //const newWords = words.filter((_, index) => index !== newIndex);
    //setWords(newWords);
    setCurrentWord(words[newIndex]);
    setCurrentWordIndex(newIndex);
    console.log(currentWord);
    return newIndex;
  };

  const handleConfirmPress = async () => {
    console.log(inputValue);
    let answer = false;
    if (
      inputValue.toLowerCase() ==
      currentWord.translations[0].translation.toLowerCase()
    ) {
      answer = true;
      setCorrectCount(correctCount + 1);
      console.log('true');
    }
    let question = await postQuestion(answer);
    if (question) {
      setInputValue('');
      renderNextWord();
    }
  };
  const image = {
    uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };
  const postQuestion = async answer => {
    try {
      const response = await fetch('http://10.0.2.2:8080/questions', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
        body: JSON.stringify({
          questionsPK: {
            testId: test.testId,
            wordId: currentWordIndex,
          },
          correct: answer,
        }),
      });
      let json = await response.json();
      if (json != null) {
        console.log(json);
        return json;
      } else {
        alert(test.error);
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleEndTestPress = async () => {
    console.log('End');
    const closedTest = await closeTest();
    if (closedTest) {
      props.navigation.navigate('LevelTestClosedScreen', {
        test: closedTest,
      });
    }
  };
  const closeTest = async answer => {
    try {
      const response = await fetch('http://10.0.2.2:8080/tests', {
        method: 'PUT',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
        body: JSON.stringify({
          testId: test.testId,
        }),
      });
      let json = await response.json();
      if (json != null) {
        console.log(json);
        return json;
      } else {
        alert(test.error);
      }
    } catch (error) {
      console.error(error);
    }
  };
  if (currentWordIndex == words.length) {
    return (
      <ImageBackground source={image} resizeMode="cover" style={styles.image}>
        <View>
          <CustomButton
            text="End Test"
            onPress={handleEndTestPress}
            type="PRIMARY"
          />
          {/*        <Text>
          You answered correctly {correctCount} out of {words.length} questions
        </Text>*/}
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>
      <View>
        <Image
          source={{uri: currentWord?.picture}}
          style={{
            width: 250,
            height: 250,
            alignSelf: 'center',
            marginVertical: 15,
            borderRadius: 50,
          }}
        />
        <TextInput
          style={styles.input}
          onChangeText={text => setInputValue(text)}
          value={inputValue}
        />
        {/*      <Text>{currentWord?.translations[0].example}</Text>*/}
        <CustomButton
          text="Confirm"
          onPress={handleConfirmPress}
          type="PRIMARY"
        />
{/*        <Text>Number of correct answers: {correctCount}</Text>*/}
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
  input: {
    borderColor: 'white',
    backgroundColor: 'rgba(250,252,253,0.78)',
    textAlign: 'center',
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
export default LevelTestScreen;
