/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StatusBar,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { TTag } from '@client/shared/api-interface';
// import { fetchTags } from "@client/shared/data-access"
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../components/HomeScreen';
import SettingsScreen from '../components/SettingsScreen';

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const dummyTags: TTag[] = [
  {
    id: '4',
    name: 'New Tag',
    verb: 'to',
    created_at: new Date(),
    last_used_at: new Date(),
    use_count: 0,
    user_id: '1',
  },
  {
    id: '2',
    name: 'Share',
    verb: 'to',
    created_at: new Date(),
    last_used_at: new Date(),
    use_count: 0,
    user_id: '1',
  },
  {
    id: 'asfd',
    name: 'New Tag',
    verb: 'to',
    created_at: new Date(),
    last_used_at: new Date(),
    use_count: 0,
    user_id: '1',
  },
];

const fetchTags = async () => {
  return dummyTags;
};

export const App = () => {
  const [isLoading, setLoading] = useState(true);

  const [tags, setTags] = useState<TTag[]>(dummyTags);

  useEffect(() => {
    const handleFetchTags = async () => {
      const fetchedTags = await fetchTags();
      console.log('Fetched tags:', fetchedTags); // Debug log
      setTags(fetchedTags);
      setLoading(false);
    };

    handleFetchTags();
  }, []);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <MyTabs />
      <SafeAreaView
        style={{
          flex: 1,
        }}
      >
        <View style={{ flex: 1, padding: 24, backgroundColor: 'yellow' }}>
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <FlatList
              data={tags}
              keyExtractor={({ id }) => id}
              renderItem={({ item }) => (
                <Text>
                  TAG HERE:
                  {item.name}, {item.use_count}
                </Text>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </>
  );
};


export default App;

