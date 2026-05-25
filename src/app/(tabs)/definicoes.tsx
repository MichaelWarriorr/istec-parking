import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DefinicoesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Ajustes</Text>

      <View style={styles.menuContainer}>
        {/* Item 1 */}
        <TouchableOpacity style={styles.menuItem}>
          <FontAwesome name="gear" size={24} color="#1A1A1A" style={styles.icon} />
          <Text style={styles.menuText}>Definições da Conta</Text>
          <FontAwesome name="angle-right" size={24} color="#ccc" />
        </TouchableOpacity>

        {/* Separador */}
        <View style={styles.separator} />

        {/* Item 2 */}
        <TouchableOpacity style={styles.menuItem}>
          <FontAwesome name="bell-o" size={24} color="#1A1A1A" style={styles.icon} />
          <Text style={styles.menuText}>Notificações</Text>
          <FontAwesome name="angle-right" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Botão de Terminar Sessão (Extra) */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Terminar Sessão</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 25, paddingTop: 60 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 30 },
  menuContainer: { backgroundColor: '#fff', borderRadius: 15, paddingHorizontal: 20 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20 },
  icon: { width: 35, textAlign: 'center' },
  menuText: { flex: 1, fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginLeft: 10 },
  separator: { height: 1, backgroundColor: '#EAEAEA', marginLeft: 45 },
  logoutButton: {
    marginTop: 40,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#ffe6e6',
    alignItems: 'center',
  },
  logoutText: { color: '#d9534f', fontSize: 16, fontWeight: 'bold' },
});
