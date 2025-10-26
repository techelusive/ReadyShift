import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import ToggleSwitch from '../components/ToggleShift';
import UpcomingShifts from '../components/UpcomingShifts';
import CompletedShifts from '../components/CompletedShifts';
import AppliedShifts from '../components/AppliedShifts';

const Shifts = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* header */}
        <View style={styles.header}>
          <View style={styles.leftSide}>
            <Image
              style={styles.userProfile}
              source={require('../../assets/images/user photo.png')}
              alt="user-photo"
            />
            <View style={styles.userText}>
              <Text style={styles.hello}>Hello,</Text>
              <Text style={styles.username}>John D.</Text>
            </View>
          </View>
          <View style={styles.rightSide}>
            <Image source={require('../../assets/images/Line 1.png')} />
            <TouchableOpacity
              onPress={() => navigation.navigate('SearchPosts')}
            >
              <Image source={require('../../assets/images/search-icon.png')} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Notification')}
            >
              <Image
                source={require('../../assets/images/notification-icon.png')}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* shift toggle */}
        <View style={styles.shiftBar}>
          <Text style={styles.shift}>Ready For Shift</Text>
          <ToggleSwitch />
        </View>

        {/* scrolling */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 180 }}
        >
          {/* upcoming shifts */}
          <UpcomingShifts />

          {/* Completed Shifts */}
          <CompletedShifts />

          {/* Applied Shifts */}
          <AppliedShifts />
        </ScrollView>
      </View>
    </View>
  );
};

export default Shifts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222531',
  },
  itemContainer: {
    marginHorizontal: 15,
    marginVertical: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSide: {
    flexDirection: 'row',
    gap: 8,
  },
  hello: {
    color: '#FFFFFF',
    fontFamily: 'Lato',
    fontWeight: '400',
  },
  userText: {
    gap: 2,
    marginVertical: 12,
  },
  rightSide: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 10,
    marginVertical: 24,
  },
  username: {
    color: '#FFFFFF',
    fontFamily: 'Lato',
    fontWeight: '800',
    fontSize: 24,
  },
  userProfile: {
    width: 70,
    height: 80,
    resizeMode: 'contain',
  },
  shift: {
    fontFamily: 'Lato',
    fontWeight: '700',
    fontSize: 24,
    fontStyle: 'italic',
    alignContent: 'center',
    color: '#FFFFFF',
  },
  shiftBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#FFFFFF',
    justifyContent: 'space-between',
    marginVertical: 24,
    paddingVertical: 24,
    marginHorizontal: -15,
    paddingHorizontal: 15,
  },
});
