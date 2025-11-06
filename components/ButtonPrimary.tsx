import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import tw from'twrnc'

const ButtonPrimary = ({title,  warnabtn,rute, warnaBorder}:any) => {
  return (
    <TouchableOpacity style={tw`bg-${warnabtn} px-4 py-3 border border-${warnaBorder} rounded-lg mx-2 ` } onPress={rute}>
      <Text style={tw`text-white font-bold text-center text-xl`}>{title}</Text>
    </TouchableOpacity>
  )
}

export default ButtonPrimary