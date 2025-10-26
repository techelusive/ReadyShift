import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import ToggleSwitch from '../components/ToggleShift';
import { useNavigation } from '@react-navigation/native';

// Radio icons (replace with your actual image paths)
const selectedRadio = require('../../assets/images/formkit_radio-selected.png');
const unselectedRadio = require('../../assets/images/radio-unselected.png');

const professions = [
  { id: '1', profession: 'Certified Nursing Assistant (CNA)' },
  { id: '2', profession: 'Licensed Practical Nurse (LPN)' },
  { id: '3', profession: 'Registered Nurse' },
  { id: '4', profession: 'Medication Aid / Tech' },
  { id: '5', profession: 'Director of Nursing' },
  { id: '6', profession: 'Assistant Director of Nursing' },
  { id: '7', profession: 'Unit Manager / Floor Nurse' },
  { id: '8', profession: 'Charge Nurse' },
];

const timePeriod = [
  { id: '1', time: '1 day' },
  { id: '2', time: '2-5 days' },
  { id: '3', time: '5-15 days' },
  { id: '4', time: 'more than 15 days' },
];

const GetInstantWork = () => {
  const navigation = useNavigation();

  const [selectedProfessions, setSelectedProfessions] = useState([]);
  const [selectTime, setSelectTime] = useState([]);

  const toggleSelection = id => {
    setSelectedProfessions(prevSelected =>
      prevSelected.includes(id)
        ? prevSelected.filter(itemId => itemId !== id)
        : [...prevSelected, id],
    );
  };
  const oneToggleSelect = () => {
    // setSelectTime(!selectTime);
  };

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* section 1 */}
        <View style={styles.headContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ion_caret-back.png')} />
          </TouchableOpacity>
          <Text style={styles.shift}>ReadyShift</Text>
        </View>

        <View
          style={{
            borderTopWidth: 1,
            borderColor: '#FFFFFF',
            marginHorizontal: '-15',
            marginVertical: 12,
          }}
        ></View>

        <View style={styles.section1}>
          <Text style={styles.get}>Get Instant Work</Text>
          <Text style={styles.offers}>
            Get work offers without the long negotiation
          </Text>
          <Text style={styles.process}>process.</Text>

          <View>
            <TextInput
              style={styles.input}
              placeholder="Offer hourly wage"
              placeholderTextColor="#999999"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.toggle}>
            <ToggleSwitch />
            <Text style={{ color: '#FFFFFF' }}>
              Auto accept offers at this rate available
            </Text>
          </View>
        </View>

        <View
          style={{
            borderTopWidth: 0.7,
            borderColor: '#999999',
            marginVertical: 12,
          }}
        ></View>

        {/* section 2 */}
        <View>
          <Text style={styles.selectTitle}>Select some preferred jobs</Text>
          {professions.map(item => {
            const isSelected = selectedProfessions.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.radioContainer}
                onPress={() => toggleSelection(item.id)}
              >
                <Image
                  source={isSelected ? selectedRadio : unselectedRadio}
                  style={styles.radioIcon}
                />
                <Text
                  style={[
                    styles.radioText,
                    { color: isSelected ? '#34A853' : '#B3B1B0' },
                  ]}
                >
                  {item.profession}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View
          style={{
            borderTopWidth: 0.7,
            borderColor: '#999999',
            marginVertical: 12,
          }}
        ></View>

        {/* section 3 */}
        <View>
          <Text style={styles.selectTitle}>Select Time Period</Text>

          <View style={styles.timeRowWrapper}>
            {timePeriod.map((time, index) => (
              <TouchableOpacity
                key={time.id}
                style={styles.timeOption}
                onPress={() => setSelectTime(time.id)}
              >
                <Image
                  source={
                    selectTime === time.id ? selectedRadio : unselectedRadio
                  }
                  style={styles.radioIcon}
                />
                <Text
                  style={[
                    styles.radioText,
                    { color: selectTime === time.id ? '#34A853' : '#B3B1B0' },
                  ]}
                >
                  {time.time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View
          style={{
            borderTopWidth: 0.7,
            borderColor: '#999999',
            marginVertical: 12,
          }}
        ></View>

        {/* section 4 button */}
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Turn ON ReadyShift</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GetInstantWork;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222531',
  },
  itemContainer: {
    marginHorizontal: 15,
    marginVertical: 35,
  },
  headContainer: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    gap: 190,
    alignItems: 'center',
    marginVertical: 28,
  },
  shift: {
    fontFamily: 'Lato',
    fontWeight: '700',
    fontSize: 24,
    color: '#FFFFFF',
  },
  section1: {},
  input: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    height: 80,
    marginTop: 30,
    paddingHorizontal: 30,
    paddingBottom: 38,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
  },
  get: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 32,
  },
  offers: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontSize: 20,
  },
  process: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontSize: 20,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginVertical: 12,
  },
  selectTitle: {
    color: '#999999',
    fontSize: 14,
    fontFamily: 'Ubuntu',
    fontWeight: '500',
    marginBottom: 10,
  },
  radioContainer: {
    // borderColor: 'red',
    // borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radioIcon: {
    width: 15,
    height: 15,
    marginRight: 10,
  },
  radioText: {
    fontFamily: 'Ubuntu',
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 15,
    letterSpacing: -0.3,
  },
  timeRowWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    columnGap: 12,
  },
  timeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
  },
  btn: {
    backgroundColor: '#34A853',
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  btnText: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
  },
});
