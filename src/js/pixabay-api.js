import axios from "axios";

    const BASE_URL = 'https://pixabay.com/api/';
    const API_KEY = '    54210933-10e757df1700daa886d01a2cd';
    const PER_PAGE = 15;
export async function getImagesByQuery(query, page) {
const response = await axios.get(BASE_URL, {
   params :{
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: 'true',
        page,
        per_page: 15,
    },
    });
    return response.data;
 
}
