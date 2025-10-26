import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import React from 'react';

const cardsData = [
  {
    id: '1',
    time: '2:00 PM - 10:00 PM (23 March 2025)',
    title: 'Need a Treatment Nurse',
    country: 'Dallas, TX',
    sponsored: 'Powered with ReadyShift',
    earning: '$ 50.62',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'),
    btn: 'Rate Recruiter',
  },
  {
    id: '2',
    time: '2:00 PM - 10:00 PM (23 March 2025)',
    title: 'Staff Nurse Needed',
    country: 'Dallas, TX',
    sponsored: 'Powered with ReadyShift',
    earning: '$ 50.62',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'),
    btn: 'Rate Recruiter',
  },
];

const CompletedShifts = () => {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>COMPLETED SHIFTS</Text>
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
                <Image
                  source={card.image}
                  style={styles.employerImage}
                  resizeMode="cover"
                />
                <View style={styles.employerInfoContainer}>
                  {/* Swift Logistics + Employer label */}
                  <View style={styles.employerRow}>
                    <Text style={styles.employerName}>{card.employerName}</Text>
                    <Text style={styles.employerLabel}>
                      {card.employerLabel}
                    </Text>
                  </View>
                  {/* Rating below */}
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>{card.employerRating}</Text>
                    <Image
                      source={require('../../assets/images/ic_round-star.png')}
                      style={styles.starIcon}
                    />
                  </View>
                </View>

                {/* Rating Button */}
                <TouchableOpacity style={styles.btnContainer}>
                  <Text style={styles.btn}>{card.btn}</Text>
                </TouchableOpacity>
              </View>

              {/* card divider */}
              <View style={styles.cardDivider} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CompletedShifts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    marginVertical: 18,
  },
  itemContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: -8,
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
  cardContainer: {
    gap: 12,
  },
  cardItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingVertical: 14,
    gap: 13,
    width: '100%',
    // backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  cardTime: {
    fontFamily: 'Ubuntu',
    fontSize: 18,
    fontWeight: '400',
    color: '#999999',
  },
  middleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardTitle: {
    fontFamily: 'Ubuntu',
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cardCountry: {
    fontFamily: 'Ubuntu',
    fontSize: 16,
    color: '#999999',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: 42,
  },
  poweredContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  poweredText: {
    fontFamily: 'Ubuntu',
    fontSize: 14,
    lineHeight: 16,
    color: '#34A853',
  },
  readyShiftText: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 20,
    color: '#34A853',
  },
  earningText: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
    color: '#FFFFFF',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#34A853',
  },
  employerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    marginTop: 8,
  },
  employerImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E0E0E0',
  },
  employerInfoContainer: {
    flex: 1,
    marginLeft: 10,
  },
  employerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6, // gap between Swift Logistics and Employer label
  },
  employerName: {
    fontFamily: 'Ubuntu',
    fontSize: 18,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  employerLabel: {
    fontFamily: 'Ubuntu',
    fontSize: 12,
    fontWeight: '400',
    color: '#999999',
  },
  btnContainer: {
    borderColor: '#999999',
    borderWidth: 1,
    borderRadius: 5,
    height: 40,
    width: 'auto',
    backgroundColor: '#999999',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  btn: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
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
    gap: 4,
    marginTop: 4,
    width: 48,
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
  cardDivider: {
    width: '100%',
    height: 1,
    backgroundColor: '#999999',
    marginTop: 18,
  },
});
