import { Image, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';

const Splash = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      //navigation.replace('Home');
      // navigation.replace('FirstTimeLogin');
      navigation.replace('Main', { screen: 'FirstTimeLogin' });
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/top-left-design.png')}
        style={styles.leftImg}
      />
      <Image
        style={styles.logo}
        source={require('../../assets/images/ReadyShift-logo.png')}
      />

      <Image
        style={styles.rightImg}
        source={require('../../assets/images/top-right.png')}
      />

      <Image
        style={styles.graphic}
        source={require('../../assets/images/Graphic_elements.png')}
      />
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222531',
  },
  logo: {
    // borderWidth: 1,
    // borderColor: 'red',
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginTop: 200,
  },
  rightImg: {
    // borderWidth: 1,
    // borderColor: 'red',
    alignSelf: 'flex-end',
  },
  graphic: {
    justifyContent: 'center',
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginTop: 20,
  },
});
