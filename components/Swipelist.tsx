import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Button, Pressable } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';

import { List } from '../types/item';

type SwipeProps=  //määritellään propsit mitä swipelist komponentti haluaa. eli lista ja pari funktiota
{
    items: List[]
    setDone: (id: string) => void
    removeItem: (id: string) => void
}

const SwipeList = ({items, setDone, removeItem }: SwipeProps) => {

return(
    <SwipeListView
          data={items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
    
          
          item.done? //tsekataan onko done true vai false, ja renderöidään se
          <View style={styles.rowFront}>
            <Pressable onPress= {() =>setDone(item.id)}>
          <Text style={{textDecorationLine: 'line-through', textDecorationStyle: 'solid'}}> {item.itemname}</Text> 
            </Pressable>
          </View> : 
    
          <View style={styles.rowFront}>
            <Pressable onPress= {() =>setDone(item.id)}>
            <Text>{item.itemname}</Text> 
            </Pressable>
          </View> 
        )}
        renderHiddenItem={({ item }) => (
        <View style={styles.rowBack}>
            <Button
            title="Delete"
            color="#d11a2a"
            onPress={() => {
             removeItem(item.id);
            }}
          />
        </View>
        )}
        rightOpenValue={-75}
        disableRightSwipe
      />
)
}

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

export default SwipeList
