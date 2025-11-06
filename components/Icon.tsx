import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import tw from 'twrnc';

const Icon = ({ title, image }: any) => {
  return (
      <TouchableOpacity style={tw` rounded-full items-center justify-center w-20 h-20 `}> 
        <Image style={tw` w-12 h-12 bg-neutral-700 rounded-full items-center justify-center mb-2`} source={image} resizeMode="contain" /> 
        <Text style={tw`text-center text-white text-xs`}>{title}</Text> 
      </TouchableOpacity> 
  );
};

export default Icon;