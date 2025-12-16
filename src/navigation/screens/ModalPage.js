import React, {useState} from "react";
import { View, Text, StyleSheet, Modal, Button } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';


const ModalPage = () =>{

    const [visible, setVisible] = useState(false);

    return(
        <View style={styles.container}>
            <LinearGradient
            colors={['#275c16', '#5de8bc', '#5368ed']}
            locations={[0.07, 0.51, 0.86]}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ flex: 1 }}
            >
                <Text>
                    Here is where the modal will go
                </Text>

                <Button title="Open Modal" onPress={() => setVisible(true)} />
                
                <Modal
                visible= {visible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setVisible(false)}
                >
                <View style={styles.position}>
                    <View style={styles.modal}>
                        <Text>This is an example of a modal</Text>
                        <Button title="Close" onPress={() => setVisible(false)} />
                    </View>
                </View>
                </Modal>
            </LinearGradient>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: 'lightgreen'},
    position: {flex: 1, justifyContent: 'center', alignItems: 'center',},
    modal: {backgroundColor: 'white', padding: 20, borderRadius: 8, width: '50%', opacity: 0.8},
})

export default ModalPage;