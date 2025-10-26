import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Login = () => {
  const [email, setEmail] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleAuthPage = () => {
    setIsSignup(!isSignup);
  };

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

        <Text style={styles.login}>{isSignup ? 'Sign Up' : 'Login'}</Text>

        <View style={styles.textItem}>
          <Text style={styles.welcome}>
            {isSignup ? 'Welcome!' : 'Welcome back!'}
          </Text>
          <Text style={styles.please}>
            {isSignup
              ? 'Please enter your Email or mobile to continue'
              : 'Please login to continue'}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Email or Phone"
          placeholderTextColor="#222531"
          value={email}
          onChangeText={text => setEmail(text)}
        />
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Otp')}
        >
          <Text style={styles.btnText}>{isSignup ? 'Sign Up' : 'Login'}</Text>
        </TouchableOpacity>

        <Text
          style={{
            color: '#ffffff',
            textAlign: 'center',
            marginTop: 15,
            marginBottom: 15,
            fontWeight: '400',
            fontFamily: 'Ubuntu',
            lineHeight: 40,
            fontSize: 15,
            fontStyle: 'normal',
          }}
        >
          Or{'\n'}Continue with Social Accounts
        </Text>

        <View style={styles.social}>
          <TouchableOpacity>
            <Image source={require('../../assets/images/google.png')} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={require('../../assets/images/facebook.png')} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image source={require('../../assets/images/apple.png')} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={handleAuthPage}>
          <Text style={styles.account}>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            {''}
            <Text style={styles.link}>{isSignup ? 'Login' : 'Create now'}</Text>
          </Text>
        </TouchableOpacity>

        <Image
          style={styles.graphic}
          source={require('../../assets/images/Graphic_elements.png')}
        />
      </View>
    </View>
  );
};

export default Login;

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
  input: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    height: 80,
    marginVertical: 30,
    paddingHorizontal: 30,
    paddingBottom: 38,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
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
  social: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    justifyContent: 'space-evenly',
    marginTop: -20,
  },
  account: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 13,
    lineHeight: 24,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  link: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: 'bold',
    fontSize: 13,
    lineHeight: 24,
    color: '#34A853',
  },
  graphic: {
    justifyContent: 'center',
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginTop: 50,
  },
});
