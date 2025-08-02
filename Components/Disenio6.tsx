import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio6 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cuadroMorado} />
      <View style={styles.cuadroNaranja} />
      <View style={styles.cuadroCeleste} />
    </View>
  );
};

export default Disenio6;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    padding: 10,
  },
  cuadroMorado: {
    flex:1,
    width: "100%",
    height: 100,
    backgroundColor: 'purple',
    marginBottom: 10,
  },
  cuadroNaranja: {
    flex:2,
    width: "100%",
    height: 50,
    backgroundColor: 'orange',
    marginBottom: 10,
  },
  cuadroCeleste: {
    flex:3,
    width: "100%",
    height: 100,
    backgroundColor: 'skyblue',
  },
});
