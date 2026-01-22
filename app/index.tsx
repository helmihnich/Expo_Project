import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '../assets'
import { Link } from 'expo-router'



const Home = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home Page</Text>
            <Text style={{ color: 'red', fontSize: 20, fontWeight: 'meduim' }}>The Number 1</Text>
            <View style={{ flexDirection: 'row', backgroundColor: '#eee' }}>
                <Text>The Number 2</Text>
                <Text>The Number 3</Text>
            </View>
            <View style={{ flexDirection: 'column', backgroundColor: '#eee' }}>
                <Image source={images.favicon}/>
            </View>
            <Link href='/about'>About page</Link>
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',

    },
    title: {
        fontSize: 20,
        color: '#654843',
        fontWeight: 'bold',

    }
})