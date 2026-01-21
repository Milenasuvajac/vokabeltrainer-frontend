import React, {useContext} from 'react';
import {Button} from 'react-native';
import {UserContext} from '../../Global/User/User';
import CustomButton from '../CutomButtons/CustomButton';
import navigation from '../../screen/Navigation';

const SignOutButton = () => {
  const {signout} = useContext(UserContext);
  const {user, setUser} = useContext(UserContext);

  const onSignOutPress = () => {
    signout();
  };

  return (
    <CustomButton text="Sign out" onPress={onSignOutPress} type="TERYTARY" />
  );
};

export default SignOutButton;
