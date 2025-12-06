import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const handleUpload = () => {
    // We'll implement this in Week 2
    alert('Image upload coming in Week 2!');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#0066CC', '#0052A3']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>PneumoAI</Text>
        <Text style={styles.headerSubtitle}>Lung X-Ray Analysis</Text>
      </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {/* Medical Disclaimer Card */}
        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimerIcon}>⚕️</Text>
          <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
          <Text style={styles.disclaimerText}>
            This app provides AI-assisted analysis for educational purposes only. 
            Always consult qualified healthcare professionals for medical decisions.
          </Text>
        </View>

        {/* Main Upload Button */}
        <TouchableOpacity 
          style={styles.uploadButton}
          onPress={handleUpload}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#0066CC', '#0052A3']}
            style={styles.uploadButtonGradient}
          >
            <Text style={styles.uploadIcon}>📷</Text>
            <Text style={styles.uploadButtonText}>Upload Chest X-Ray</Text>
            <Text style={styles.uploadButtonSubtext}>Tap to select image</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Info Cards */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🤖</Text>
            <Text style={styles.infoTitle}>AI Analysis</Text>
            <Text style={styles.infoText}>
              Advanced machine learning model trained on thousands of chest X-rays
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>⚡</Text>
            <Text style={styles.infoTitle}>Fast Results</Text>
            <Text style={styles.infoText}>
              Get analysis results in seconds, not days
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🔒</Text>
            <Text style={styles.infoTitle}>Private & Secure</Text>
            <Text style={styles.infoText}>
              Your images are processed securely and not stored
            </Text>
          </View>
        </View>

        {/* How it Works */}
        <View style={styles.howItWorksSection}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          
          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Upload X-Ray</Text>
              <Text style={styles.stepText}>Take a photo or select from gallery</Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>AI Analysis</Text>
              <Text style={styles.stepText}>Our model analyzes the image</Text>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>View Results</Text>
              <Text style={styles.stepText}>Get detailed findings and recommendations</Text>
            </View>
          </View>
        </View>

        {/* Bottom Warning */}
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            ⚠️ Not a substitute for professional medical diagnosis
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E0F0FF',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  disclaimerCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  disclaimerIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  disclaimerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#CC8400',
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 14,
    color: '#996300',
    lineHeight: 20,
  },
  uploadButton: {
    marginBottom: 30,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  uploadButtonGradient: {
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  uploadIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  uploadButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  uploadButtonSubtext: {
    fontSize: 14,
    color: '#E0F0FF',
  },
  infoSection: {
    marginBottom: 30,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoIcon: {
    fontSize: 35,
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  howItWorksSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0066CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
    justifyContent: 'center',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  stepText: {
    fontSize: 14,
    color: '#666666',
  },
  warningBox: {
    backgroundColor: '#FFE5E5',
    borderRadius: 10,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FF4444',
  },
  warningText: {
    fontSize: 13,
    color: '#CC0000',
    textAlign: 'center',
    fontWeight: '600',
  },
});