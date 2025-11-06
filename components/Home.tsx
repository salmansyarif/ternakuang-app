import { View, Text } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import { Entypo } from '@expo/vector-icons'


const Home = ({ icon, text }: any) => {
    return (
        <View style={tw`w-52 mt-2 h-15 border border-2 border-l-green-500 bg-neutral-800 flex-row items-center rounded-lg`} >
        <Entypo name={icon} size={24} color="white" style={tw`p-2 rounded-full bg-neutral-600 ml-3`} />
        <Text style={tw`text-white text-center ml-5 font-bold text-lg`}>{text}</Text>
    </View>
    )
}

export default Home