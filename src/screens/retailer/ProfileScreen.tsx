import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function Screen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Screen Loading...</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FA' },
  text: { fontSize: 16, color: '#666' },
});
