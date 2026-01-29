import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

  // Date du jour
  const today = new Date().toLocaleDateString();

  return (
      <View style={styles.container}>

        {/* Nom */}
        <Text style={styles.title}>Lucas Qin</Text>

        {/* Emoji */}
        <Text style={styles.emoji}>🔥</Text>

        {/* Date */}
        <Text style={styles.subtitle}>{today}</Text>

        {/* Bonus : Nom du cours */}
        <Text style={styles.course}>420-252-AH</Text>

        <StatusBar style="light" />
      </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0f172a',   // Bleu foncé
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#38bdf8',             // Bleu clair
    marginBottom: 10,
  },

  emoji: {
    fontSize: 40,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    color: '#e5e7eb',             // Gris clair
    marginBottom: 10,
  },

  course: {
    fontSize: 16,
    color: '#a78bfa',             // Mauve
  },

});
