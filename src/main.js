import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  hideLoader,
  showLoader,
  clearGallery,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more'),
button=document.querySelector('.form button');
const PER_PAGE = 15;
let query = '',
page = 1,
totalHits = 0;
hideLoadMoreButton();
hideLoader();

form.addEventListener('submit', async e => {
  e.preventDefault();
  query = e.target.elements['search-text'].value.trim();
  page = 1;
  totalHits = 0;
  clearGallery();
  hideLoadMoreButton();
  if (query) {
       showLoader();
    button.disabled = true;
    await fetchImages();
  } else {
    iziToast.warning({
      message: 'Please enter a search query!'
    });
  }
});

loadMoreBtn.addEventListener('click', async () => {
  page += 1;
  showLoader();
  hideLoadMoreButton();
  await fetchImages();
});

async function fetchImages() {
  try {
    const data = await getImagesByQuery(query, page);
    totalHits = data.totalHits;
    button.disabled = true;

 if ( data.hits.length > 0) {
    createGallery(data.hits);
     button.disabled = false;
    checkEndOfCollection();
    smoothScroll();
  }

  if (! data.hits.length > 0 && page === 1) {
    iziToast.error({
      message:
        'Sorry, there are no images matching your search query. Please try again!',
    });
     hideLoader();
      smoothScroll();
      form.reset();
      button.disabled = false;
  }
  
  } catch (error) {
    iziToast.error({
      message: 'Something went wrong. Try again later.',
    });
  } finally {
     hideLoader();
      form.reset();
      button.disabled = false;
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
