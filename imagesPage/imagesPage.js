const searchImagesButton = document.querySelector('#submit-image')

const imageQueryBox = document.querySelector('#image-query');

imageQueryBox.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    searchImagesButton.click();
  }
});

function searchImages() {
  let imageQuery = `https://www.google.com/search?udm=2&q=${imageQueryBox.value}`
  redirectToImages(imageQuery)
};

function redirectToImages(url) {
  window.location.href = url
};