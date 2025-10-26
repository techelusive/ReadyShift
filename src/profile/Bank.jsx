import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import React, { useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import { useNavigation } from '@react-navigation/native';

const Bank = () => {
  const navigation = useNavigation();
  const [step, setStep] = useState(4);

  const handleProgress = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.step}>Step {step} of 4</Text>

        <View style={styles.textItem}>
          <Text style={styles.span1}>Add Bank</Text>
          <Text style={styles.span2}>
            Add your bank accounts to receive earnings
          </Text>
        </View>

        <ProgressBar step={step} />

        <View>
          <TextInput
            style={styles.textInput}
            placeholder="Name of Bank"
            placeholderTextColor="#999999"
          />
          <TextInput
            style={styles.textInput}
            placeholder="Banking Name"
            placeholderTextColor="#999999"
          />
          <TextInput
            style={styles.textInput}
            placeholder="Account Number"
            placeholderTextColor="#999999"
          />
          <TextInput
            style={styles.textInput}
            placeholder="Social Security Number"
            placeholderTextColor="#999999"
          />

          {/* ✅ Upload Input with Icon on Right */}
          <View style={styles.inputWithIcon}>
            <TextInput
              style={[styles.textInput, { paddingRight: 50 }]} // space for icon
              placeholder="Upload a Government Issued ID (for security purpose)"
              placeholderTextColor="#999999"
            />
            <Image
              source={require('../../assets/images/upload-arrow.png')}
              style={styles.uploadIcon}
            />
          </View>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, styles.backBtn]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.btnText, { color: '#ffffff' }]}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.nextBtn]}
            onPress={() => {
              handleProgress();
              navigation.navigate('FirstTimeLogin');
            }}
          >
            <Text style={[styles.btnText, { color: '#273142' }]}>Next</Text>
          </TouchableOpacity>
        </View>

        <Text
          style={styles.skip}
          onPress={() => navigation.navigate('FirstTimeLogin')}
        >
          Skip this part for now
        </Text>
      </View>
    </View>
  );
};

export default Bank;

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
    fontSize: 22,
    color: '#34A853',
  },
  textItem: {
    marginVertical: 15,
  },
  span1: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 45,
    textAlign: 'left',
  },
  span2: {
    fontFamily: 'Ubuntu',
    fontWeight: '500',
    fontSize: 20,
    textAlign: 'left',
    color: '#ffffff',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    height: 80,
    marginVertical: 12,
    paddingHorizontal: 30,
    paddingBottom: 38,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    color: '#ffffff',
  },
  inputWithIcon: {
    position: 'relative',
    justifyContent: 'center',
  },
  uploadIcon: {
    position: 'absolute',
    right: 20,
    width: 24,
    height: 24,
    tintColor: '#34A853',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  btn: {
    flex: 0.48,
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    backgroundColor: '#999999',
    borderWidth: 2,
    borderColor: '#999999',
  },
  nextBtn: {
    backgroundColor: '#34A853',
  },
  btnText: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 18,
  },
  skip: {
    textAlign: 'center',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
    color: '#34A853',
    marginVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#34A853',
    alignSelf: 'center',
  },
});
