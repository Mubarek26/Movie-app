




import { Client ,Databases, ID, Query} from 'react-native-appwrite';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client()
.setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const databases = new Databases(client);


export const updateSearchCount = async (query: string, movie: Movie) => {
    // check if a record of that search has already been stored
    // if yes, update the count
    // if no, create a new record with count 1
    try {
        
        const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.equal('searchTerm', query)
        ]);
        console.log('Search record result:', result);
        
        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];
            await databases.updateDocument(DATABASE_ID, COLLECTION_ID, existingMovie.$id, {
                searchTerm: query,
                count: existingMovie.count + 1,
            })
        } else {
            await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
                searchTerm: query,
                count: 1,
                movie_id: movie.id,
                title: movie.title,
                poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            });
        }
    } catch (error) {
        console.error('Error updating search count:', error);
        throw error;
    }
}

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    
    try {
        // TODO: implement actual fetching logic for trending movies
        const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.limit(5),
            Query.orderDesc('count')
        ]);
       
        return result.documents as unknown as TrendingMovie[] ;
    } catch (error) {
        console.error('Error getting trending movies:', error);
        return undefined;
    }
}