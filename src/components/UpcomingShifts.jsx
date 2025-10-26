import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

// Mock data
const cardsData = [
  {
    id: '1',
    time: '2:00 PM - 10:00 PM (Today)',
    title: 'Looking for LPN',
    country: 'Dallas, TX',
    sponsored: 'Powered with ReadyShift',
    earning: '$18/hour',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'), // replace with your local image
  },
  {
    id: '2',
    time: '2:00 PM - 10:00 PM (Tomorrow)',
    title: 'Need a Treatment Nurse',
    country: 'Dallas, TX',
    sponsored: 'Powered with ReadyShift',
    earning: '$18/hour',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'),
  },
];

const UpcomingShifts = () => {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>UPCOMING SHIFTS</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Cards */}
        <View style={styles.cardContainer}>
          {cardsData.map(card => (
            <View key={card.id} style={styles.cardItem}>
              {/* Time */}
              <Text style={styles.cardTime}>{card.time}</Text>

              {/* Title + Country */}
              <View style={styles.middleContainer}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardCountry}>{card.country}</Text>
              </View>

              {/* Powered & Earnings */}
              <View style={styles.bottomContainer}>
                <View style={styles.poweredContainer}>
                  <Text style={styles.poweredText}>Powered with</Text>
                  <Text style={styles.readyShiftText}>ReadyShift</Text>
                </View>
                <Text style={styles.earningText}>{card.earning}</Text>
              </View>

              {/* Divider */}
              <View style={styles.divider} />

              {/* Employer Section */}
              <View style={styles.employerContainer}>
                <View style={styles.employerLeft}>
                  <Image
                    source={card.image}
                    style={styles.employerImage}
                    resizeMode="cover"
                  />
                  <View style={styles.employerInfo}>
                    <Text style={styles.employerName}>{card.employerName}</Text>
                    <Text style={styles.employerLabel}>
                      {card.employerLabel}
                    </Text>
                  </View>
                </View>

                {/* Rating */}
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingText}>{card.employerRating}</Text>
                  <Image
                    source={require('../../assets/images/ic_round-star.png')} // yellow star icon
                    style={styles.starIcon}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default UpcomingShifts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  itemContainer: {
    flex: 1,
  },
  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: -12,
  },
  title: {
    color: '#FFFFFF',
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 20,
  },
  seeAll: {
    color: '#34A853',
    fontFamily: 'Ubuntu',
    fontWeight: '500',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  /* CARD WRAPPER */
  cardContainer: {
    gap: 16,
  },
  /* INDIVIDUAL CARD */
  cardItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingHorizontal: 13,
    gap: 13,
    width: '100%',
    height: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },

  /* TIME TEXT */
  cardTime: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
    color: '#5D5D5D',
  },

  /* TITLE + LOCATION */
  middleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardTitle: {
    fontFamily: 'Ubuntu',
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  cardCountry: {
    fontFamily: 'Ubuntu',
    fontSize: 12,
    fontWeight: '400',
    color: '#5D5D5D',
  },

  /* POWERED + EARNING SECTION */
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 312,
    height: 32,
  },
  poweredContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  poweredText: {
    fontFamily: 'Ubuntu',
    fontSize: 8,
    lineHeight: 16,
    color: '#34A853',
  },
  readyShiftText: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 12,
    color: '#34A853',
  },
  earningText: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
    color: '#34A853',
  },

  /* DIVIDER */
  divider: {
    width: 312,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.19)',
  },

  /* EMPLOYER SECTION */
  employerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 312,
    height: 38,
    marginTop: 8,
  },
  employerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  employerImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E0E0E0',
  },
  employerInfo: {
    flexDirection: 'column',
    gap: 2,
  },
  employerName: {
    fontFamily: 'Ubuntu',
    fontSize: 14,
    fontWeight: '400',
    color: '#000000',
  },
  employerLabel: {
    fontFamily: 'Ubuntu',
    fontSize: 12,
    fontWeight: '400',
    color: '#999999',
  },

  /* RATING BOX */
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6.2,
    elevation: 2,
    gap: 1,
  },
  ratingText: {
    fontFamily: 'Ubuntu',
    fontSize: 12,
    color: '#313131',
  },
  starIcon: {
    width: 15,
    height: 15,
    tintColor: '#FBBC05',
  },
});
