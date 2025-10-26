import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Modal,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const NewShift = ({ visible, onClose }) => {
  const navigation = useNavigation();

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.itemContainer}>
          <View style={styles.postButtonContainer}>
            <TouchableOpacity style={styles.postButton}>
              <Text style={styles.postText}>Post a Shift</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.postButton}
              onPress={() => navigation.navigate('AddInstantShift')}
            >
              <Text style={styles.postText}>Post Instant Shift</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.crossBtn} onPress={onClose}>
            <Image
              source={require('../../assets/images/cross.png')}
              style={styles.crossImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default NewShift;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 590,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  itemContainer: {
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },
  postButtonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 15,
    width: 300,
  },
  postButton: {
    backgroundColor: '#34A853',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  postText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    alignSelf: 'center',
  },
  crossBtn: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 20,
  },
  crossImage: {
    tintColor: 'white',
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});
