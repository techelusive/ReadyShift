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

const mssg = [
  {
    id: '1',
    title: 'Shift Confirmed',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/noti-bolt.png'),
  },
  {
    id: '2',
    title: 'New Shift Available',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/new-shift-icon.png'),
  },
  {
    id: '3',
    title: 'Reminder',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/reminder-icon.png'),
  },
  {
    id: '4',
    title: 'Shift Canceled',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/shift-cancel-icon.png'),
  },
  {
    id: '5',
    title: 'Weekly Earnings Summary',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/weekly-earnings.png'),
  },
  {
    id: '6',
    title: 'New Rating Recieved',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/new-rating.png'),
  },
  {
    id: '7',
    title: 'Shift Confirmed',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/noti-bolt.png'),
  },
  {
    id: '8',
    title: 'New Shift Available',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/new-shift-icon.png'),
  },
  {
    id: '9',
    title: 'Reminder',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/reminder-icon.png'),
  },
  {
    id: '10',
    title: 'Shift Canceled',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/shift-cancel-icon.png'),
  },
  {
    id: '11',
    title: 'Weekly Earnings Summary',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/weekly-earnings.png'),
  },
  {
    id: '12',
    title: 'New Rating Recieved',
    msg: 'Your shift at Swift Logistics starts at 2:00 PM today',
    time: 'just now',
    icon: require('../../assets/images/new-rating.png'),
  },
];

const Notifications = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* section 1 */}
        <View style={styles.headContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ion_caret-back.png')} />
          </TouchableOpacity>
          <Text style={styles.notify}>Notifications</Text>
        </View>

        <View
          style={{
            borderTopWidth: 1,
            borderColor: '#FFFFFF',
            marginHorizontal: '-15',
            marginVertical: 12,
          }}
        ></View>

        {/* scrollable sections */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 90, paddingTop: 10 }}
        >
          {/* section 2 */}
          <View style={styles.notiContainer}>
            {mssg.map(item => (
              <View key={item.id} style={styles.msgItem}>
                <Image source={item.icon} style={styles.msgIcon} />
                <View style={{ flex: 1 }}>
                  <View style={styles.topTitle}>
                    <Text style={styles.msgTitle}>{item.title}</Text>
                    <Text style={styles.msgTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.msg}>{item.msg}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default Notifications;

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
    gap: 150,
    alignItems: 'center',
    marginVertical: 28,
  },
  notify: {
    fontFamily: 'Lato',
    fontWeight: '700',
    fontSize: 24,
    color: '#FFFFFF',
  },
  topTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  msgItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#273142',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 12,
    // borderWidth: 1,
    // borderColor: 'red',
    height: 85,
    width: 550,
  },
  topTitle: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 4, // spacing between title and msg
  },
  msgTitle: {
    color: '#34A853',
    fontSize: 16,
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    flex: 1,
  },
  msgTime: {
    color: '#888888',
    fontSize: 12,
    fontFamily: 'Ubuntu',
  },
  msg: {
    color: '#B3B1B0',
    fontSize: 13,
    fontFamily: 'Ubuntu',
  },
  msgIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
    // marginTop: 4,
  },
  notiContainer: {
    gap: 12,
  },
});
