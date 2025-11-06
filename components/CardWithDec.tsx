import { Text, View } from 'react-native';
import React from 'react';
import tw from 'twrnc';

const CardWithDec = ({ title }) => {
  return (
    <View>
      <View style={tw`flex-row justify-between  py-1 px-3 border border-neutral-400 rounded-lg gap- bg-black-500`}>
        <Text style={tw`  text-white font-bold`}>{title}</Text>
      </View>
    </View>
  );
};

export default CardWithDec;
