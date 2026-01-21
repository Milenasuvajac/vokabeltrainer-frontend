import React, {useState} from 'react';
import {
  View,
  Text,
  useWindowDimensions,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import CustomInput from '../../components/CustomInput/CustomInput';
import CustomButton from '../../components/CutomButtons/CustomButton';
const image = {
  uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};
const NewPasswordScreen = props => {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  // @ts-ignore
  const onSignInPressed = () => {
    props.navigation.navigate('Sign In');
  };
  const onSignUpPressed = () => {
    props.navigation.navigate('Confirm Email');
  };
  const {height} = useWindowDimensions();
  return (
    <View style={styles.container}>
      <CustomInput
        placeholder="Enter your confirmation code"
        value={code}
        setValue={setCode}
      />
      <CustomInput
        placeholder="Password"
        value={password}
        setValue={setPassword}
        secureTextEntry
      />
      <CustomInput
        placeholder="Repeat password"
        value={password2}
        setValue={setPassword2}
        secureTextEntry
      />
      <CustomButton text="Submit" onPress={onSignUpPressed} type="PRIMARY" />
      <CustomButton
        text="Don't have an account? Create one"
        onPress={onSignUpPressed}
        type="TERITARY"
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',

    paddingHorizontal: 20,
    marginVertical: 15,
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
});
export default NewPasswordScreen;
