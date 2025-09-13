import React,{useState,useEffect} from 'react'
import {View,Text,TextInput,StyleSheet,Button,CheckBox,FlatList} from 'react-native'
export default function TodoItem(){
    const [value,setValue] = useState('')
    const [data,setData] = useState([])
    const [isSelected, setSelection] = useState(false)
    useEffect(()=>{

    },[])
    const handleSave = () => {
        setData([...data,value])
        setValue('')
    };
    return(
        <View>
            <Text>TodoItem file</Text>
            <TextInput placeholder='The Todo you want to add!!' style={styles.box} onChangeText={setValue} value={value}/>
            <Button title="Save Here" onPress={handleSave}/>
            <FlatList
            data={data}
            renderItem={({item})=><Todo product={item} />}
            keyExtractor={item=>item}
            />
            
        </View>
    )
}
const styles = StyleSheet.create({
    box: {
        height: 35,
        width:300,
        fontSize: 20,
        borderWidth: 1,
        borderColor: 'blue',
        marginLeft:10,
        backgroundColor:'lightgrey',
        textAlign:'center'
    },
    press: {
        borderWidth:1,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      },
      checkbox: {
        alignSelf: 'center',
        width: 100,
        height: 100
      },
})