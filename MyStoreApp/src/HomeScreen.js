import react, { useEffect, useState} from "react"
import {view,Text,FlatList,Image,TouchableOpacity,StyleSheet} from "react-native";


export default function HomeScreen({navigation}){
    const [products,setProducts] = useState([])

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) => setProducts(data));
    }, []);

    return (
       
            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate("Details", { product: item })}>
                        <View style={styles.card}>
                            <Image source={{ uri: item.image }} style={styles.image} />
                            <Text style={item.title}>{item.title}</Text>
                           </View>
                    </TouchableOpacity>
                )}
                />
                
       
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        borderBottomWidth: 1,
        backgroundColor: "#ccc",
        padding: 10,
    },

});