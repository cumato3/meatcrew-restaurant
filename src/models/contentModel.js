const store = require("./jsonStore");

module.exports = {
  getGallery: () => store.read("gallery"),
  getNews: () => store.read("news"),
  getMessages: () => store.read("messages"),
  addGalleryItem: item => store.add("gallery", item),
  addNewsItem: item => store.add("news", item),
  addMessage: message => store.add("messages", message),
  deleteGalleryItem: id => store.remove("gallery", id),
  deleteNewsItem: id => store.remove("news", id)
};
