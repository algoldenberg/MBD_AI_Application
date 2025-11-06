import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { getUsers } from '../../lib/api';

export default function Index() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    getUsers().then(setUsers).catch((e) => console.log('fetch error', e));
  }, []);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#000' }}>
      <Text style={{ fontSize: 20, marginBottom: 10, color: '#fff' }}>Users from API:</Text>
      {users.length > 0 ? (
        <FlatList
          data={users}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Text style={{ fontSize: 16, color: '#fff' }}>
              {item.name} ({item.email})
            </Text>
          )}
        />
      ) : (
        <Text style={{ color: '#fff' }}>No users found</Text>
      )}
    </View>
  );
}
