const bookmarkName = document.getElementById('bookmarkName');
const bookmarkURL = document.getElementById('bookmarkURL');
const addBtn = document.getElementById('addBtn');
const tableBody = document.querySelector('#bookmarkTable tbody');
const errorBox = document.getElementById('errorBox');
const errorMessage = document.getElementById('errorMessage');
const closeError = document.getElementById('closeError');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function showError(message) {
  errorMessage.textContent = message;
  errorBox.classList.remove('hidden');
  setTimeout(() => errorBox.classList.add('show'), 10);
}

closeError.addEventListener('click', () => {
  errorBox.classList.remove('show');
  setTimeout(() => errorBox.classList.add('hidden'), 300);
});

function renderBookmarks() {
  tableBody.innerHTML = '';
  bookmarks.forEach((bookmark, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td><button class="visit-btn" onclick="visitSite('${bookmark.url}')"><i class="fas fa-external-link-alt"></i> Visit</button></td>
        <td><button class="delete-btn" onclick="deleteBookmark(${index})"><i class="fas fa-trash"></i></button></td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

function isValidURL(url) {
  const pattern = new RegExp('^(https?:\\/\\/)?' + 
    '((([a-zA-Z\\d]([a-zA-Z\\d-]*[a-zA-Z\\d])*)\\.)+[a-zA-Z]{2,}|' +
    '((\\d{1,3}\\.){3}\\d{1,3}))' +
    '(\\:\\d+)?(\\/[-a-zA-Z\\d%_.~+]*)*' +
    '(\\?[;&a-zA-Z\\d%_.~+=-]*)?' +
    '(\\#[-a-zA-Z\\d_]*)?$','i');
  return pattern.test(url);
}

function addBookmark() {
  const name = bookmarkName.value.trim();
  let url = bookmarkURL.value.trim();

  if (!name || !url) {
    showError('⚠️ Please fill in both the Bookmark Name and URL fields.');
    return;
  }

  if (!isValidURL(url)) {
    showError('❌ Please enter a valid website URL (e.g., https://example.com).');
    return;
  }

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  if (bookmarks.some(b => b.url === url)) {
    showError('🚫 This website is already bookmarked!');
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  renderBookmarks();

  bookmarkName.value = '';
  bookmarkURL.value = '';
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  renderBookmarks();
}

function visitSite(url) {
  window.open(url, '_blank');
}

addBtn.addEventListener('click', addBookmark);
renderBookmarks();