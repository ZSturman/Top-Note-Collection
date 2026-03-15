import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { NativeStackNavigationProp } from 'react-native-screens/native-stack';

type HomeScreenProps = {
    navigation: NativeStackNavigationProp<any, 'Home'>;
};


const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to the Home Screen!</Text>
            <Text style={styles.subtitle}>This is a simple React Native app.</Text>
            <Button
        title="Go to Details"
        onPress={() => navigation.navigate('Other')}
      />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        color: 'gray',
    },
});

export default HomeScreen;