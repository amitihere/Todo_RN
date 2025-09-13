import React,{useState,useEffect} from 'react'
import {View,Text, CheckBox, StyleSheet} from 'react-native'
export default function Todo({product}){
    const [isSelected, setSelection] = useState(false);
    
    return(
        <View style={styles.container}>
            
            <Text key={product.index}>{product}</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    checkbox: {
        alignSelf: 'center',
    },
    container: {
        padding: 10
    }
})