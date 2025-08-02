import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio4 = () => {
  return (
    <View style={styles.container}>
      {/* Morado arriba izquierda */}
      <View style={styles.cuadroMorado} />

      {/* Naranja al centro */}
      <View style={styles.cuadroNaranja} />

      {/* Celeste abajo derecha */}
      <View style={styles.cuadroCeleste} />
    </View>
  );
};

export default Disenio4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
  },
  cuadroMorado: {
    position: 'absolute',
    left: 10,
    top: 10,
    width: 30,
    height: 30,
    backgroundColor: 'purple',
  },
  cuadroNaranja: {
    position: 'absolute',
    left: '50%',
    top: '45%',   
    marginLeft: -15,
    width: 30,
    height: 30,
    backgroundColor: 'orange',
  },
  cuadroCeleste: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 30,
    height: 30,
    backgroundColor: 'skyblue',
  },
});
