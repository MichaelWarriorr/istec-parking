import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapaScreen() {
  const [location, setLocation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 1. O Estado das Vagas (As 40 coordenadas reais do ISTEC)
  const [vagas, setVagas] = useState([
    { id: '1', latitude: 38.768668426281046, longitude: -9.160171764241637, estado: 'livre' },
    { id: '2', latitude: 38.76864333108435, longitude: -9.160181151972822, estado: 'ocupado' },
    { id: '3', latitude: 38.76863287474978, longitude: -9.160177128659456, estado: 'livre' },
    { id: '4', latitude: 38.7686140533437, longitude: -9.160166399823815, estado: 'livre' },
    { id: '5', latitude: 38.76858843531076, longitude: -9.160166399823815, estado: 'ocupado' },
    { id: '6', latitude: 38.768543995844084, longitude: -9.160152988779268, estado: 'livre' },
    { id: '7', latitude: 38.76856543135497, longitude: -9.160161035405999, estado: 'livre' },
    { id: '8', latitude: 38.7684636905408, longitude: -9.160149595100556, estado: 'livre' },
    { id: '9', latitude: 38.76844382345378, longitude: -9.160142219026055, estado: 'livre' },
    { id: '10', latitude: 38.76841611408632, longitude: -9.16013283129487, estado: 'ocupado' },
    { id: '11', latitude: 38.7683852677967, longitude: -9.16011204417582, estado: 'livre' },
    { id: '12', latitude: 38.76836383223172, longitude: -9.160111373623595, estado: 'livre' },
    { id: '13', latitude: 38.768305276509, longitude: -9.160085222086723, estado: 'livre' },
    { id: '14', latitude: 38.76827286171324, longitude: -9.16011740859364, estado: 'ocupado' },
    { id: '15', latitude: 38.76826972479674, longitude: -9.160143560130509, estado: 'livre' },
    { id: '16', latitude: 38.76826972479674, longitude: -9.160175746637426, estado: 'livre' },
    { id: '17', latitude: 38.768325143634584, longitude: -9.160207933144344, estado: 'livre' },
    { id: '18', latitude: 38.76836383223172, longitude: -9.160218661979982, estado: 'ocupado' },
    { id: '19', latitude: 38.768435458362944, longitude: -9.160237437442351, estado: 'livre' },
    { id: '20', latitude: 38.76851492668713, longitude: -9.160256883456947, estado: 'livre' },
    { id: '21', latitude: 38.76856024281798, longitude: -9.160264228354823, estado: 'livre' },
    { id: '22', latitude: 38.7686173953701, longitude: -9.160274377924182, estado: 'ocupado' },
    { id: '23', latitude: 38.768646128139785, longitude: -9.16034568426885, estado: 'livre' },
    { id: '24', latitude: 38.76864089997288, longitude: -9.160412739491594, estado: 'livre' },
    { id: '25', latitude: 38.76862573828675, longitude: -9.160466383669787, estado: 'livre' },
    { id: '26', latitude: 38.76862103293523, longitude: -9.160545508832625, estado: 'ocupado' },
    { id: '27', latitude: 38.768596983354996, longitude: -9.160683642603285, estado: 'livre' },
    { id: '28', latitude: 38.768587572647846, longitude: -9.160748015617118, estado: 'livre' },
    { id: '29', latitude: 38.76865432893778, longitude: -9.160908501413076, estado: 'livre' },
    { id: '30', latitude: 38.76866164836994, longitude: -9.160891067055163, estado: 'ocupado' },
    { id: '31', latitude: 38.76865694302079, longitude: -9.160858209996018, estado: 'livre' },
    { id: '32', latitude: 38.76867576441554, longitude: -9.160823341280192, estado: 'livre' },
    { id: '33', latitude: 38.76867315033324, longitude: -9.160820659071282, estado: 'livre' },
    { id: '34', latitude: 38.76866739935182, longitude: -9.160852175025973, estado: 'ocupado' },
    { id: '35', latitude: 38.76867471878264, longitude: -9.160823341280192, estado: 'livre' },
    { id: '36', latitude: 38.76867628723199, longitude: -9.160796519191095, estado: 'livre' },
    { id: '37', latitude: 38.76867681004844, longitude: -9.160769697102, estado: 'livre' },
    { id: '38', latitude: 38.76868569792745, longitude: -9.160735498938399, estado: 'ocupado' },
    { id: '39', latitude: 38.76868831200932, longitude: -9.160710017953756, estado: 'livre' },
    { id: '40', latitude: 38.76869772270319, longitude: -9.160677160894611, estado: 'livre' },
  ]);

  // 2. Tipagem adicionada ao TypeScript (: string)
  const atualizarEstadoVaga = (idClicado: string, novoEstado: string) => {
    setVagas((vagasAtuais) =>
      vagasAtuais.map((vaga) => (vaga.id === idClicado ? { ...vaga, estado: novoEstado } : vaga))
    );
  };

  // 3. Tipagem adicionada ao TypeScript (: any)
  const lidarComCliqueNaVaga = (vagaClicada: any) => {
    if (vagaClicada.estado === 'livre') {
      Alert.alert('Lugar Disponível', `Queres reservar o Lugar ${vagaClicada.id}?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Reservar', onPress: () => atualizarEstadoVaga(vagaClicada.id, 'ocupado') },
      ]);
    } else {
      Alert.alert('Lugar Ocupado', `Queres sair e libertar o Lugar ${vagaClicada.id}?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', onPress: () => atualizarEstadoVaga(vagaClicada.id, 'livre') },
      ]);
    }
  };

  // 4. GPS usando a função async limpa
  useEffect(() => {
    async function carregarGPS() {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('A permissão para aceder à localização foi negada.');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    }

    carregarGPS();
  }, []);

  if (errorMsg) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{errorMsg}</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#521111" />
        <Text style={styles.loadingText}>A obter sinal de GPS...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 38.7685,
          longitude: -9.1605,
          latitudeDelta: 0.0015,
          longitudeDelta: 0.0015,
        }}
        showsUserLocation={true}
      >
        {vagas.map((vaga) => (
          <Marker
            key={`${vaga.id}-${vaga.estado}`}
            coordinate={{
              latitude: vaga.latitude,
              longitude: vaga.longitude,
            }}
            pinColor={vaga.estado === 'livre' ? 'green' : 'red'}
            title={`Lugar ${vaga.id}`}
            onPress={() => lidarComCliqueNaVaga(vaga)}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  map: { width: '100%', height: '100%' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, fontSize: 16, color: '#1A1A1A' },
  errorText: { fontSize: 16, color: 'red', textAlign: 'center' },
});
