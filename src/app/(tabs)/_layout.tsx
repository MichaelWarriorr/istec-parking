import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // A ferramenta mágica

export default function TabLayout() {
  // Isto vai ler a altura exata dos botões virtuais do teu telemóvel
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#521111',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarStyle: {
          // Em vez de um tamanho fixo, somamos 60px à altura dos botões do teu Android
          height: 60 + insets.bottom,
          // Empurra os ícones da nossa app para cima exatamente a medida dos botões do sistema
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 8,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#EAEAEA',
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen
        name="mapa"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={26} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="carteira"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="credit-card" color={color} />,
        }}
      />
      <Tabs.Screen
        name="botao-p"
        options={{
          title: '',
          tabBarIcon: () => (
            <View style={[styles.pButton, { marginBottom: insets.bottom > 0 ? 0 : 20 }]}>
              <FontAwesome size={24} name="product-hunt" color="#fff" />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={26} name="user" color={color} />,
        }}
      />
      <Tabs.Screen
        name="definicoes"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={26} name="gear" color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  pButton: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#0052cc',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#F5F5F5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
