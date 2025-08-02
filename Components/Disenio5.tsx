import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio5 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cuadroMorado} />
      <View style={styles.cuadroNaranja} />
      <View style={styles.cuadroCeleste} />
    </View>
  );
};

export default Disenio5;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
    flexDirection: 'row',       
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cuadroMorado: {
    width: 40,
    height: '100%',              
    backgroundColor: 'purple',
  },
  cuadroNaranja: {
    width: 40,
    height: '100%',
    backgroundColor: 'orange',
  },
  cuadroCeleste: {
    width: 40,
    height: '100%',
    backgroundColor: 'skyblue',
  },
});
