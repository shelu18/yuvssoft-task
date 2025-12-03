import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MatchListItem from '../components/MatchListItem';

const { width } = Dimensions.get('window');

const DynamicTabScreen = () => {
  const [tabData, setTabData] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Simulating API call with the provided data
      // In production, replace this with actual API call: await fetch('YOUR_API_URL')
      const apiResponse = [
        {
          pair: "You & Sohini",
          Matches: [
            {
              PairMatch: "Nakul & Nitin",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "Hey Girls 8PM @ Bob's Indranagar would be great",
              LastTime: "1682408122",
              Unread: "2",
              New: "true"
            },
            {
              PairMatch: "Rahul & Priya",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "Looking forward to meeting you both!",
              LastTime: "1682408100",
              Unread: "0",
              New: "false"
            },
            {
              PairMatch: "Amit & Neha",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "That sounds perfect!",
              LastTime: "1682408050",
              Unread: "1",
              New: "true"
            }
          ]
        },
        {
          pair: "You & Rohini",
          Matches: [
            {
              PairMatch: "Vikram & Anjali",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "We should definitely catch up soon",
              LastTime: "1682407000",
              Unread: "3",
              New: "true"
            },
            {
              PairMatch: "Karan & Simran",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "Thanks for the recommendation!",
              LastTime: "1682406800",
              Unread: "0",
              New: "false"
            }
          ]
        },
        {
          pair: "You & Namrata",
          Matches: [
            {
              PairMatch: "Arjun & Meera",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "See you there!",
              LastTime: "1682405000",
              Unread: "1",
              New: "false"
            },
            {
              PairMatch: "Rohan & Diya",
              Picture: "https://www.shutterstock.com/image-photo/profile-side-young-couple-flower-600w-557741665.jpg",
              LastText: "Can't wait for the weekend",
              LastTime: "1682404500",
              Unread: "2",
              New: "true"
            }
          ]
        }
      ];

      setTabData(apiResponse);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const renderTabButton = ({ item, index }) => {
    const isActive = activeTab === index;
    const unreadCount = item.Matches.reduce(
      (acc, match) => acc + parseInt(match.Unread || 0),
      0
    );

    return (
      <TouchableOpacity
        style={[styles.tabButton, isActive && styles.activeTabButton]}
        onPress={() => setActiveTab(index)}
      >
        <Text style={[styles.tabText, isActive && styles.activeTabText]}>
          {item.pair}
        </Text>
        {unreadCount > 0 && isActive && (
          <View style={styles.tabBadge}>
            <Text style={styles.tabBadgeText}>{unreadCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderMatchItem = ({ item }) => <MatchListItem match={item} />;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B6B" />
        <Text style={styles.loadingText}>Loading matches...</Text>
      </View>
    );
  }

  if (tabData.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No matches found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.safeTipsButton}>
          <Ionicons name="shield-checkmark" size={14} color="#000" />
          <Text style={styles.safeTipsText}>Safe Dating Tips</Text>
        </TouchableOpacity>
      </View>

      {/* Dynamic Tab Navigation */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabContainer}
        contentContainerStyle={styles.tabContentContainer}
      >
        {tabData.map((item, index) => (
          <View key={index}>
            {renderTabButton({ item, index })}
          </View>
        ))}
      </ScrollView>

      {/* Content for Active Tab */}
      <FlatList
        data={tabData[activeTab]?.Matches || []}
        renderItem={renderMatchItem}
        keyExtractor={(item, index) => `${activeTab}-${index}`}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyTabContainer}>
            <Text style={styles.emptyTabText}>No matches in this tab</Text>
          </View>
        }
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="star-outline" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Liked You</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Ionicons name="chatbubbles" size={24} color="#EC4899" />
          <Text style={[styles.navText, styles.activeNavText]}>Chat</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={24} color="#9CA3AF" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  header: {
    backgroundColor: '#F8F9FA',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  safeTipsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  safeTipsText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#000',
    marginLeft: 6,
  },
  tabContainer: {
    backgroundColor: '#F8F9FA',
    maxHeight: 50,
  },
  tabContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 6,
    borderRadius: 0,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    position: 'relative',
  },
  activeTabButton: {
    backgroundColor: 'transparent',
    borderBottomColor: '#8B5CF6',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  activeTabText: {
    color: '#8B5CF6',
    fontWeight: '600',
  },
  tabBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  tabBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 80,
  },
  emptyTabContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTabText: {
    fontSize: 16,
    color: '#999',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeNavItem: {
    // Active state styling
  },
  navText: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: 4,
  },
  activeNavText: {
    color: '#EC4899',
    fontWeight: '600',
  },
});

export default DynamicTabScreen;
