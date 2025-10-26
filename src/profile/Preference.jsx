import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import Search from '../components/Search';
import { useNavigation } from '@react-navigation/native';

const Preference = () => {
  const navigation = useNavigation();

  const [step, setStep] = useState(2);

  const handleProgress = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    }
  };
  const handleBackwards = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.step}>Step {step} of 4</Text>

        <View style={styles.textItem}>
          <Text style={styles.span1}>Preferences</Text>
          <Text style={styles.span2}>select the type of work you can do</Text>
        </View>

        {/* ✅ Progress Bar */}
        <ProgressBar step={step} />

        {/* search profession */}
        <Search />

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            handleProgress();
            navigation.navigate('Availability');
          }}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>

        <Text
          style={styles.back}
          onPress={() => {
            handleBackwards();
            navigation.goBack();
          }}
        >
          Back
        </Text>
      </View>
    </View>
  );
};

export default Preference;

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
  btn: {
    backgroundColor: '#34A853',
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  btnText: {
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 18,
    color: '#273142',
  },
  back: {
    color: '#FFFFFF',
    marginTop: 18,
    textAlign: 'center',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#FFFFFF',
    alignSelf: 'center',
  },
});
