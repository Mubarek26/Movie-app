import {
  Image,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';

import { images } from '../../constants/images';
import { fetchMovies } from '../../services/api';
import useFetch from '../../services/useFetch';
import MovieCard from '../../components/MovieCard';
import { icons } from '../../constants/icons';
import SearchBar from '../../components/SearchBar';
import { updateSearchCount } from '../../services/appwrite';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');

  const fetchFn = useCallback(() => fetchMovies({ query: submittedQuery }), [submittedQuery]);

  const { data: movies, loading, error, reset } = useFetch(
    fetchFn,
    submittedQuery.trim() !== ''
  );
  useEffect(() => {
    const q = searchQuery.trim();

    if (q === '') {
      reset();
      setSubmittedQuery('');
      return;
    }
    const t = setTimeout(() => {
      setSubmittedQuery(q);
    }, 600);
    return () => clearTimeout(t);
  }, [searchQuery, reset]);

  // Update metrics when we have a submitted query and results
    useEffect(() => {
        const q = submittedQuery.trim();
        if (!q) return;
        if (!movies || movies.length === 0) return;
        const run = async () => {
            if (movies?.length > 0 && movies[0]) {
                try {
                    await updateSearchCount(q, movies[0]);
                } catch (e) {
                    // ignore/update logging as needed
                }
            }
        };
        run();
    }, [submittedQuery, movies]);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full h-full z-0"
        resizeMode="cover"
      />

      {/* 🔥 Loading Overlay */}
      {loading && (
        <View className="absolute inset-0 justify-center items-center bg-black/40 z-50">
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      <FlatList
        data={movies || []}
        keyExtractor={(item, idx) => `${item.id}-${idx}`}
        numColumns={3}
              renderItem={({ item }) => <MovieCard {...item} />}
              ListEmptyComponent={<Text className="text-white text-center px-5 mb-5">No results found.</Text>}
        columnWrapperStyle={{
          gap: 20,
          paddingRight: 5, 
          justifyContent: 'flex-start',
          marginBottom: 10,
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <View className="px-5 w-full mt-20 mb-5">
              <Image
                source={icons.logo}
                className="w-12 h-10 mx-auto"
              />

              <View className="mt-5">
                <SearchBar
                  value={searchQuery}
                  onChangeText={(text: string) => setSearchQuery(text)}
                  onPress={() => setSubmittedQuery(searchQuery.trim())}
                  placeholder="Search Movies"
                />
              </View>
            </View>

            {/* 🔴 Error */}
            {error && (
              <Text className="text-red-500 text-center">
                Error: {error.message}
              </Text>
            )}

            {/* 🔍 Search Result Title */}
            {!loading &&
              !error &&
              submittedQuery.trim() &&
              movies?.length > 0 && (
                <Text className="text-white text-xl font-bold px-5 mb-5">
                  Search results for{' '}
                  <Text className="text-accent">
                    {submittedQuery}
                  </Text>
                </Text>
              )}
            {/* 🟡 Empty state */}
            {!loading && !error && submittedQuery.trim() && (!movies || movies.length === 0) && (
              <Text className="text-white text-center px-5 mb-5">No results found.</Text>
            )}
          </>
        }
      />
    </View>
  );
};

export default Search;
