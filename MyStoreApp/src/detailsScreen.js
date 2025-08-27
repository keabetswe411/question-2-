import React, { useEffect,useState } from "react";
import {View,Text,Image,StyleSheet,ScrollView} from "react-native";
export default function DetailScreen({route}){
    const { id } = route.params;
    const [product,setProduct] = useState(null);


    useEffect(()=> {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res=>res.json())
        .then(data => setProduct(data));
    },[id]);

    if (!product) return<Text>Loading...</Text>;
    return (
        <View style={style.container}>
            <Image source={{uri:product.image}} style={{width:200, height:200}}/>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>${product.price}</Text>
            <Text>{product.description}</Text>

        </View>
            );
        }

        const styles = StyleSheet.create({
            container:{padding:20,alignItems:'center'},
            title:{fontSize:20,fontWeight:'bold',marginVertical:10},
            price:{fontSize:18,color:'green',marginBottom:10},
        });


        