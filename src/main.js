import { getImagesByQuery } from "./js/pixabay-api.js";
import { createGallery, clearGallery, hideLoader, showLoadMoreButton, hideLoadMoreButton } from "./js/render-functions.js";
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';


const form = document.querySelector('.form')
,
loadMoreBtn = document.querySelector('.load-more'),
button = document.querySelector('button[type="submit"]'),
searchInput = document.querySelector('input[name="search-text"]'),
searchForm = document.querySelector('.form');

let query = '';
let page = 1;
let totalHits = 0;
const PER_PAGE = 15;

form.addEventListener('submit', async event => {
 event.preventDefault();
  clearGallery();
  button.disabled = false;
   query = searchInput.value.trim();
  if (query) {
    button.disabled = true;
 let inputValue = event.target.elements['search-text'].value.trim();

  query = inputValue;
  page = 1;
  clearGallery();
  hideLoadMoreButton();
  try {
    const data = await getImagesByQuery(query, page);
    totalHits = data.totalHits;

    if (data.hits.length === 0) {
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
      });
     
  } else if (!query) {
    iziToast.warning({
      title: 'Empty search query',
      message: 'Please enter a search query.',
      position: 'topRight',
    });
    }

    createGallery(data.hits);

    if (totalHits > PER_PAGE) {
      showLoadMoreButton();
    }
  } catch {
    iziToast.error({ message: 'Something went wrong. Try again later.' });
  } finally {
      searchForm.reset();
      button.disabled = false;
    }
  }
});

loadMoreBtn.addEventListener('click', async () => {
  page += 1;
  showLoader();

  try {
    const data = await getImagesByQuery(query, page);
    createGallery(data.hits);

    const loadedImages = page * PER_PAGE;

    if (loadedImages >= totalHits) {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
    }

    smoothScroll();
  } catch {
    iziToast.error({ message: 'Something went wrong. Try again later.' });
  } finally {
    hideLoader();
  }
});

function smoothScroll() {
  const firstCard = document.querySelector('.gallery-item');
  if (!firstCard) return;

  const { height } = firstCard.getBoundingClientRect();

  window.scrollBy({
    top: height * 2,
    behavior: 'smooth',
  });
}