const bcrypt = require("bcryptjs");
const content = require("../models/contentModel");

function showLogin(req, res) {
  res.render("admin/login", {
    title: "Вход в админ-панель",
    error: req.query.error === "1"
  });
}

async function login(req, res) {
  const { username, password } = req.body;
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  const passwordHash = process.env.ADMIN_PASSWORD_HASH || "";

  const validUsername = username === expectedUsername;
  const validPassword = passwordHash
    ? await bcrypt.compare(password || "", passwordHash)
    : false;

  if (!validUsername || !validPassword) {
    return res.redirect("/admin/login?error=1");
  }

  req.session.regenerate(error => {
    if (error) return res.status(500).send("Не удалось создать сессию");
    req.session.isAdmin = true;
    res.redirect("/admin");
  });
}

function logout(req, res) {
  req.session.destroy(() => res.redirect("/"));
}

async function dashboard(req, res, next) {
  try {
    const [gallery, news, messages] = await Promise.all([
      content.getGallery(),
      content.getNews(),
      content.getMessages()
    ]);
    res.render("admin/dashboard", {
      title: "Панель управления",
      gallery,
      news,
      messages
    });
  } catch (error) {
    next(error);
  }
}

async function createGallery(req, res, next) {
  try {
    const { title, image, description } = req.body;
    if (!title?.trim() || !image?.trim()) return res.redirect("/admin?error=1");
    await content.addGalleryItem({
      id: Date.now().toString(),
      title: title.trim().slice(0, 100),
      image: image.trim(),
      description: (description || "").trim().slice(0, 300)
    });
    res.redirect("/admin#gallery-admin");
  } catch (error) { next(error); }
}

async function createNews(req, res, next) {
  try {
    const { title, text } = req.body;
    if (!title?.trim() || !text?.trim()) return res.redirect("/admin?error=1");
    await content.addNewsItem({
      id: Date.now().toString(),
      title: title.trim().slice(0, 120),
      text: text.trim().slice(0, 1000),
      date: new Date().toLocaleDateString("ru-RU")
    });
    res.redirect("/admin#news-admin");
  } catch (error) { next(error); }
}

async function deleteGallery(req, res, next) {
  try {
    await content.deleteGalleryItem(req.params.id);
    res.redirect("/admin#gallery-admin");
  } catch (error) { next(error); }
}

async function deleteNews(req, res, next) {
  try {
    await content.deleteNewsItem(req.params.id);
    res.redirect("/admin#news-admin");
  } catch (error) { next(error); }
}

module.exports = {
  showLogin, login, logout, dashboard,
  createGallery, createNews, deleteGallery, deleteNews
};
