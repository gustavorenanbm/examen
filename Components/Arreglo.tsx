import React from 'react'
import { Text, View } from 'react-native';

const Arreglo = () => {
    const numeros = [1,2,3,4,5,6,7,8,9,10,11,12,13,14];
    const pares: number[] = [];
    const impares: number [] = [];
    numeros.map(n =>{
        if (n % 2 ===0 ){
            pares.push(n);
        }else{
            impares.push(n);
        }
    });
  return (
    <View>
       <Text>Numeros Pares: </Text>
       <Text>{pares.join(", ")} </Text>
       <Text>Numeros Impares: </Text>
       <Text>{impares.join(", ")} </Text>
       

        
    </View>
  )
}
export default Arreglo;