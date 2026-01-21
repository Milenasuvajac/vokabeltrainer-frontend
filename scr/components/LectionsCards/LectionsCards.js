import React, {useContext} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {UserContext} from '../../Global/User/User';

const LessonCard = ({lection, onPress}) => {
  const {user, setUser} = useContext(UserContext);
  const handlePress = () => {
    onPress(lection);
  };
  return (
    <TouchableOpacity onPress={handlePress}>
      <View
        style={{
          margin: 10,
          borderWidth: 1,
        }}>
        <Image
          source={{uri: lection.picture, cache: 'only-if-cached'}}
          style={{width: '100%', height: 250, borderRadius: 30}}
        />
        <Text
          style={{
            fontWeight: 'bold',
            textAlign: 'center',
            color: 'rgb(200,232,253)',
            fontSize: 25,
          }}>
          {lection.lectionName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default LessonCard;
