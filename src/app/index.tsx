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

export default function LoginScreen() {
  const [numeroAluno, setNumeroAluno] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Logótipo Oficial do ISTEC */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/istec_logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      {/* Formulário estilo Figma */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Número de Aluno</Text>
        <TextInput
          style={styles.input}
          placeholder="Insira o seu número..."
          placeholderTextColor="#A0A0A0"
          value={numeroAluno}
          onChangeText={setNumeroAluno}
          keyboardType="numeric"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Insira a sua senha..."
          placeholderTextColor="#A0A0A0"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        {/* Botão de Login Bordô */}
        <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/mapa')}>
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>

        {/* Link para o Registo */}
        <TouchableOpacity style={styles.linkContainer} onPress={() => router.push('/registo')}>
          <Text style={styles.linkText}>Não tem conta? Crie uma</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 30, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logoImage: { width: 280, height: 110 },
  formContainer: { width: '100%', paddingHorizontal: 10 },
  label: {
    fontSize: 14,
    color: '#1A1A1A',
    marginBottom: 8,
    fontWeight: '700',
    fontFamily: 'System',
  },
  input: {
    backgroundColor: '#EAEAEA',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 20,
    fontSize: 15,
    color: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#DCDCDCD',
  },
  button: {
    backgroundColor: '#521111',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  linkContainer: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#1A1A1A', fontSize: 14, fontWeight: '600' },
});
