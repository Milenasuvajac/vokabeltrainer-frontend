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

const ConfirmEmailScreen = props => {
  const [code, setCode] = useState('');
  // @ts-ignore
  const onConfirmPressed = () => {
    console.warn('Confirm Email');
  };
  const onResendPressed = () => {
    console.warn('Resend Pressed');
  };
  const onSignUpPressed = () => {
    props.navigation.navigate('Sign Up');
  };
  const {height} = useWindowDimensions();
  return (
      <View style={styles.container}>
        <CustomButton
          text="Don't have an account? Create one"
          onPress={onSignUpPressed}
          type="TERITARY"
        />
        <CustomInput
          placeholder="Enter your confirmation code"
          value={code}
          setValue={setCode}
        />
        <CustomButton
          text="Confirm"
          onPress={onConfirmPressed}
          type="PRIMARY"
        />
        <CustomButton
          text="Resend code"
          onPress={onResendPressed}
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
    marginVertical: 45,
  },
});
export default ConfirmEmailScreen;
