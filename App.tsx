import React, { useEffect } from 'react';
import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Button, TextInput, Pressable, Alert } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Item } from './types/item';

const STORAGE_KEY = 'TODO-ITEMS'

export default function App () {

const [items, setItems] = useState<Item[]>([]); //item lista, item tyyppinen
const [input, setInput] = useState('');

const addItem = () => {
  if (input.trim()) { // inputin tarkistus, trimmataan tyhjät pois ja katsotaan jos on merkkejä
    setItems(prev => [
        ...prev,
        { id: Date.now().toString(), name: input.trim(), done: true},
      ]);
    setInput('');
  }
};
const setDone = (id: string) => 
{
  const updatedArray = items.map((item) => {
  if (item.id === id) {
    item.done = !item.done
  }
  return item;
});

  setItems(updatedArray)
}

useEffect(() => { (async () => {
    try 
    {
      const json = await AsyncStorage.getItem(STORAGE_KEY); //heataan asyncstoragesta itemit
      if (json) setItems(JSON.parse(json)); //asetetaan itemit, mikäli niitä on
    } catch (e) 
      {
      // tänne tulisi virheenkäsittely
      }
    })();
}, []); //tässä on tyhjä riippuvuustaulukko, eli tää suoritetaan kerran ekalla renderöinnillä.

useEffect(() => {
AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)); //riippuvuustaulukossa on items, eli tämä suoritetaan ekalla renderöinnillä + sillon kuin
}, [items]);                                              //  itemsin arvo muuttuu (lisätään poistetaan itemi)


return (
<View style={styles.container}>

  <Text style={styles.title}>Tehtävälista</Text>
      <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Lisää artikkeli"
      />
      <Button title="Lisää" onPress={addItem} />
    </View>

    
    <SwipeListView
      data={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (

      
      item.done? //tsekataan onko done true vai false, ja renderöidään sen
      <View style={styles.rowFront}>
        <Pressable onPress= {() =>setDone(item.id)}>
      <Text style={{textDecorationLine: 'line-through', textDecorationStyle: 'solid'}}> {item.name}</Text> 
        </Pressable>
      </View> : 

      <View style={styles.rowFront}>
        <Pressable onPress= {() =>setDone(item.id)}>
        <Text>{item.name}</Text> 
        </Pressable>
      </View> 
    )}
    renderHiddenItem={({ item }) => (
    <View style={styles.rowBack}>
        <Button
        title="Delete"
        color="#d11a2a"
        onPress={() => {
        setItems(prev => prev.filter(i => i.id !== item.id));
        }}
      />
    </View>
    )}
    rightOpenValue={-75}
    disableRightSwipe
  />
</View>
);
};

const styles = StyleSheet.create({
container: {
  flex: 1,
  paddingTop: 60,
  paddingHorizontal: 16,
  backgroundColor: '#fff',
},
title: {
  fontSize: 24,
  fontWeight: 'bold',
  marginBottom: 16,
  textAlign: 'center',
},
rowFront: {
  backgroundColor: '#f9f9f9',
  borderBottomWidth: 1,
  borderColor: '#eee',
  padding: 16,
},
rowBack: {
  backgroundColor: '#ddd',
  flex: 1,
  alignItems: 'flex-end',
  justifyContent: 'center',
  paddingRight: 20,
},
inputRow: {
  flexDirection: 'row',
  marginBottom: 16,
},
input: {
  flex: 1,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 4,
  padding: 8,
  marginRight: 8,

},
});


