const searchButton = document.querySelector('#submit-button');
const luckyButton = document.querySelector('#lucky-button');
const queryBox = document.querySelector('#query');

queryBox.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    searchButton.click();
  }
});

const luckyOptions = [
  'one%20piece',
  'dan%20da%20dan',
  'never%20gonna%20give%20you%20up'
];

function searchWeb(search = null) {
  let x = '';
  if (search === null) {
    x = `https://www.google.com/search?q=${queryBox.value}`
  } else {
    x = `https://www.google.com/search?q=${search}`
  }
  redirect(x)
};

function randomSearch() {
  let randomIndex = Math.floor(Math.random() * luckyOptions.length)
  let searchKeyword = luckyOptions[randomIndex]
  searchWeb(searchKeyword)
};

function redirect(url) {
  window.location.href = url
};
