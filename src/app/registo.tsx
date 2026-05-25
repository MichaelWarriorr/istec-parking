import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function RegistoScreen() {
  const [numero, setNumero] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [telemovel, setTelemovel] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/istec_logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Número de Aluno</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 22400..."
          value={numero}
          onChangeText={setNumero}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry={true}
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="O teu nome..."
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Telemóvel</Text>
        <TextInput
          style={styles.input}
          placeholder="9xxxxxxxx"
          value={telemovel}
          onChangeText={setTelemovel}
          keyboardType="phone-pad"
        />

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/mapa')}>
          <Text style={styles.buttonText}>REGISTAR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkContainer} onPress={() => router.back()}>
          <Text style={styles.linkText}>Já tem conta? Faça login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 25, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 25 },
  logoImage: { width: 240, height: 90 },
  formContainer: { width: '100%', paddingHorizontal: 10 },
  label: { fontSize: 14, color: '#1A1A1A', marginBottom: 6, fontWeight: '700' },
  input: {
    backgroundColor: '#EAEAEA',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 15,
    color: '#1A1A1A',
  },
  button: {
    backgroundColor: '#521111',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { color: '#1A1A1A', fontSize: 14, fontWeight: '600' },
});
