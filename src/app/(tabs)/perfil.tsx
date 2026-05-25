import React from 'react';
import { Image, ImageBackground, Platform, StatusBar, StyleSheet, Text, View } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      {/* 1. Imagem de Fundo (Natureza como no Figma) */}
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1000&auto=format&fit=crop',
        }}
        style={styles.headerBackground}
      >
        <Text style={styles.headerTitle}>Perfil</Text>
      </ImageBackground>

      {/* 2. Contentor de Informação (BRANCO com cantos arredondados) */}
      <View style={styles.infoContainer}>
        {/* 3. Bloco do Avatar e Nome */}
        <View style={styles.profileHeader}>
          {/* Fotografia de Perfil Circular */}
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png',
              }}
              style={styles.avatarImage}
            />
          </View>

          {/* Caixa de Texto (Alinhada centralmente com o Avatar) */}
          <View style={styles.nameBox}>
            <Text style={styles.nome}>Miguel Guerreiro</Text>
            <Text style={styles.curso}>Engenharia Informática</Text>
          </View>
        </View>

        {/* 4. Estatísticas / Dados */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statTitle}>Matrícula</Text>
            <Text style={styles.statValue}>AA-00-BB</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statBox}>
            <Text style={styles.statTitle}>Saldo</Text>
            <Text style={styles.statValue}>12,50 €</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EAEAEA' },
  headerBackground: {
    height: 180,
    width: '100%',
    justifyContent: 'flex-start',
    // O "|| 0" é a correção mágica para o TypeScript não dar erro no Android
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 20 : 50,
    paddingLeft: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  infoContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    marginTop: -40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -55,
    marginBottom: 35,
  },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#fff',
    padding: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  avatarImage: { width: '100%', height: '100%', borderRadius: 50 },
  nameBox: { marginLeft: 20, flex: 1 },
  nome: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  curso: { fontSize: 13, color: '#666', marginTop: 3, fontWeight: '600' },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 25,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statTitle: { fontSize: 14, color: '#666', fontWeight: '600', marginBottom: 8 },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#521111' },
  divider: { width: 1, backgroundColor: '#EAEAEA', height: '80%', alignSelf: 'center' },
});
