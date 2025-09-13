import React,{useState,useEffect} from 'react'
import {View,Text,TextInput} from 'react-native'
import TodoItem from '../../components/TodoItem'
export default function AllScreen(){
    return(
        <View>
            <TodoItem/>
            <Text>I am at the home page</Text>
        </View>
    )
}