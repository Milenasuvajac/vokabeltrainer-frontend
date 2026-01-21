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

const LevelTestClosedScreen = props => {
  const [wordIndex, setWordIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [words, setWords] = useState([]);
  const {user, setUser} = useContext(UserContext);
  const route = useRoute();
  const {test} = route.params;

  const handleGoBackPress = () => {
    props.navigation.navigate('Home Screen');
  };
  const image = {
    uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };
  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>
      <View style={styles.container}>
        {test.result >= 60 ? (
          <Image
            source={{uri: 'https://c.tenor.com/Zow9pu-V6KwAAAAC/tenor.gif'}}
            style={{
              width: 250,
              height: 250,
              alignSelf: 'center',
              marginVertical: 15,
              borderRadius: 50,
            }}
          />
        ) : (
          <Image
            source={{uri: 'https://i.giphy.com/jsIa0hyKnzhQRDYObr.webp'}}
            style={{
              width: 250,
              height: 250,
              alignSelf: 'center',
              marginVertical: 15,
              borderRadius: 50,
            }}
          />
        )}
        <Text style={styles.text}>Result: </Text>
        <Text style={styles.text}>{test?.result} % </Text>
        <CustomButton
          text="Go Back"
          onPress={handleGoBackPress}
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
    fontSize: 40,
    color: 'rgb(218,231,243)',
    marginVertical: 30,
  },
});
export default LevelTestClosedScreen;
