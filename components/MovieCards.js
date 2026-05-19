import { StyleSheet, Text, View ,FlatList,Pressable,Image} from 'react-native'
import React, { useContext } from 'react'
import movies from "../Data/movies";
import Header from "./Header";
import { useNavigation } from "@react-navigation/native";
import { MoviesCards } from "../Context";
const MovieCards = () => {
    const data = movies;
    const navigation = useNavigation();
    // const { ticket } = useContext(MoviesCards);
   console.log(data);
  return (
    <View>
       
      <FlatList
      
      data={data}
       ListHeaderComponent={Header}
      numColumns={2}
       renderItem={({item})=>
        <Pressable style={{marginLeft:10,marginTop:10}} >
          <Image 
             style={{
                aspectRatio: 2 / 3,
                height: 240,
                borderRadius: 25,
              }}
               source={{ uri: item.image }}
            />
             <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                width: 170,
                marginTop: 10,
              }}
            >
              {item.name}
            </Text>
            <Text style={{ marginTop: 4, fontSize: 15, color: "gray" }}>
              U/A • {item.language}
            </Text>

            <Text style={{ marginTop: 4, fontSize: 14, fontWeight: "500" }}>
              {item.genre}
            </Text>
            <Pressable
               onPress={()=>{
                  navigation.navigate('Movies', { 
                     name:item.name,
                    image:item.image,})
               }}
              style={{
                backgroundColor: "#ffc40c",
                padding: 10,
                borderRadius: 6,
                marginRight: 10,
                
                marginTop:10,
              }}
            >
              <Text
                style={{ fontSize: 14, fontWeight: "500", textAlign: "center" }}
              >
                BOOK
              </Text>
            </Pressable>
         
    </Pressable>
    }
       
       />
    </View>
  )
}

export default MovieCards

const styles = StyleSheet.create({})