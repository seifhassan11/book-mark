let bookmarks = [];

function loadBookmarks() {
  const data = localStorage.getItem("bookmarks");
  if (data) {
    bookmarks = JSON.parse(data);
    displayBookmarks();
  }
}

function addBookmark() {
  const name = document.getElementById("siteName").value.trim();
  const url = document.getElementById("siteURL").value.trim();

  if (!name || !url) {
    alert("Please fill in both fields");
    return;
  }

  if (!url.startsWith("http")) {
    alert("Please enter a valid URL starting with http or https");
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

  document.getElementById("siteName").value = "";
  document.getElementById("siteURL").value = "";
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function displayBookmarks() {
  const tableBody = document.getElementById("bookmarksTable");
  tableBody.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    const row = `<tr>
      <td>${index + 1}</td>
      <td>${bookmark.name}</td>
      <td><a href="${bookmark.url}" target="_blank" class="visit-btn">Visit</a></td>
      <td><a href="#" onclick="deleteBookmark(${index})" class="delete-btn">Delete</a></td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

window.onload = loadBookmarks;