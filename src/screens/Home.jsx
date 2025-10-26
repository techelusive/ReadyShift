import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React from 'react';

const Home = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Image
          source={require('../../assets/images/top-left-design.png')}
          style={styles.leftImg}
        />
        <Image source={require('../../assets/images/top-right.png')} />
      </View>
      <Image
        style={styles.logo}
        source={require('../../assets/images/ReadyShift-logo.png')}
      />
      <View style={styles.centerContainer}>
        <Text style={styles.txt1}>Opportunities start here</Text>
        <Text style={styles.txt2}>Whether you're hiring or working</Text>
      </View>
      <View style={styles.jobLogo}>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Image
            style={styles.working}
            source={require('../../assets/images/working-logo.png')}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Image
            style={styles.hiring}
            source={require('../../assets/images/hiring-logo.png')}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.terms}>
        By continuing, you confirm that you have read and {''}
        <Text>accept our {''}</Text>
        <Text style={styles.link}>Terms {''}</Text>
        <Text>and {''}</Text>
        <Text style={styles.link}>Privacy Policy</Text>
      </Text>

      <Image
        style={styles.graphic}
        source={require('../../assets/images/Graphic_elements.png')}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // width: '100%',
    // height: '100%',
    backgroundColor: '#222531',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftImg: {
    marginTop: -38,
  },
  logo: {
    justifyContent: 'center',
    // borderWidth: 1,
    // borderColor: 'red',
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginTop: -60,
  },
  centerContainer: {
    // borderWidth: 1,
    // borderColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  txt1: {
    fontFamily: 'Ubuntu',
    fontWeight: '700', // Bold
    fontSize: 40,
    lineHeight: 50,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#FFFFFF',
    // marginTop: 30,
  },
  txt2: {
    fontFamily: 'Ubuntu',
    fontWeight: '400', // Regular
    fontSize: 25,
    lineHeight: 50,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#FFFFFF',
    marginTop: 5,
  },
  jobLogo: {
    // borderWidth: 1,
    // borderColor: "red",
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    justifyContent: 'space-evenly',
    width: '100%',
    height: 200,
    paddingHorizontal: 25,
  },
  working: {
    // borderWidth: 1,
    // borderColor: "red",
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginRight: 10,
  },
  hiring: {
    // borderWidth: 1,
    // borderColor: "red",
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  terms: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    textAlign: 'center',
    marginHorizontal: 140,
    marginVertical: 20,
  },
  link: {
    color: '#32CD32',
    textDecorationLine: 'underline',
    fontFamily: 'Ubuntu',
  },
  graphic: {
    justifyContent: 'center',
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginTop: 35,
  },
});
