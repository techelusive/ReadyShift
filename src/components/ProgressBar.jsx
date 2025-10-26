import React from 'react';
import { View, StyleSheet } from 'react-native';

const ProgressBar = ({ step, totalSteps = 4 }) => {
  const progress = (step / totalSteps) * 100;

  return (
    <View style={styles.progressContainer}>
      <View style={[styles.progressBar, { width: `${progress}%` }]} />
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  progressContainer: {
    height: 6,
    width: '100%',
    backgroundColor: '#313D4F',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 20,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
});
