import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const CustomButton = ({onPress, text, type}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.container,
        styles[`container_${type}`],
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.text, styles[`text_${type}`]]}>{text}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginVertical: 15,
    borderRadius: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  pressed: {
    opacity: 0.75,
  },
  gradient: {
    borderRadius: 25,
    paddingVertical: 20, // Increased padding for larger buttons
    paddingHorizontal: 30, // Increased padding for larger buttons
  },
  text: {
    fontSize: 20, // Increased font size
    color: 'white',
    fontWeight: 'bold',
    alignSelf: 'center',
    textTransform: 'uppercase',
  },
  container_PRIMARY: {
    backgroundColor: 'rgb(0, 150, 136)',
    marginVertical: 15,
    elevation: 5,
  },
  text_TERTIARY: {
    fontSize: 16, // Increased font size for tertiary button
    color: '#616871',
    fontWeight: 'bold',
  },
});

export default CustomButton;
