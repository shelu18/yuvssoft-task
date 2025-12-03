import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const MatchListItem = ({ match }) => {
  const { PairMatch, Picture, LastText, LastTime, Unread, New } = match;

  // Format timestamp to readable time
  const formatTime = (timestamp) => {
    const date = new Date(parseInt(timestamp) * 1000);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    
    return `${hours}:${minutesStr}${ampm}`;
  };

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: Picture.trim() }} 
          style={styles.image}
          defaultSource={require('../../assets/icon.png')}
        />
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.pairName}>{PairMatch}</Text>
          <View style={styles.rightContainer}>
            <Text style={styles.time}>{formatTime(LastTime)}</Text>
          </View>
        </View>
        
        <View style={styles.messageRow}>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {LastText}
          </Text>
          {New === 'true' && (
            <View style={styles.newBadge}>
              <Text style={styles.newText}>NEW</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#F8F9FA',
    marginBottom: 1,
  },
  imageContainer: {
    marginRight: 14,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E8E9EB',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  pairName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  newBadge: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  newText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default MatchListItem;
