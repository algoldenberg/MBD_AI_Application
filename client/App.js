import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { getUsers } from './lib/api';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Users from API:</Text>
      {users.length > 0 ? (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Text style={{ fontSize: 16 }}>{item.name} ({item.email})</Text>
          )}
        />
      ) : (
        <Text>No users found</Text>
      )}
    </View>
  );
}
