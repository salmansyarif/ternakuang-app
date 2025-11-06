import { View, Text, Image } from 'react-native'
import React from 'react'
import ButtonPrimary from '@/components/ButtonPrimary'
import tw from 'twrnc'
import { useRouter } from 'expo-router'

const index = () => {
    const navigation= useRouter();
  return (
    
<View style={tw`bg-neutral-950 h-full`}>
<View style={tw`mt-7 mb-27 mx-10`}>
            <Image source={require('../assets/images/Bg-hp.png')} style={tw`w-90 h-120`} />
            <Image source={require('../assets/images/bg-hp2.png')} style={tw`w-50 h-30 mt-[-380] rounded-2xl`} />
            <Image source={require('../assets/images/bg-hp3.png')} style={tw`w-30 h-20 mt-[-130] ml-55 rounded-2xl`} />
            <Image source={require('../assets/images/bg-hp4.png')} style={tw`w-30 h-20 mt-1 ml-55 rounded-2xl`} />
            
            <View style={tw`w-40 h-10 rounded-2xl bg-neutral-700 mt-[-10] ml-10 flex-row`}>
                <Image source={require('../assets/images/bg-pause.png')} style={tw`w-10 h-10 mt-[-2]`} />
                <View style={tw`w-20 h-10 ml-[-30]`}>
                    <View style={tw`w-25 rounded-2xl ml-10 mt-2.5 h-1.5 bg-gray-500`} />
                    <View style={tw`w-25 rounded-2xl ml-10 mt-2 h-1.5 bg-gray-500`} />
                    <View style={tw`w-13 rounded-2xl ml-10 mt-[-6] h-1.5 bg-green-500`} />
                </View>
            </View>
            
            <View style={tw`ml-5 mt-5`}>
                <View style={tw`w-16 rounded-2xl ml-25 h-0.8 bg-gray-500`} />
                <View style={tw`w-23 rounded-2xl ml-25 mt-2 h-0.8 bg-gray-500`} />
                <View style={tw`w-27 ml-25 mt-2 rounded-2xl h-0.8 bg-gray-500`} />
                <View style={tw`w-14 ml-25 mt-2 h-0.8 rounded-2xl bg-gray-500`} />
                <View style={tw`w-18 ml-25 mt-2 h-0.8 bg-gray-500 rounded-2xl`} />
            </View>
        </View>
    <Text style={tw`text-2xl font-bold text-center text-white mt-3 mb-4`}>Belajar Investasi & Keuangan Pribadi</Text>
    <View style={tw`mx-auto w-13/15 `}>
    <Text style={tw`text-white text-center mb-20`}>Bealajar paling gampang ,praktis & interatif dengan menonton video secara online dengan lebih dari 150+ video dari monitor yang sudah ahli di bidangnya </Text>
    </View> 

        <View >
            <ButtonPrimary title="Mulai Belajar" warnabtn="green-500" rute={()=> navigation.push('/(tabs)/home')}/>

        </View>
        <View style={tw`mt-3`}>
            <ButtonPrimary title="login" warnaBorder="white" warnabtn="black" rute={()=> navigation.push('/auth/login')}/>
       
        </View>
        
</View>


  
     
   
  )  
}

export default index