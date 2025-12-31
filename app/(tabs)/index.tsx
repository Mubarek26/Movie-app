import { View, Text, Image, ScrollView, ActivityIndicator, FlatList } from 'react-native';
import { useCallback, useState } from 'react';
import '../../global.css';
import { images } from '../../constants/images';
import SearchBar from '../../components/SearchBar';
import { icons } from '../../constants/icons';
import { useRouter } from 'expo-router';
import { fetchMovies } from '../../services/api';
import useFetch from '../../services/useFetch';
import MovieCard from '../../components/MovieCard';
import { getTrendingMovies } from '../../services/appwrite';
import { useMemo } from 'react';
import TrendingCard from '@/components/TrendingCard';
export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError

  }=useFetch(getTrendingMovies)
  const fetchHome = useCallback(() => fetchMovies({ query: '' }), []);
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError }
    = useFetch(fetchHome);


  const uniqueMovies = useMemo(() => {
  const seen = new Set();

  return (trendingMovies || []).filter(movie => {
    if (seen.has(movie.title)) {
      return false;
    }
    seen.add(movie.title);
    return true;
  });
}, [trendingMovies]);
  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg}  className="absolute w-full h-full z-0"/>

      <ScrollView className='flex-1 px-5 '
      showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20,minHeight:"100%" }}
      >
        <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto' />
        {moviesLoading || trendingLoading ? (
          <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />
        ) : moviesError || trendingError ? (
          <Text className="text-red-500 mt-10 self-center">Error loading movies</Text>
        ) : (
          <View className='flex-1 mt-5'>
            <SearchBar
              onPress={() => router.push('/search')}
              placeholder="Search for a movie"
              value={search}
              onChangeText={setSearch}
                />
                {
                  trendingMovies && trendingMovies.length > 0 && (
                    <>
                      <View className='flex-row justify-between items-center mt-10 mb-5'>
                        <Text className='text-white text-xl font-bold'>Trending Movies</Text>
                        
                      </View>
                    </>
                  )
                }
                <>
                   <FlatList className='mb-4 mt-3'
                   horizontal
                   showsHorizontalScrollIndicator={false}
                    data={uniqueMovies || []}
                    renderItem={({
                    item,index
                  }) => (
                    <TrendingCard movie={item} index={index} />
                    )}
                  keyExtractor={(item, idx) => `${item.movie_id}-${idx}`}
                  />
                  <Text className='text-white text-xl font-bold '>Latest Movies</Text>
                 

                  

                  <FlatList
                    data={movies || []}
                    renderItem={({ item }) => (
                     <MovieCard {...item} />
                    )}
                    keyExtractor={(item, idx) => `${item.id}-${idx}`}
                    numColumns={3}
                    columnWrapperStyle={{
                      gap: 20,
                      paddingRight: 5,
                      justifyContent: 'flex-start',
                      marginBottom: 10
                    
                    }}
                    className='mt-2 pb-32'
                    scrollEnabled={false}
                  />
            </>
          </View>
        )}
        
      </ScrollView>
    </View>
  );
}
