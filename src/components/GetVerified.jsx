import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { LinearGradient } from 'react-native-linear-gradient';

const GetVerified = () => {
  return (
    <LinearGradient colors={['#34A853', '#144221']} style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.get}>Get Verified</Text>
        <Text style={styles.upgrade}>Upgrade your account - </Text>
        <Text style={styles.find}>Get verified and find</Text>
        <Text style={styles.find}>work easily & hassle free</Text>
      </View>
      <View style={styles.right}>
        <Image source={require('../../assets/images/get-verified.png')} />
      </View>
    </LinearGradient>
  );
};

export default GetVerified;

const styles = StyleSheet.create({
  container: {
    borderColor: '#34A853',
    flexDirection: 'row',
    justifyContent: ' center',
    justifyContent: 'space-between',
    marginVertical: 24,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  left: {
    gap: 2,
  },
  right: {
    alignSelf: 'center',
  },
  get: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: 'normal',
    fontSize: 16,
    color: '#FFFFFF',
  },
  upgrade: {
    fontFamily: 'Ubuntu',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 18,
    color: '#FFFFFF',
    marginTop: 18,
  },
  find: {
    fontFamily: 'Ubuntu',
    fontWeight: '700',
    fontStyle: 'normal',
    fontSize: 24,
    color: '#FFFFFF',
  },
});
