import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';

import tw from 'twrnc';
import ButtonPrimary from '@/components/ButtonPrimary';
import { useRouter } from 'expo-router';
import ButtonSosmed from '@/components/ButtonSosmed';

const signin = () => {
    const navigation = useRouter();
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
            <View style={tw`flex-row justify-between items-center mb-4`}>
        <View style={tw`flex-row items-center`}>
          <TouchableOpacity style={tw`w-5 h-5 border border-gray-400 rounded mr-2`} />
          <Text style={tw`text-gray-400`}>Ingat Saya</Text>
        </View>
        <Text style={tw`text-green-400`}>Lupa Password?</Text>
      </View>

            <ButtonPrimary title="Login" warnabtn="green-400" warnaBorder="green-500" rute={() => navigation.push('/(tabs)/home')} />

            <Text style={tw`text-center mt-4 text-white`}>
                Belum punya akun? <Text style={tw`text-green-600 font-bold`} onPress={() => navigation.push('/auth/daftar')}>Daftar</Text>
            </Text>

            <Text style={tw`text-center mt-4 text-white`}>
                Atau Masuk Melalui
            </Text>

            <View style={tw`flex-row gap-5 justify-center mt-4`}>
                <ButtonSosmed icon={'logo-google'} />
                <ButtonSosmed icon={'logo-apple'} />
            </View>
        </View>
    );
};

export default signin;