import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Button mode="contained" onPress={() => navigation.navigate('Details')}>
        Press me!
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default HomeScreen;