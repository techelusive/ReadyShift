import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import ProgressBar from '../components/ProgressBar';
import { useNavigation } from '@react-navigation/native';

const Profile = () => {
  const navigation = useNavigation();

  const [checked, setChecked] = useState(null);
  const [agree, setAgree] = useState(null);
  const [step, setStep] = useState(1);

  const handleProgress = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    } else {
      console.log('Steps completed');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.step}>Step {step} of 4</Text>

        <View style={styles.textItem}>
          <Text style={styles.span1}>Profile Creation</Text>
          <Text style={styles.span2}>complete creating your profile</Text>
        </View>

        {/* ✅ Progress Bar */}
        <ProgressBar step={step} />

        <View style={styles.loginForm}>
          <View styles={styles.profileContainer}>
            <Image source={require('../../assets/images/profile-image.png')} />
            <TouchableOpacity style={styles.profileCamera}>
              <Image
                style={{
                  backgroundColor: '#34A853',
                }}
                source={require('../../assets/images/profile-camera.png')}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.profileDetail}>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#FFFFFF"
            />
            <TextInput
              style={styles.input}
              placeholder="Date of Birth"
              placeholderTextColor="#FFFFFF"
            />
          </View>
          <View style={styles.genderContainer}>
            <Text style={styles.gender}>Gender</Text>
            {/* radio button toggle */}
            <View style={styles.genderOptions}>
              {['Male', 'Female', 'Others'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={styles.genderOption}
                  onPress={() => setChecked(option)}
                >
                  <MaterialIcons
                    name={
                      checked === option
                        ? 'radio-button-checked'
                        : 'radio-button-unchecked'
                    }
                    size={24}
                    color={checked === option ? '#34A853' : '#B3B1B0'}
                  />
                  <Text
                    style={[
                      styles.genderLabel,
                      checked === option && styles.genderLabelSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <TextInput
            style={styles.bio}
            placeholder="Add a brief bio"
            placeholderTextColor="#FFFFFF"
          />

          <TouchableOpacity
            style={styles.termsContainer}
            onPress={() => setAgree(!agree)}
          >
            <MaterialIcons
              name={agree ? 'check-box' : 'check-box-outline-blank'}
              size={24}
              color={agree ? '#34A853' : '#B3B1B0'}
            />
            <Text style={styles.terms}>
              I agree to {''}
              <Text style={styles.link}>terms and conditions {''}</Text>
              <Text>and {''}</Text>
              <Text style={styles.link}>privacy policy</Text>
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            handleProgress();
            navigation.navigate('Preference');
          }}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222531',
  },
  itemContainer: {
    marginHorizontal: 15,
    marginVertical: 35,
  },
  step: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: 'bold',
    fontSize: 22,
    color: '#34A853',
  },
  textItem: {
    marginVertical: 15,
  },
  span1: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 45,
    textAlign: 'left',
    textDecorationColor: '#ffffff',
  },
  span2: {
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '500',
    fontSize: 20,
    textAlign: 'left',
    color: '#ffffff',
  },
  loginForm: {},
  profileCamera: {
    paddingLeft: 8,
    paddingTop: 8,
    paddingRight: 8,
    paddingBottom: 8,
    marginRight: 483,
    marginLeft: 55,
    marginTop: -35,
    borderRadius: '50%',
    backgroundColor: '#34A853',
  },
  profileDetail: {
    marginTop: 30,
    gap: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    height: 80,
    // marginVertical: 30,
    paddingHorizontal: 30,
    paddingBottom: 38,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
  },
  genderContainer: {
    marginTop: 20,
  },
  gender: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: '500',
    color: '#FFFFFF',
  },
  genderOptions: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 20,
  },

  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  genderLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 8,
    fontFamily: 'Ubuntu',
    fontWeight: '500',
  },
  genderLabelSelected: {
    color: '#34A853',
    fontWeight: '700',
  },
  bio: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    height: 100,
    marginTop: 30,
    paddingHorizontal: 30,
    paddingBottom: 54,
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 12,
  },
  terms: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0,
    textAlign: 'left',
    //marginHorizontal: 10,
    marginVertical: 20,
    flexShrink: 1,
  },
  link: {
    // color: '#32CD32',
    textDecorationLine: 'underline',
    fontFamily: 'Ubuntu',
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
});
