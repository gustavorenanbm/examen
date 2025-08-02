import React from 'react';
import { View, StyleSheet } from 'react-native';

const Disenio2 = () => {
  return (
    <View style={styles.container}>
      {/* columna izquiera 3 */}
      <View style={styles.columna}>
        <View style={styles.cuadroMorado} />
        <View style={styles.cuadroNaranja} />
        <View style={styles.cuadroCelesteLargo} />
      </View>

      {/* Cuadro grande abajo */}
      <View style={styles.cuadroGrande} />
    </View>
  );
};

export default Disenio2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2e3d',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  columna: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: 20,
  },
  cuadroMorado: {
    width: 30,
    height: 30,
    backgroundColor: 'purple',
    marginBottom: 5,
  },
  cuadroNaranja: {
    width: 30,
    height: 30,
    backgroundColor: 'orange',
    marginBottom: 5,
  },
  cuadroCelesteLargo: {
    width: 400,
    height: 30,
    backgroundColor: 'skyblue',
  },
});