import { getTouristProfiles, TouristProfile } from '@/services/touristProfileService';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TouristProfilesScreen() {
  const [profiles, setProfiles] = useState<TouristProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadProfiles = async () => {
    try {
      setLoading(true);
      const fetchedProfiles = await getTouristProfiles();
      setProfiles(fetchedProfiles);
    } catch (error) {
      console.error('Error loading profiles:', error);
      Alert.alert('Error', 'Failed to load tourist profiles. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProfiles();
    setRefreshing(false);
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  const renderProfileItem = ({ item }: { item: TouristProfile }) => (
    <TouchableOpacity style={styles.profileCard}>
      <View style={styles.profileHeader}>
        <Image source={{ uri: (item as any).profileImageLink || (item as any).photoURL }} style={styles.profilePhoto} />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{item.fullName}</Text>
          <Text style={styles.profileNationality}>{item.nationality}</Text>
          <Text style={styles.profilePassport}>Passport: {item.passportNumber}</Text>
          <View style={styles.profileMeta}>
            <Text style={styles.profileAge}>Age: {item.age}</Text>
            <Text style={styles.profileGender}>{item.gender}</Text>
          </View>
        </View>
        <View style={styles.profileStatus}>
          {item.verified ? (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          ) : (
            <View style={styles.pendingBadge}>
              <Ionicons name="time" size={20} color="#FF9800" />
              <Text style={styles.pendingText}>Pending</Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.profileFooter}>
        <Text style={styles.createdDate}>
          Created: {formatDate(item.createdAt)}
        </Text>
        {item.blockchainId && (
          <Text style={styles.blockchainId}>
            🔗 Blockchain ID: {item.blockchainId.slice(0, 8)}...
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="person-add" size={60} color="#ccc" />
      <Text style={styles.emptyTitle}>No Tourist Profiles Yet</Text>
      <Text style={styles.emptySubtitle}>
        Create your first digital tourist ID to get started
      </Text>
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => router.push('/profile/personal-id')}
      >
        <Text style={styles.createButtonText}>Create Personal ID</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Tourist Profiles</Text>
        <TouchableOpacity
          onPress={() => router.push('/profile/personal-id')}
          style={styles.addButton}
        >
          <Ionicons name="add" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Statistics */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{profiles.length}</Text>
          <Text style={styles.statLabel}>Total Profiles</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {profiles.filter(p => p.verified).length}
          </Text>
          <Text style={styles.statLabel}>Verified</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {profiles.filter(p => p.blockchainId).length}
          </Text>
          <Text style={styles.statLabel}>On Blockchain</Text>
        </View>
      </View>

      {/* Profile List */}
      <FlatList
        data={profiles}
        renderItem={renderProfileItem}
        keyExtractor={(item) => item.id || ''}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={!loading ? EmptyState : null}
        contentContainerStyle={profiles.length === 0 ? styles.emptyContainer : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    flex: 1,
  },
  addButton: {
    padding: 4,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 16,
    marginBottom: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  profileCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  profilePhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  profileNationality: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  profilePassport: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  profileMeta: {
    flexDirection: 'row',
  },
  profileAge: {
    fontSize: 12,
    color: '#888',
    marginRight: 12,
  },
  profileGender: {
    fontSize: 12,
    color: '#888',
  },
  profileStatus: {
    alignItems: 'flex-end',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 12,
    color: '#4CAF50',
    marginLeft: 4,
    fontWeight: '500',
  },
  pendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingText: {
    fontSize: 12,
    color: '#FF9800',
    marginLeft: 4,
    fontWeight: '500',
  },
  profileFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  createdDate: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  blockchainId: {
    fontSize: 12,
    color: '#007AFF',
    fontFamily: 'monospace',
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  createButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
