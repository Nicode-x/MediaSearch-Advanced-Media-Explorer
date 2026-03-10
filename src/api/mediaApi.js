import axios from 'axios'

const UNSPLASH_KEY=import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY=import.meta.env.VITE_PAXELS_KEY

export const fetchPhotos=async function(query,page=1,per_page=20){
    const response=await axios.get('https://api.unsplash.com/search/photos',{
        params:{query,page,per_page},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    });
    const data=response.data;
    return data;

}

export const fetchVideos=async function(query,page=1,per_page=20){
    const response=await axios.get("https://api.pexels.com/videos/search",{
        params:{query,per_page

        },
        headers:{Authorization:PEXELS_KEY}

        }
    );
    const data=response.data;
    return data;
}
