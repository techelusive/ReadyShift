import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const cardsData = [
  {
    id: '1',
    user: 'icon',
    job: 'Staff Nurse Needed',
    name: 'Anton Jovoski',
    location: 'Dallas, TX',
    time: '2 Days',
    jobProfile: 'Wound Nurse',
    description:
      'Looking for a motivated Warehouse Associate to help with packing & sorting deliveries.',
    postIme: '2 Days Ago',
  },
  {
    id: '2',
    user: 'icon',
    job: 'Staff Nurse Needed',
    name: 'Anton Jovoski',
    location: 'Dallas, TX',
    time: '2 Days',
    jobProfile: 'Wound Nurse',
    description:
      'Looking for a motivated Warehouse Associate to help with packing & sorting deliveries.',
    postIme: '2 Days Ago',
  },
  {
    id: '3',
    user: 'icon',
    job: 'Staff Nurse Needed',
    name: 'Anton Jovoski',
    location: 'Dallas, TX',
    time: '2 Days',
    jobProfile: 'Wound Nurse',
    description:
      'Looking for a motivated Warehouse Associate to help with packing & sorting deliveries.',
    postIme: '2 Days Ago',
  },
];

const PostCard = ({ card }) => {
  return (
    <View style={styles.postCards}>
      <TouchableOpacity>
        <Image
          style={{
            alignSelf: 'flex-end',
            position: 'absolute',
            top: '-30',
            right: '-8',
          }}
          source={require('../../assets/images/arrowup.png')}
        />
      </TouchableOpacity>
      <View style={styles.user}>
        <Image source={require('../../assets/images/user photo.png')} />
        <View>
          <Text style={styles.userJob}>{card.job}</Text>
          <Text style={styles.userName}>{card.name}</Text>
        </View>
      </View>
      <View style={styles.jobInfo}>
        <Text style={styles.jobLocation}>{card.location}</Text>
        <Text style={styles.jobTime}>{card.time}</Text>
      </View>
      <View style={styles.descriptionContainer}>
        <Text style={styles.profile}>{card.jobProfile}</Text>
        <Text style={styles.description}>{card.description}</Text>
      </View>
      <View style={styles.postTimeContainer}>
        <Text style={styles.postTime}>{card.postIme}</Text>
      </View>
    </View>
  );
};

//! Scroll not working using flatlist
const Posts = () => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}></View>

      <FlatList
        data={cardsData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <PostCard card={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Posts;

const styles = StyleSheet.create({
  container: {
    marginVertical: 18,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postCards: {
    borderWidth: 1,
    borderColor: '#273142',
    backgroundColor: '#273142',
    marginVertical: 24,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  user: {
    flexDirection: 'row',
    gap: 12,
  },
  userJob: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 18,
    color: '#FFFFFF',
  },
  userName: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontSize: 16,
    color: '#FFFFFF',
  },
  jobInfo: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 12,
  },
  jobLocation: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#999999',
    backgroundColor: '#696969',
    paddingVertical: 2,
    paddingHorizontal: 12,
    borderRadius: 30,
  },
  jobTime: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#999999',
    backgroundColor: '#696969',
    paddingVertical: 2,
    paddingHorizontal: 12,
    borderRadius: 30,
  },
  descriptionContainer: {
    gap: 12,
  },
  profile: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 16,
    color: '#FFFFFF',
  },
  description: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 20,
    color: '#FFFFFF',
  },
  postTimeContainer: {
    backgroundColor: '#0D192E',
    marginTop: 12,
    bottom: -13,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginLeft: -13,
    marginRight: -13,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  postTime: {
    color: '#FFFFFF',
  },
});

// const PostCards = () => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.titleContainer}>
//         <Text style={styles.title}>LATEST POSTS</Text>
//         <TouchableOpacity>
//           <Text style={styles.seeAll}>See All</Text>
//         </TouchableOpacity>
//       </View>

//       {/* post cards */}
//       {cardsData.map(card => (
//         <View key={card.id} style={styles.postCards}>
//           <View style={styles.user}>
//             <Image source={require('../../assets/images/user photo.png')} />
//             <View>
//               <Text style={styles.userJob}>{card.job}</Text>
//               <Text style={styles.userName}>{card.name}</Text>
//             </View>
//           </View>
//           <View style={styles.jobInfo}>
//             <Text style={styles.jobLocation}>{card.location}</Text>
//             <Text style={styles.jobTime}>{card.time}</Text>
//           </View>
//           <View style={styles.descriptionContainer}>
//             <Text style={styles.profile}>{card.jobProfile}</Text>
//             <Text style={styles.description}>{card.description}</Text>
//           </View>
//           <View style={styles.postTimeContainer}>
//             <Text style={styles.postTime}>{card.postIme}</Text>
//           </View>
//         </View>
//       ))}
//     </View>
//   );
// };
