import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

const statusData = [
  {
    id: '1',
    title: 'My Earnings',
    content: '$2,350',
    icon: require('../../assets/images/Money 1.png'),
  },
  {
    id: '2',
    title: 'Job Completed',
    content: '15 ',
    icon: require('../../assets/images/Briefcase 1.png'),
  },
  {
    id: '3',
    title: 'Working Hours',
    content: '120 Hours',
    icon: require('../../assets/images/time 1.png'),
  },
  {
    id: '4',
    title: 'Rating',
    content: '4.8 ★',
    icon: require('../../assets/images/rating-hand.png'),
  },
];

const Status = () => {
  return (
    <View>
      <View style={styles.boxContainer}>
        {statusData.map(card => (
          <View key={card.id} style={styles.card}>
            <View style={styles.left}>
              <Text style={styles.title}>{card.title}</Text>
              <Text style={styles.content}>{card.content}</Text>
            </View>
            <View style={styles.right}>
              <Image style={styles.icon} source={card.icon} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Status;

const styles = StyleSheet.create({
  boxContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    backgroundColor: '#273142',
    borderRadius: 14,
    padding: 15,
  },
  card: {
    width: '48%',
    backgroundColor: '#313D4F',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'column',
    flex: 1,
  },
  right: {
    marginLeft: 10,
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  title: {
    color: '#999999',
    fontSize: 14,
  },
  content: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 22,
  },
});
