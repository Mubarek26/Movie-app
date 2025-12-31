import { StyleSheet, Text,Image, View, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'



import { icons } from '../constants/icons';
interface props {
    onPress: () => void;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
}
const searchBar = ({ onPress, placeholder,value,onChangeText }: props) => {
  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'>
          <TouchableOpacity onPress={onPress}>
            <Image source={icons.search} className='size-5 ' resizeMode="contain" tintColor="#ab8bff" />
          </TouchableOpacity>
          <TextInput
              placeholder={placeholder}
              value={value}
              onChangeText={onChangeText}
              onSubmitEditing={onPress}
              placeholderTextColor="#a8b5db"
              className='flex-1 ml-2 text-white'
              returnKeyType="search"
          />
    </View>
  )
}

export default searchBar

const styles = StyleSheet.create({})