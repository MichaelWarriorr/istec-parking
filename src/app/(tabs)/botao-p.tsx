import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BotaoPScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.qrPlaceholder}>
        <FontAwesome name="qrcode" size={100} color="#521111" />
        <Text style={styles.qrText}>Aponte para o ecrã da cancela</Text>
      </View>

      <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.actionText}>Abrir Cancela Manualmente</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  qrPlaceholder: {
    width: 300,
    height: 300,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 40,
    borderWidth: 2,
    borderColor: '#EAEAEA',
    borderStyle: 'dashed',
  },
  qrText: { marginTop: 20, fontSize: 16, color: '#666', fontWeight: '600' },
  actionButton: {
    backgroundColor: '#521111',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
  },
  actionText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
