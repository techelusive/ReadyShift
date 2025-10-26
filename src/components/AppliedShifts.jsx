import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';

const cardsData = [
  {
    id: '1',
    title: 'Need a Treatment Nurse',
    country: 'Dallas, TX',
    recruit: 'Recruiter: Reviewing Pending',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'),
  },
  {
    id: '2',
    title: 'Need a Treatment Nurse',
    country: 'Dallas, TX',
    recruit: 'Recruiter: Reviewing Pending',
    employerName: 'Swift Logistics',
    employerLabel: 'Employer',
    employerRating: '4.9',
    image: require('../../assets/images/user photo.png'),
  },
];

const AppliedShifts = () => {
  return (
    <View style={styles.header}>
      <View style={styles.itemContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>APPLIED SHIFTS</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* cards */}
        <View style={styles.cardContainer}>
          {cardsData.map(card => (
            <View key={card.id} style={styles.cardItem}>
              {/* Title + Country */}
              <View style={styles.middleContainer}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardCountry}>{card.country}</Text>
              </View>

              {/* recruit */}
              <Text style={styles.recruit}>{card.recruit}</Text>

              {/* Employer Section */}
              <View style={styles.employerContainer}>
                <Text style={styles.employerImage}>
                  {card.employerName.charAt(0)}
                </Text>

                <View style={styles.employerInfoContainer}>
                  {/* Swift Logistics + Employer label */}
                  <View style={styles.employerRow}>
                    <Text style={styles.employerName}>{card.employerName}</Text>
                    <Text style={styles.employerLabel}>
                      {card.employerLabel}
                    </Text>
                  </View>
                  <TouchableOpacity>
                    <Image
                      source={require('../../assets/images/mynaui_arrow-right.png')}
                      style={styles.arrowRight}
                    />
                  </TouchableOpacity>
                  {/* Rating below */}
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>{card.employerRating}</Text>
                    <Image
                      source={require('../../assets/images/ic_round-star.png')}
                      style={styles.starIcon}
                    />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default AppliedShifts;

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
    marginHorizontal: 12,
  },
  cardItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingVertical: 14,
    gap: 13,
    width: '100%',
    backgroundColor: '#273142',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#273142',
    paddingHorizontal: 12,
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
  recruit: {
    color: '#FBBC05',
    fontWeight: '400',
    fontSize: 16,
    fontStyle: 'normal',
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
    borderRadius: 10,
    // backgroundColor: '#FFFFFF',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    backgroundColor: '#F6543E',
  },
  employerInfoContainer: {
    flex: 1,
    marginLeft: 10,
  },
  employerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
  arrowRight: {
    alignSelf: 'flex-end',
    bottom: 24,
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
    marginTop: -18,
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
});
