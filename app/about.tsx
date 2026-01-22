import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const About = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About file</Text>
      <Link href='/'>Home page</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#fff',
        alignItems:'center',
        justifyContent:'center'
    
    },
    title:{
        fontSize:20,
        color:'#654843',
        fontWeight:'bold'
    }

})