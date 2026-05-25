import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CarteiraScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.pageTitle}>Carteira</Text>

      <View style={styles.cardInfo}>
        <Text style={styles.cardLabel}>Saldo Disponível</Text>
        <Text style={styles.cardBalance}>12,50 €</Text>
        <View style={styles.addMoneyBtn}>
          <Text style={styles.addMoneyText}>+ Carregar Saldo</Text>
        </View>
      </View>

      <Text style={styles.historyTitle}>Últimos Estacionamentos</Text>

      <View style={styles.historyItem}>
        <View style={styles.iconBg}>
          <FontAwesome name="car" size={16} color="#521111" />
        </View>
        <View style={styles.historyText}>
          <Text style={styles.historyLocal}>Parque Lumiar (ISTEC)</Text>
          <Text style={styles.historyDate}>Ontem, 09:30 - 13:00</Text>
        </View>
        <Text style={styles.historyPrice}>-1,20 €</Text>
      </View>

      <View style={styles.historyItem}>
        <View style={styles.iconBg}>
          <FontAwesome name="car" size={16} color="#521111" />
        </View>
        <View style={styles.historyText}>
          <Text style={styles.historyLocal}>Parque Lumiar (ISTEC)</Text>
          <Text style={styles.historyDate}>12 de Maio, 10:00 - 18:00</Text>
        </View>
        <Text style={styles.historyPrice}>-2,50 €</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 25, paddingTop: 60 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 25 },
  cardInfo: {
    backgroundColor: '#521111',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 35,
  },
  cardLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  cardBalance: { color: '#fff', fontSize: 42, fontWeight: 'bold', marginVertical: 10 },
  addMoneyBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 10,
    borderRadius: 10,
    width: 140,
    alignItems: 'center',
    marginTop: 5,
  },
  addMoneyText: { color: '#fff', fontWeight: 'bold' },
  historyTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 15 },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fbeeee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyText: { flex: 1, marginLeft: 15 },
  historyLocal: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  historyDate: { fontSize: 13, color: '#666', marginTop: 2 },
  historyPrice: { fontSize: 16, fontWeight: 'bold', color: '#d9534f' },
});
