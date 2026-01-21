import React from 'react';
import { View, TextInput, StyleSheet, Dimensions } from 'react-native';

const CustomInput = ({ value, setValue, placeholder, secureTextEntry }) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        style={styles.input}
        secureTextEntry={secureTextEntry}
        placeholderTextColor="#616871"
      />
    </View>
  );
};

const { width } = Dimensions.get('window');
const PADDING = 32;
const size = width - PADDING * 2;
const x = PADDING;
const y = 75;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    width: '100%',
    borderColor: 'rgba(236,225,233,0.84)',
    borderWidth: 1,
    borderRadius: 18,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    paddingHorizontal: 15,
    marginVertical: 10,
    opacity: 0.9,
  },
  input: {
    width: '100%',
    paddingVertical: 10,
    fontSize: 16,
    color: '#333',
  },
});

export default CustomInput;
