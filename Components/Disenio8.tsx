import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio8 = () => {
  return (
    <View style={styles.container}>
      {/* Morado arriba izquierda */}
      <View style={styles.cuadroMorado} />

      {/* Naranja a la derecha del morado */}
      <View style={styles.cuadroNaranja} />

      {/* Celeste debajo del morado */}
      <View style={styles.cuadroCeleste} />
    </View>
  );
};

export default Disenio8;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cuadroMorado: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: 'purple',
    left: '40%',      
    top: '40%',      
  },
  cuadroNaranja: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: 'orange',
    right: '25%',     
    top: '45%',       
  },
  cuadroCeleste: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: 'skyblue',
    left: '40%',      // debajo del morado
    top: '50%',
  },
});
