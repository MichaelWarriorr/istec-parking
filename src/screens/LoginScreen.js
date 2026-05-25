import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [numeroAluno, setNumeroAluno] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Cabeçalho / Logótipo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>ISTEC</Text>
        <Text style={styles.subLogoText}>PARKING</Text>
      </View>

      {/* Formulário */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Número de Aluno</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 22400..."
          value={numeroAluno}
          onChangeText={setNumeroAluno}
          keyboardType="numeric" // Abre o teclado numérico automaticamente
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        {/* Botão de Login */}
        <TouchableOpacity
          style={styles.button}
          // Quando clicado, navega para a página 'Mapa'
          onPress={() => navigation.navigate('Mapa')}
        >
          <Text style={styles.buttonText}>ENTRAR</Text>
        </TouchableOpacity>

        {/* Link para Registo */}
        <TouchableOpacity style={styles.linkContainer}>
          <Text style={styles.linkText}>Não tens conta? </Text>
          <Text style={styles.linkTextBold}>Regista-te aqui</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// Estilos baseados no design Figma (Cores ISTEC)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 30,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoText: {
    fontSize: 54,
    fontWeight: 'bold',
    color: '#8B0000', // Vermelho bordô do ISTEC
    letterSpacing: 2,
  },
  subLogoText: {
    fontSize: 16,
    color: '#4A4A4A',
    fontWeight: '600',
    letterSpacing: 4,
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 25,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#8B0000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  linkText: {
    color: '#4A4A4A',
    fontSize: 15,
  },
  linkTextBold: {
    color: '#8B0000',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
