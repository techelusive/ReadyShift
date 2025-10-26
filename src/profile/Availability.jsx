import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import { useNavigation } from '@react-navigation/native';

const weekdays = [
  { id: '1', day: 'Monday' },
  { id: '2', day: 'Tuesday' },
  { id: '3', day: 'Wednesday' },
  { id: '4', day: 'Thursday' },
  { id: '5', day: 'Friday' },
  { id: '6', day: 'Saturday' },
  { id: '7', day: 'Sunday' },
];

const Availability = () => {
  const navigation = useNavigation();
  const [step, setStep] = useState(3);
  const [selectedDays, setSelectedDays] = useState([]);

  const handleProgress = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    }
  };

  const toggleDay = day => {
    // Check if the day is already selected
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.step}>Step {step} of 4</Text>

        <View style={styles.textItem}>
          <Text style={styles.span1}>Select Availability</Text>
          <Text style={styles.span2}>Add your preferable workhours</Text>
        </View>

        <ProgressBar step={step} />

        {/* ✅ Weekday Chips */}
        <View style={styles.chipsContainer}>
          {weekdays.map(({ id, day }) => (
            <TouchableOpacity
              key={id}
              style={[
                styles.chip,
                {
                  backgroundColor: selectedDays.includes(day)
                    ? '#34A853'
                    : '#999999',
                },
              ]}
              onPress={() => toggleDay(day)}
            >
              <Text style={styles.chipText}>{day}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Back and Next buttons */}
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
              navigation.navigate('Bank');
            }}
          >
            <Text style={[styles.btnText, { color: '#273142' }]}>Next</Text>
          </TouchableOpacity>
        </View>

        {/* Skip */}
        <Text style={styles.skip} onPress={() => navigation.navigate('Bank')}>
          Skip this part for now
        </Text>
      </View>
    </View>
  );
};

export default Availability;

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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 12,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    backgroundColor: '#34A853',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    color: '#fff',
    marginRight: 6,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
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
    marginVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#34A853',
    alignSelf: 'center',
  },
});
