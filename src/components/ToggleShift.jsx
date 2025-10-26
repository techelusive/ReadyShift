// import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
// import React, { useState } from 'react';

// const ToggleShift = () => {
//   const [isEnabled, setIsEnabled] = useState(false);
//   const toggleSwitch = () => {
//     setIsEnabled(prevState => !prevState);
//   };
//   return (
//     <View style={styles.container}>
//       <View style={styles.button}>
//         <TouchableOpacity onPress={toggleSwitch}>
//           <Text>{isEnabled ? 'ON' : 'OFF'}</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default ToggleShift;

// const styles = StyleSheet.create({
//   container: {
//     borderWidth: 1,
//     borderColor: 'red',
//     backgroundColor: '#999999',
//     borderRadius: 25,
//     alignContent: 'flex-end',
//     width: '15%',
//     height: '25%',
//     alignSelf: 'flex-end',
//   },
//   button: {
//     backgroundColor: '#34A853',
//     width: '40%',
//     height: '100%',
//     borderRadius: 50,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
} from 'react-native';

const ToggleSwitch = () => {
  const navigation = useNavigation();

  const [isEnabled, setIsEnabled] = useState(false);
  const translateX = useState(new Animated.Value(0))[0];

  const toggleSwitch = () => {
    const toValue = isEnabled ? 0 : 26; // amount to move the circle

    Animated.timing(translateX, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();

    setIsEnabled(!isEnabled);
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        toggleSwitch();
        navigation.navigate('GetInstantWork');
      }}
    >
      <View style={[styles.switchContainer, isEnabled && styles.switchOn]}>
        <Animated.View
          style={[
            styles.knob,
            {
              transform: [{ translateX }],
              backgroundColor: isEnabled ? '#fff' : '#999',
            },
          ]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ToggleSwitch;

const styles = StyleSheet.create({
  switchContainer: {
    width: 60,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    padding: 2,
  },
  switchOn: {
    backgroundColor: '#34A853',
  },
  knob: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
});

{
  /* <Switch
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
        onValueChange={toggleSwitch}
        value={isEnabled} 
      /> */
}
