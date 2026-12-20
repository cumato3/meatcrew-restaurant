const content = require("../models/contentModel");

async function home(req, res, next) {
  try {
    const [gallery, news] = await Promise.all([
      content.getGallery(),
      content.getNews()
    ]);
    res.render("pages/home", {
      title: "MeatCrew — мясо с характером",
      gallery: gallery.slice(0, 6),
      news: news.slice(0, 3),
      success: req.query.sent === "1"
    });
  } catch (error) {
    next(error);
  }
}

async function contact(req, res, next) {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message ||
        name.trim().length < 2 ||
        message.trim().length < 10 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).redirect("/?contactError=1#contact");
    }

    await content.addMessage({
      id: Date.now().toString(),
      name: name.trim().slice(0, 80),
      email: email.trim().slice(0, 120),
      message: message.trim().slice(0, 2000),
      createdAt: new Date().toISOString(),
      read: false
    });

    res.redirect("/?sent=1#contact");
  } catch (error) {
    next(error);
  }
}

module.exports = { home, contact };
