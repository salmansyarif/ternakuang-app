import { View, Text, TextInput } from 'react-native';
import React from 'react';

import tw from 'twrnc';
import ButtonPrimary from '@/components/ButtonPrimary';
import { useRouter } from 'expo-router';

const daftar = () => {
    const navigation= useRouter();
  return (
    <View style={tw`flex-1 justify-center px-4 bg-neutral-950 h-full`}>
    <Text style={tw`text-xl font-bold mt-20 mb-5 text-white`}>
        TERNAKUANG.
    </Text>
 
    <View style={tw`mb-4`}>
        <TextInput
            placeholder="Email"
            placeholderTextColor="gray"
            style={tw`border border-gray-700 rounded-lg p-3 text-white bg-neutral-800`}
            keyboardType="email-address"
            autoCapitalize="none"
        />
    </View>

    <View style={tw`mb-4`}>
        <TextInput
            placeholder="Password"
            placeholderTextColor="gray"
            style={tw`border border-gray-700 rounded-lg p-3 text-white bg-neutral-800`}
            secureTextEntry
        />
    </View>

    <ButtonPrimary title="Daftar" warnabtn="green-400" warnaBorder="green-500" rute={() => navigation.push('/(tabs)/home')} />

    

    <Text style={tw` mt-4 text-neutral-600 text-4`}>
  Dengan mendaftar kamu menyetejui syarat dan ketentuan, Privacy Policy dan Disclaimer
    </Text>

  
</View>
  )
}

export default daftar