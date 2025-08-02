import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio3 = () => {
  return (
    <View style={styles.container}>
      {/* Cuadro naranja a la izquierda y más abajo */}
      <View style={styles.cuadroNaranja} />

      {/* Cuadro morado arriba derecha */}
      <View style={styles.cuadroMorado} />

      {/* Cuadro celeste al centro */}
      <View style={styles.cuadroCeleste} />
    </View>
  );
};

export default Disenio3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
  },
  cuadroNaranja: {
    position: 'absolute',
    left: 10,
    top: '40%',  
    width: 30,
    height: 30,
    backgroundColor: 'orange',
  },
  cuadroMorado: {
    position: 'absolute',
    right: 10,
    top: "40%",
    width: 30,
    height: 30,
    backgroundColor: 'purple',
  },
  cuadroCeleste: {
    position: 'absolute',
    left: '50%',
    top: '60%',
    marginLeft: -15, 
    width: 30,
    height: 30,
    backgroundColor: 'skyblue',
  },
});
