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
import LanguagesDropDown from '../../components/LanguagesDropDown';
import AsyncStorage from '@react-native-async-storage/async-storage';
const image = {
  uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};
const SignUpScreen = props => {
  const [email, setEmail] = useState('');
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [nativeLang, setNativeLang] = useState('');
  const [errors, setErrors] = useState({});
  // @ts-ignore

  const validateForm = () => {
    if (!email) {
      errors.email = 'E-Mail is required';
    }
    if (!firstname) {
      errors.firstname = 'Firstname is required';
    }
    if (!lastname) {
      errors.firstname = 'Lastname is required';
    }
    if (!password) {
      errors.password = 'Password is required';
    }
    if (!password2) {
      errors.password2 = 'Repeat your password';
    }
    if (password != password2) {
      errors.password2 = 'Passwords do not match';
    }

    setErrors(errors);

    return Object.keys(errors).length === 0;
  };
  const onSignInPressed = () => {
    props.navigation.navigate('Sign In');
  };
  const onSignUpPressed = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      const response = await fetch('http://10.0.2.2:8080/register', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
          firstname: firstname,
          lastname: lastname,
          nativeLang: nativeLang,
        }),
      });
      setEmail('');
      setPassword('');
      setErrors({});
      let jsonResponse = await response.json();
      console.log(jsonResponse);

      /*      if (jsonResponse.message === 'Post Created 1 ') {
        alert('Congratulations, your account has been successfully created.');
        props.navigation.navigate('Confirm Email');*/
      if (jsonResponse.token) {
        alert('Congratulations, your account has been successfully created.');
        props.navigation.navigate('Confirm Email');
      } else {
        alert(jsonResponse.message);
      }
    } catch (error) {
      console.warn(error);
    }
  };
  const {height} = useWindowDimensions();
  return (
    <View style={styles.container}>
      <CustomInput placeholder="Email" value={email} setValue={setEmail} />
      {errors.email ? (
        <Text style={styles.errorText}>{errors.email}</Text>
      ) : null}
      <CustomInput
        placeholder="Firstname"
        value={firstname}
        setValue={setFirstName}
      />
      {errors.firstname ? (
        <Text style={styles.errorText}>{errors.firstname}</Text>
      ) : null}
      <CustomInput
        placeholder="Lastname"
        value={lastname}
        setValue={setLastName}
      />
      {errors.lastname ? (
        <Text style={styles.errorText}>{errors.lastname}</Text>
      ) : null}
      <CustomInput
        placeholder="Password"
        value={password}
        setValue={setPassword}
        secureTextEntry
      />
      {errors.password ? (
        <Text style={styles.errorText}>{errors.password}</Text>
      ) : null}
      <CustomInput
        placeholder="Repeat password"
        value={password2}
        setValue={setPassword2}
        secureTextEntry
      />
      {errors.password2 ? (
        <Text style={styles.errorText}>{errors.password2}</Text>
      ) : null}
      <LanguagesDropDown value={nativeLang} setValue={setNativeLang} />
      <CustomButton
        text="Create an account"
        onPress={onSignUpPressed}
        type="PRIMARY"
      />
      <CustomButton
        text="You already an account? Sing In"
        onPress={onSignInPressed}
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
export default SignUpScreen;
