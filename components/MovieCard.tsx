import { StyleSheet,Image, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'


interface Movie {
    id: number;
    poster_path: string | null;
    title:  string;
    vote_average: number;
    release_date: string;
}


const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieCard = ({id,poster_path,title,vote_average,release_date}:Movie) => {
  return (
      <Link href={`/movies/${id}`} asChild>
          <TouchableOpacity className="w-[30%]">
                            <Image
                                source={{ uri: poster_path ? `${IMAGE_BASE_URL}${poster_path}` : undefined }}
                                className="w-full h-52 rounded-lg"
                                resizeMode='cover'
                            />
              <Text className="text-white mt-2 font-semibold" numberOfLines={1}>{title}</Text>
              <View>
                  <Text className="text-gray-400 text-sm" >⭐ {Math.round(vote_average/2)}</Text>
              </View>
              <View>
                    <Text className="text-gray-400 mt-1 text-sm" >{release_date?.split('-')[0]}</Text>
              </View>
          </TouchableOpacity>
      </Link>
  )
}

export default MovieCard

const styles = StyleSheet.create({})