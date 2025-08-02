import React from 'react'
import { StyleSheet, View } from 'react-native';

const Disenio = () => {
  return (
    <View style ={styles.container}>
        {/*Barra lateral con los cuadrados*/}
        <View style ={styles.cuadroMorado}/>
        <View style ={styles.cuadroNaranja}/>
        <View style ={styles.cuadroCeleste}/>

    </View>
  );
}
export default Disenio;
 const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#1f2ed",
        justifyContent:"center",
        alignItems:"flex-end"
    },
    sidebar:{
        height:"100%",
        flexDirection:"column",
        justifyContent: "space-between",
        alignItems:"center",
        marginVertical:20,
        marginRight:5,
    },
    
    cuadroMorado: {
        width:30,
        height:30,
        backgroundColor:"purple",
        marginBottom:10,
    },
    cuadroCeleste:{
        width:30,
        height:30,
        backgroundColor:"skyblue",
    },
    cuadroNaranja: {
        width:30,
        height:200,
        backgroundColor:"orange",
        marginBottom:10
    }
 });