import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ToggleSwitch from '../components/ToggleShift';
import Status from '../components/Status';
import GetVerified from '../components/GetVerified';
import Posts from '../components/Posts';
import { useNavigation } from '@react-navigation/native';
import React from 'react';

const FirstTimeLogin = () => {
  const navigation = useNavigation();

  // const [modalVisible, setModalVisible] = useState(false);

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

        {/* scrollable sectcions */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 150 }}
        >
          {/* job status */}
          <Status />

          {/* get verified */}
          <View style={styles.getLine}>
            <GetVerified />
          </View>

          {/* latests posts */}
          <View style={styles.post}>
            <Text style={styles.title}>LATEST POSTS</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* post */}
          <Posts />
        </ScrollView>
      </View>
    </View>
  );
};

export default FirstTimeLogin;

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
  getLine: {
    borderBottomWidth: 0.7,
    borderColor: '#FFFFFF',
  },
  post: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  title: {
    color: '#FFFFFF',
    fontStyle: 'normal',
    fontWeight: '700',
    fontFamily: 'Ubuntu',
    fontSize: 18,
  },
  seeAll: {
    color: '#34A853',
    fontStyle: 'normal',
    fontWeight: '400',
    fontFamily: 'Ubuntu',
    fontSize: 18,
    alignSelf: 'flex-end',
    textDecorationLine: 'underline',
  },
});

//! gpt code using flatlist
// import React from 'react';
// import {
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import ToggleShift from '../components/ToggleShift';
// import Status from '../components/Status';
// import GetVerified from '../components/GetVerified';
// import Posts from '../components/Posts';
// import { useNavigation } from '@react-navigation/native';

// const FirstTimeLogin = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       <View style={styles.itemContainer}>
//         {/* Header (stays outside scroll) */}
//         <View style={styles.header}>
//           <View style={styles.leftSide}>
//             <Image
//               style={styles.userProfile}
//               source={require('../../assets/images/user photo.png')}
//               alt="user-photo"
//             />
//             <View style={styles.userText}>
//               <Text style={styles.hello}>Hello,</Text>
//               <Text style={styles.username}>John D.</Text>
//             </View>
//           </View>
//           <View style={styles.rightSide}>
//             <Image source={require('../../assets/images/Line 1.png')} />
//             <TouchableOpacity
//               onPress={() => navigation.navigate('SearchPosts')}
//             >
//               <Image source={require('../../assets/images/search-icon.png')} />
//             </TouchableOpacity>
//             <TouchableOpacity
//               onPress={() => navigation.navigate('Notification')}
//             >
//               <Image
//                 source={require('../../assets/images/notification-icon.png')}
//               />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* shift toggle */}
//         <View style={styles.shiftBar}>
//           <Text style={styles.shift}>Ready For Shift</Text>
//           <ToggleShift />
//         </View>

//         {/* FlatList used only for scrolling */}
//         <FlatList
//           data={[]} // no data
//           keyExtractor={() => 'key'}
//           ListHeaderComponent={
//             <>
//               {/* job status */}
//               <Status />

//               {/* get verified */}
//               <View style={styles.getLine}>
//                 <GetVerified />
//               </View>

//               {/* latest posts */}
//               <View style={styles.post}>
//                 <Text style={styles.title}>LATEST POSTS</Text>
//                 <TouchableOpacity>
//                   <Text style={styles.seeAll}>See All</Text>
//                 </TouchableOpacity>
//               </View>

//               {/* posts */}
//               <Posts />
//             </>
//           }
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 50 }}
//         />
//       </View>
//     </View>
//   );
// };

// export default FirstTimeLogin;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#222531',
//   },
//   itemContainer: {
//     marginHorizontal: 15,
//     marginVertical: 35,
//     flex: 1,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   leftSide: {
//     flexDirection: 'row',
//     gap: 8,
//   },
//   hello: {
//     color: '#FFFFFF',
//     fontFamily: 'Lato',
//     fontWeight: '400',
//   },
//   userText: {
//     gap: 2,
//     marginVertical: 12,
//   },
//   rightSide: {
//     flexDirection: 'row',
//     gap: 12,
//     marginHorizontal: 10,
//     marginVertical: 24,
//   },
//   username: {
//     color: '#FFFFFF',
//     fontFamily: 'Lato',
//     fontWeight: '800',
//     fontSize: 24,
//   },
//   userProfile: {
//     width: 70,
//     height: 80,
//     resizeMode: 'contain',
//   },
//   shift: {
//     fontFamily: 'Lato',
//     fontWeight: '700',
//     fontSize: 24,
//     fontStyle: 'italic',
//     alignContent: 'center',
//     color: '#FFFFFF',
//   },
//   shiftBar: {
//     flexDirection: 'row',
//     borderTopWidth: 1,
//     borderBottomWidth: 1,
//     borderColor: '#FFFFFF',
//     justifyContent: 'space-between',
//     marginVertical: 24,
//     paddingVertical: 24,
//     marginHorizontal: -15,
//     paddingHorizontal: 15,
//   },
//   getLine: {
//     borderBottomWidth: 0.7,
//     borderColor: '#FFFFFF',
//   },
//   post: {
//     alignItems: 'center',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 28,
//   },
//   title: {
//     color: '#FFFFFF',
//     fontStyle: 'normal',
//     fontWeight: '700',
//     fontFamily: 'Ubuntu',
//     fontSize: 18,
//   },
//   seeAll: {
//     color: '#34A853',
//     fontStyle: 'normal',
//     fontWeight: '400',
//     fontFamily: 'Ubuntu',
//     fontSize: 18,
//     alignSelf: 'flex-end',
//     textDecorationLine: 'underline',
//   },
// });
