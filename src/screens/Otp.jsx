import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Otp = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            style={styles.leftIcon}
            // name="arrow-circle-left"
            source={require('../../assets/images/Arrow Circle.png')}
            size={36}
            color="#34A853"
          />
        </TouchableOpacity>

        <Text style={styles.login}>OTP</Text>

        <View style={styles.textItem}>
          <Text style={styles.welcome}>Enter here</Text>
          <Text style={styles.please}>OTP recieved on user@gmail.com</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="1"
            placeholderTextColor="#FFFFFF"
          />
          <TextInput
            style={styles.input}
            placeholder="2"
            placeholderTextColor="#FFFFFF"
          />
          <TextInput
            style={styles.input}
            placeholder="3"
            placeholderTextColor="#FFFFFF"
          />
          <TextInput
            style={styles.input}
            placeholder="4"
            placeholderTextColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.btnText}>Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Resend OTP</Text>
        </TouchableOpacity>

        <Image
          style={styles.graphic}
          source={require('../../assets/images/Graphic_elements.png')}
        />
      </View>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222531',
  },
  itemContainer: {
    marginHorizontal: 15,
    marginVertical: 35,
  },
  login: {
    // borderWidth: 2,
    // borderColor: 'red',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: 45,
    marginVertical: 25,
    textAlign: 'left',
    color: '#ffffff',
  },
  welcome: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 45,
    textAlign: 'left',
    textDecorationColor: '#ffffff',
  },
  please: {
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: 18,
    textAlign: 'left',
    color: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  input: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    width: 85,
    height: 70,
    marginVertical: 30,
    // paddingHorizontal: 30,
    // paddingBottom: 38,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  btn: {
    backgroundColor: '#34A853',
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 18,
    color: '#273142',
  },
  link: {
    flexDirection: 'row',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: 'bold',
    fontSize: 13,
    lineHeight: 24,
    color: '#34A853',
    textAlign: 'center',
    marginVertical: 12,
  },
  graphic: {
    justifyContent: 'center',
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginTop: 233,
  },
});
