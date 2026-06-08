import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AdminScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Painel Admin</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Restrito</Text>
        </View>
      </View>

      {/* Estatísticas em Tempo Real */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#e6f7ff' }]}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Vagas Livres</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#ffe6e6' }]}>
          <Text style={styles.statNumber}>28</Text>
          <Text style={styles.statLabel}>Vagas Ocupadas</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ações Rápidas</Text>

      {/* Grelha de Botões de Administração */}
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconBg, { backgroundColor: '#f0e6ff' }]}>
            <FontAwesome name="car" size={24} color="#6600cc" />
          </View>
          <Text style={styles.actionText}>Forçar Libertação</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconBg, { backgroundColor: '#e6ffe6' }]}>
            <FontAwesome name="users" size={24} color="#009900" />
          </View>
          <Text style={styles.actionText}>Gerir Alunos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconBg, { backgroundColor: '#fff0e6' }]}>
            <FontAwesome name="warning" size={24} color="#cc5200" />
          </View>
          <Text style={styles.actionText}>Bloquear Cancela</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <View style={[styles.iconBg, { backgroundColor: '#e6f2ff' }]}>
            <FontAwesome name="bar-chart" size={24} color="#0066cc" />
          </View>
          <Text style={styles.actionText}>Relatórios</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Alertas Recentes</Text>
      <View style={styles.alertBox}>
        <FontAwesome name="exclamation-circle" size={20} color="#d9534f" />
        <Text style={styles.alertText}>
          Viatura estacionada irregularmente no lugar 14 há mais de 24h.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 25, paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  badge: {
    backgroundColor: '#d9534f',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: { color: '#fff', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' },

  statsContainer: { flexDirection: 'row', gap: 15, marginBottom: 35 },
  statCard: { flex: 1, padding: 20, borderRadius: 15, alignItems: 'center' },
  statNumber: { fontSize: 36, fontWeight: 'bold', color: '#1A1A1A' },
  statLabel: { fontSize: 14, color: '#666', fontWeight: '600', marginTop: 5 },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 15 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 15, marginBottom: 35 },
  actionBtn: {
    width: '47%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconBg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', textAlign: 'center' },

  alertBox: {
    flexDirection: 'row',
    backgroundColor: '#fbeeee',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  alertText: { flex: 1, marginLeft: 10, color: '#d9534f', fontWeight: '600', fontSize: 14 },
});
