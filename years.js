(function () {
  var picker = document.getElementById("years-picker");
  if (!picker) return;

  var button = picker.querySelector(".years-picker__button");
  var panel = picker.querySelector(".years-picker__panel");
  var yearButtons = picker.querySelectorAll(".years-picker__year");
  var cards = document.querySelectorAll(".films-card, .books-card");
  var banner = document.getElementById("shelf-banner-title");
  var empty = document.getElementById("shelf-empty");
  var page = document.body.classList.contains("books-page") ? "books" : "films";
  var banners = {
    films: {
      "2026": {
        src: "Images/2026_films.png",
        alt: "The films I've watched in 2026, along with my reviews",
        width: 2171,
        height: 724,
      },
      "2027": {
        src: "Images/2027_films_banner.png",
        alt: "The films I've watched in 2027, along with my reviews",
        width: 1143,
        height: 210,
      },
    },
    books: {
      "2026": {
        src: "Images/2026_books.png",
        alt: "The books I've read in 2026, along with my reviews",
        width: 2172,
        height: 724,
      },
      "2027": {
        src: "Images/2027_books_banner.png",
        alt: "The books I've read in 2027, along with my reviews",
        width: 1034,
        height: 209,
      },
    },
  };

  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    picker.classList.toggle("is-open", open);
  }

  function applyYear(year) {
    var visible = 0;

    cards.forEach(function (card) {
      var cardYear = card.getAttribute("data-year") || "2026";
      var show = cardYear === year;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (banner && banners[page][year]) {
      banner.src = banners[page][year].src;
      banner.alt = banners[page][year].alt;
      banner.width = banners[page][year].width;
      banner.height = banners[page][year].height;
    }

    if (empty) empty.hidden = visible > 0;

    yearButtons.forEach(function (yearButton) {
      var selected = yearButton.getAttribute("data-year") === year;
      yearButton.classList.toggle("is-selected", selected);
      yearButton.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    document.body.setAttribute("data-year", year);
  }

  button.addEventListener("click", function (event) {
    event.stopPropagation();
    setOpen(panel.hidden);
  });

  yearButtons.forEach(function (yearButton) {
    yearButton.addEventListener("click", function () {
      applyYear(yearButton.getAttribute("data-year"));
      setOpen(false);
    });
  });

  document.addEventListener("click", function (event) {
    if (!picker.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

  applyYear("2026");
})();
