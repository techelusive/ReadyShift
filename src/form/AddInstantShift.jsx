import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import Search from '../components/Search';
import CalendarModal from '../components/CalendarModal';

const AddInstantShift = ({ navigation }) => {
  const [job, setJob] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [openCalendar, setOpenCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* Header */}
        <View style={styles.headContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ion_caret-back.png')} />
          </TouchableOpacity>
          <Text style={styles.notify}>Add Instant Shift</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Job Title Input */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Job Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter here"
            placeholderTextColor="#999999"
            value={job}
            onChangeText={text => setJob(text)}
          />
        </View>

        {/* Search Job */}
        <View style={styles.searchJob}>
          <Search />
        </View>

        {/* Job Description Input */}
        <View style={styles.jobInputWrapper}>
          <Text style={styles.jobInputLabel}>Job Description</Text>
          <TextInput
            style={styles.jobInput}
            placeholder="Enter here"
            placeholderTextColor="#999999"
            value={jobDescription}
            onChangeText={text => setJobDescription(text)}
            multiline={true}
            maxLength={250}
            textAlignVertical="top"
            scrollEnabled={true}
          />
        </View>

        {/* Calendar Input */}
        <View style={styles.inputWrapper}>
          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={() => setOpenCalendar(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.inputLabel}>Date</Text>
            <TextInput
              style={styles.input}
              placeholder="23 March 2025"
              placeholderTextColor="#FFFFFF"
              value={selectedDate}
              editable={false} // only pick from calendar
            />
            <Image
              style={styles.calendar}
              source={require('../../assets/images/calendar.png')}
            />
          </TouchableOpacity>

          {/* Calendar Modal */}
          <CalendarModal
            visible={openCalendar}
            onClose={() => setOpenCalendar(false)}
            onSelectDate={date => {
              setSelectedDate(date);
              setOpenCalendar(false);
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default AddInstantShift;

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
    alignItems: 'center',
    //justifyContent: 'space-between',
    gap: 180,
    marginVertical: 28,
  },
  notify: {
    fontFamily: 'Lato',
    fontWeight: '700',
    fontSize: 24,
    color: '#FFFFFF',
  },
  divider: {
    borderTopWidth: 1,
    borderColor: '#FFFFFF',
    marginVertical: 12,
  },
  inputWrapper: {
    position: 'relative',
    marginTop: 20,
  },
  jobInputWrapper: {
    position: 'relative',
    marginTop: 20,
  },
  inputLabel: {
    position: 'absolute',
    left: 16,
    top: 8,
    fontSize: 14,
    color: '#999999',
    fontWeight: '700',
    zIndex: 1,
  },
  jobInputLabel: {
    position: 'absolute',
    left: 16,
    top: 8,
    fontSize: 14,
    color: '#999999',
    fontWeight: '700',
    zIndex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    height: 74,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 18,
    color: '#FFFFFF',
    fontSize: 18,
  },
  jobInput: {
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 28,
    paddingBottom: 12,
    color: '#FFFFFF',
    fontSize: 18,
    height: 150,
    textAlignVertical: 'top',
  },
  searchJob: {
    marginVertical: 20,
    marginHorizontal: 10,
  },
  calendar: {
    position: 'absolute',
    right: 16,
    top: 28,
    width: 24,
    height: 24,
  },
});
