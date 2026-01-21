import React, {useContext, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import CustomInput from '../../components/CustomInput/CustomInput';
import CustomButton from '../../components/CutomButtons/CustomButton';
import {UserContext} from '../../Global/User/User';
import AsyncStorage from '@react-native-async-storage/async-storage';

const image = {
  uri: 'https://images.unsplash.com/photo-1515098329374-20633b5628d0?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};

const SignInScreen = props => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const {user, setUser} = useContext(UserContext);
  const [loading, setLoading] = useState(true);

  const getCurrentUser = async () => {
    const data = await AsyncStorage.getItem('userStorage');

    if (data) {
      const currentUser = JSON.parse(data);
      setUser(currentUser);
    }
    setLoading(false);
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'E-Mail is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSignInPressed = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      const response = await fetch('http://10.0.2.2:8080/signIn', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });
      setEmail('');
      setPassword('');
      setErrors({});
      let jsonUser = await response.json();
      if (jsonUser.firstname) {
        setUser(jsonUser);
        await AsyncStorage.setItem('userStorage', JSON.stringify(jsonUser));
      } else {
        alert(jsonUser.message);
      }
    } catch (error) {
      console.warn(error);
    }
  };

  const onForgotPasswordPressed = () => {
    props.navigation.navigate('Forgot Password');
  };

  const onSignUpPressed = () => {
    props.navigation.navigate('Sign Up');
  };

  const {height} = useWindowDimensions();
  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ImageBackground source={image} resizeMode="cover" style={styles.image}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={styles.innerContainer}>
            <Text style={styles.sectionTitle}>Welcome Back</Text>
            <CustomInput
              placeholder="E-Mail"
              value={email}
              setValue={setEmail}
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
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
            <CustomButton
              text="Sign In"
              onPress={onSignInPressed}
              type="PRIMARY"
            />
            <CustomButton
              text="Forgot password?"
              onPress={onForgotPasswordPressed}
              type="TERTIARY"
            />
            <CustomButton
              text="Don't have an account?"
              onPress={onSignUpPressed}
              type="TERTIARY"
            />
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  innerContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    alignSelf: 'center',
    marginBottom: 30,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
});

export default SignInScreen;
