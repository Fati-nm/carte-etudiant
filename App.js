import React from 'react';
import { Image, StyleSheet, Text, View, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      
      {/* Header au centre de la page */}
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.titleContainer}>
          <Text style={styles.schoolName}>EMSI MAARIF</Text>
        </View>
      </View>

      {/* Carte d'informations */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>INFORMATIONS ÉTUDIANT</Text>
          <View style={styles.divider} />
        </View>
        
        {/* Informations centrées */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>Nom</Text>
            <Text style={styles.value}>Nouaimi</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.label}>Prénom</Text>
            <Text style={styles.value}>Fatima Ezzhrae</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.label}>Année universitaire</Text>
            <Text style={styles.value}>2025 / 2026</Text>
          </View>
        </View>
      </View>

      {/* Pied de page */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Document généré le {new Date().toLocaleDateString('fr-FR')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },
  titleContainer: {
    alignItems: 'center',
  },
  schoolName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 8,
    fontWeight: '500',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 12,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    width: '90%',
    alignItems: 'center',
  },
  cardHeader: {
    marginBottom: 25,
    alignItems: 'center',
    width: '100%',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#475569',
    letterSpacing: 1,
    textAlign: 'center',
  },
  divider: {
    height: 2,
    backgroundColor: '#3b82f6',
    marginTop: 10,
    width: '40%',
    borderRadius: 2,
  },
  infoContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    width: '100%',
  },
  label: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
    textAlign: 'left',
  },
  value: {
    fontSize: 17,
    color: '#1e293b',
    fontWeight: '600',
    textAlign: 'right',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f1f5f9',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    fontWeight: '500',
  },
});