import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import MaterialIcons from '@react-native-vector-icons/material-icons';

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

const Search = () => {
  const [searchText, setSearchText] = useState('');
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState([]);

  const handleToggle = () => {
    setOpen(!open);
  };

  const toggleCheckbox = id => {
    setChecked(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  // Get profession name by id for chips display
  const getProfessionName = id => {
    const found = professions.find(item => item.id === id);
    return found ? found.profession : '';
  };

  return (
    <View>
      <Text style={styles.title}>Health Care</Text>
      {/* search bar */}
      <View style={styles.inputWrapper}>
        <TextInput
          onPressIn={handleToggle} // onPressIn
          style={styles.input}
          placeholder={open ? 'Search Category' : 'Select & search Category'}
          placeholderTextColor="#999999"
          value={searchText}
          onChangeText={text => setSearchText(text)}
          numberOfLines={2}
          maxLength={30}
        />
        <TouchableOpacity onPress={handleToggle}>
          <Image
            style={styles.icon}
            source={
              open
                ? require('../../assets/images/dropdown-icon.png')
                : require('../../assets/images/dropup-icon.png')
            }
          />
        </TouchableOpacity>
      </View>

      {/* Chips  */}
      {checked.length > 0 && (
        <View style={styles.chipsContainer}>
          {checked.map(id => (
            <View key={id} style={styles.chip}>
              <Text style={styles.chipText}>{getProfessionName(id)}</Text>
              <TouchableOpacity onPress={() => toggleCheckbox(id)}>
                <MaterialIcons name="close" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* jobs lists */}
      {open && (
        <View style={styles.jobList}>
          {professions
            .filter(job =>
              job.profession.toLowerCase().includes(searchText.toLowerCase()),
            )
            .map(job => (
              <View key={job.id} style={styles.jobItem}>
                <Text style={styles.jobText}>{job.profession}</Text>
                <TouchableOpacity onPress={() => toggleCheckbox(job.id)}>
                  <MaterialIcons
                    name={
                      checked.includes(job.id)
                        ? 'check-box'
                        : 'check-box-outline-blank'
                    }
                    size={24}
                    color={checked.includes(job.id) ? '#34A853' : '#B3B1B0'}
                  />
                </TouchableOpacity>
              </View>
            ))}
        </View>
      )}
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'Ubuntu',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 50,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    paddingHorizontal: 10,
  },
  icon: {
    width: 18,
    height: 12,
    marginLeft: 10,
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
  jobList: {
    borderRadius: 16,
    backgroundColor: '#273142',
    marginTop: 12,
    borderColor: '#273142',
    borderWidth: 1,
  },
  jobItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#313D4F',
  },
  jobText: {
    fontSize: 16,
    color: '#9CA3AF',
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    flex: 1,
  },
});
