import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  useWindowDimensions,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {UserContext} from '../../Global/User/User';
import LectionsCards from '../../components/LectionsCards';
import {useRoute} from '@react-navigation/native';
import CustomButton from '../../components/CutomButtons/CustomButton';

const LevelScreen = props => {
  const route = useRoute();
  const {user, setUser} = useContext(UserContext);
  const [lection, setLection] = useState([]);
  const {level} = route.params;

  useEffect(() => {
    fetchLessons();
  }, []);
  const fetchLessons = async () => {
    try {
      const response = await fetch('http://10.0.2.2:8080/lections', {
        method: 'GET',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          Authorization: 'Bearer ' + user.token,
        },
      });
      let jsonLections = await response.json();
      if (jsonLections != null) {
        setLection(
          jsonLections.filter(
            jsonLection => jsonLection.levelId === level.levelId,
          ),
        );
      } else {
        alert(jsonLections.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleLectionPress = lection => {
    props.navigation.navigate('WordScreen', {lection});
  };

  const handleTestPress = level => {
    //console.log(level);
    props.navigation.navigate('LevelTestStart', {level});
  };
  const image = {
    uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };
  const handleBackPress = () => {
    props.navigation.goBack();
  };
  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Image
            source={require('../../assets/back-arrow.png')} // Replace with the correct path to your back arrow image
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <View>
          {lection.map((lection, index) => (
            <LectionsCards
              key={index}
              lection={lection}
              onPress={lection => handleLectionPress(lection)}
            />
          ))}
        </View>
        <CustomButton
          text="Level Test"
          onPress={() => handleTestPress(level)}
          type="TERITARY"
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
    marginVertical: 15,
  },
  backIcon: {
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
    marginVertical: 40,
  },
  text: {
    fontSize: 14,
    color: 'black',
  },
});
export default LevelScreen;
