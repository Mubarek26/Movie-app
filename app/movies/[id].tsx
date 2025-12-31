import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import useFetch from '../../services/useFetch';
import { fetchMoviesDetails } from '../../services/api';
import { useCallback } from 'react';
import { icons } from '@/constants/icons';
type Params = {
    id: string
 }
const MovieDetails = () => {
  const { id } = useLocalSearchParams<Params>()
  const router = useRouter()
  const fetchMovieDetails = useCallback(() => fetchMoviesDetails(id as string), [id]);
  const { data: movie, loading, error } = useFetch(fetchMovieDetails);
  return (
    <View className='flex-1 bg-primary'>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View>
          <Image source={{uri: `https://image.tmdb.org/t/p/w500/${movie?.poster_path}`}} className='w-full h-[550px] rounded-lg mx-auto mt-6' resizeMode  ='stretch'/>
        </View>
        <View className='px-5 mt-5'>
          <Text className='text-white text-2xl font-bold mb-2'>{movie?.title}</Text>
          <Text className='text-gray-400 mb-2'>Release Date: {movie?.release_date}</Text>
          {/* <Image source={icons.star} className='w-5 h-5 size-4 mb-2'  tintColor="#facc15" /> */}
          
          <Text className='text-yellow-400 mt-1 mb-2 text-sm'>
  ⭐ {movie?.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} / 10 {movie?.vote_count ? `(${movie.vote_count} votes)` : ''}
</Text>
          <Text className='text-white text-lg font-semibold mb-2'>Overview</Text>
          <Text className='text-gray-300 mb-4'>{movie?.overview}</Text>
          <Text className='text-gray-400 mb-2'>Language: {movie?.original_language?.toUpperCase()}</Text>
          <Text className='text-gray-400 mb-2'>Genres: {movie?.genres?.map((genre: { name: string }) => genre.name).join(', ')}</Text>
          <Text className='text-gray-400 mb-2'>Popularity: {movie?.popularity}</Text>
          <Text className='text-gray-400 mb-2'>Budget: ${movie?.budget?.toLocaleString()}</Text>
          <Text className='text-gray-400 mb-2'>Revenue: ${movie?.revenue?.toLocaleString()}</Text>
        </View>
      </ScrollView>
      <View className='w-full mb-6 px-5 pb-6'>
        <TouchableOpacity
          className='w-full bg-white/10 border border-white/10 flex-row items-center justify-center gap-3 py-4 rounded-2xl shadow-lg shadow-black/40'
          onPress={() => router.back()}
          activeOpacity={0.85}
        >
          <Image source={icons.arrow} className='w-5 h-5' style={{ transform: [{ rotate: '180deg' }] }} resizeMode='contain' />
          <Text className='text-white text-base font-semibold tracking-wide'>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default MovieDetails

const styles = StyleSheet.create({})