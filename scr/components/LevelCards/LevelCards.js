import React, {useContext} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {UserContext} from '../../Global/User/User';
import Icon from 'react-native-vector-icons/FontAwesome';
const LevelCard = ({level, onPress}) => {
  const {user} = useContext(UserContext);
  let userLevel = user?.level;
  const handlePress = () => {
    onPress(level);
  };
  if (userLevel < level.levelId) {
    return (
      <View
        style={{
          margin: 10,
          borderWidth: 1,
          borderColor: 'rgba(225,236,235,0.84)',
        }}>
        <Text
          style={{
            fontWeight: 'bold',
            fontSize: 70,
            textAlign: 'center',
            color: 'rgba(110,112,112,0.84)',
          }}>
          {level.levelName}
          <Icon name="lock" size={60} />
        </Text>
      </View>
    );
  } else {
    return (
      <TouchableOpacity onPress={handlePress}>
        <View
          style={{
            margin: 10,
            borderWidth: 1,
            height: 100,
            width: '80%',
            alignSelf: 'center',
            borderColor: 'rgba(225,236,235,0.84)',
            backgroundColor: 'rgba(144,206,246,0.84)',
          }}>
          <Text style={{fontWeight: 'bold', fontSize: 70, textAlign: 'center'}}>
            {level.levelName}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
};

export default LevelCard;
