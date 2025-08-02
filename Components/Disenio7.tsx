import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio7 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.columna}>
        <View style={styles.cuadroMorado} />
        <View style={styles.cuadroNaranja} />
        <View style={styles.cuadroCeleste} />
      </View>
    </View>
  );
};

export default Disenio7;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
    justifyContent: 'center',     // ✅ Centra vertical
    alignItems: 'center',         // ✅ Centra horizontal
  },
  columna: {
    alignItems: 'center',
  },
  cuadroMorado: {
    width: 50,
    height: 30,
    backgroundColor: 'purple',
    marginBottom: 5,
  },
  cuadroNaranja: {
    width: 50,
    height: 30,
    backgroundColor: 'orange',
    marginBottom: 5,
  },
  cuadroCeleste: {
    width: 50,
    height: 30,
    backgroundColor: 'skyblue',
  },
});
