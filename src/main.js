import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more');

let query = '';
let page = 1;
let totalHits = 0;
const PER_PAGE = 15;

form.addEventListener('submit', async e => {
  e.preventDefault();

  query = e.target.elements['search-text'].value.trim();
  page = 1;
  totalHits = 0;
  clearGallery();
  hideLoadMoreButton();
  if (query) {
    await fetchImages();
  } else {
    iziToast.warning({
      message: 'Please enter a search query!'
    });
  }
});

loadMoreBtn.addEventListener('click', async () => {
  page += 1;
  await fetchImages();
});

async function fetchImages() {
  try {
    const data = await getImagesByQuery(query, page);
    totalHits = data.totalHits;

 if ( data.hits.length > 0) {
    createGallery(data.hits);
    checkEndOfCollection();
    smoothScroll();
  }

  if (! data.hits.length > 0 && page === 1) {
    iziToast.error({
      message:
        'Sorry, there are no images matching your search query. Please try again!',
    });
  }
  
  } catch (error) {
    iziToast.error({
      message: 'Something went wrong. Try again later.',
    });
  } 
}

function checkEndOfCollection() {
  const loadedImages = page * PER_PAGE;

  if (loadedImages < totalHits) {
    showLoadMoreButton();
  } else {
    hideLoadMoreButton();
    iziToast.info({
      message: "We're sorry, but you've reached the end of search results.",
    });
  }
}

function smoothScroll() {
  const card = document.querySelector('.photo-card');
  if (!card) return;

  const { height } = card.getBoundingClientRect();

  window.scrollBy({
    top: height * 2,
    behavior: 'smooth',
  });
}
