import React, { useReducer } from 'react';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { List, State, Action, initailState } from './types/item';
import SwipeList from './components/Swipelist';

const itemsReducer = (state: State, action: Action) => {

  let list: List[] 

  switch (action.type) {

    case "ADD_ITEM":
    if(action.payload.trim()){
    list = [
      ...state.list,
      { itemname: action.payload, id: dateToString(Date.now()), done: false },
    ];
    return {
      list: [...list],
    };}

    case "REMOVE_ITEM":
    list = [...state.list.filter((item) => item.id !== action.payload)];
    return {
      list: [...list],
    };  

    case "DONE_ACTION":
    list = state.list.map((item) => {
      if (item.id === action.payload) {
          
          return(
            item.done? //muutetaan taskin tila joko falseksi tai trueksi
            { ...item, done: false } :
            { ...item, done: true  }
          )
      }
      return item;
    });
    return {
      list: [...list],
    };

    default:
      return state;
  }
};

function dateToString(date: number)
{
  const dateNum: number = Date.now()
  const dateStr: string = dateNum.toString()
  return dateStr
}


export default function App () {

const [items, dispatch] = useReducer(itemsReducer, initailState ); //tallennetaan tila itemsiin jota sitten reduceri muokkaa erilaisilla dispatch funktiolla. alustetaan initialstatella. Aiheuttaa uudelleen renderöinnin
const [input, setInput] = useState('');

const addItem = () => {
dispatch({ type: 'ADD_ITEM', payload: input }); //eri dispatcit. annetaan parametrinä ennalta määritetty komento/merkkijono ja payload (tässä tapauksessa käyttäjän input tai jonkin
                                                // listaesineen id) millä on sitten on reducerissa vastaava case. voi toteuttaa switch casen sijaan myöskin if-elsenä jos haluaa 
setInput("")
}

const removeItem = (id: string) => {
dispatch({ type: 'REMOVE_ITEM', payload: id });
}

const setDone = (id: string) => {
dispatch({ type: 'DONE_ACTION', payload: id });
}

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
      <Button title="Lisää" 
              onPress={addItem} />
    </View>
     <SwipeList //tällä kertaa swipelist on tehty komponenttina
      setDone={setDone}
      removeItem={removeItem}
      items={items.list}>
    </SwipeList>
</View>
)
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


