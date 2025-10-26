import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import React from 'react';
import Posts from '../components/Posts';
import { useNavigation } from '@react-navigation/native';

const SearchPosts = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* Section 1 */}
        <View style={styles.headContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ion_caret-back.png')} />
          </TouchableOpacity>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Search for work and more..."
              placeholderTextColor="#999999"
            />
            <Image
              source={require('../../assets/images/search-icon.png')}
              style={styles.searchIcon}
            />
          </View>
        </View>

        <View
          style={{
            borderTopWidth: 1,
            borderColor: '#FFFFFF',
            marginHorizontal: '-15',
            marginVertical: 12,
          }}
        ></View>

        {/* section 2 */}
        <Text style={styles.results}>Search Results</Text>
        <Posts />
      </View>
    </View>
  );
};

export default SearchPosts;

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
    gap: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: 28,
  },
  inputContainer: {
    position: 'relative',
    width: '90%',
    justifyContent: 'center',
  },
  input: {
    height: 66,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#313D4F',
    backgroundColor: '#273142',
    paddingHorizontal: 16,
    paddingRight: 50, // give space for the icon
    fontSize: 22,
    color: '#FFFFFF',
  },
  searchIcon: {
    position: 'absolute',
    right: 16,
    width: 24,
    height: 24,
    tintColor: '#999999',
  },
  results: {
    fontFamily: 'Ubuntu',
    fontStyle: 'normal',
    fontWeight: '700',
    color: '#FFFFFF',
    fontSize: 24,
  },
});
