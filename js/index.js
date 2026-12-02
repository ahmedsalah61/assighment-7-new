var RECIPES = [
  {
    id: "thai-green-curry",
    title: "Thai Green Curry",
    desc: "Vibrant and aromatic curry with vegetables and coconut milk",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.7,
    reviews: 312,
    prep: 15,
    cook: 25,
    servings: 4,
    image: "images/thai-green-curry.jpg",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add diced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
    ],
    nutrition: {
      calories: 420,
      protein: 28,
      carbs: 18,
      fat: 26,
      fiber: 5,
      sugar: 8,
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },
  {
    id: "bbq-pulled-pork",
    title: "BBQ Pulled Pork",
    desc: "Slow-cooked tender pork in smoky barbecue sauce",
    difficulty: "Easy",
    category: "American",
    rating: 4.7,
    reviews: 412,
    prep: 15,
    cook: 240,
    servings: 4,
    image: "images/bbq-pulled-pork.jpg",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder and brown sugar, then rub it all over the pork shoulder.",
      "Place the pork in a slow cooker and pour in the apple cider vinegar.",
      "Cook on low for 8 hours (or 4 hours in the oven at 160°C) until it falls apart.",
      "Shred the meat with two forks and stir through the BBQ sauce.",
      "Pile into toasted buns and top with coleslaw.",
    ],
    nutrition: {
      calories: 560,
      protein: 42,
      carbs: 38,
      fat: 26,
      fiber: 2,
      sugar: 22,
    },
    tips: [
      "Let the meat rest 15 minutes before shredding to keep it juicy",
      "Toast the buns with butter so they don't go soggy",
      "Reduce the cooking liquid and stir it back in for extra flavor",
      "Leftovers freeze beautifully for up to 3 months",
    ],
  },
  {
    id: "pad-thai",
    title: "Pad Thai",
    desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.8,
    reviews: 445,
    prep: 20,
    cook: 15,
    servings: 2,
    image: "images/pad-thai.jpg",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak the rice noodles in warm water for 20 minutes, then drain.",
      "Whisk tamarind paste, fish sauce and palm sugar to make the sauce.",
      "Stir-fry shrimp in a hot wok until pink, then push to the side and scramble the eggs.",
      "Add noodles and sauce, tossing for 2–3 minutes until absorbed.",
      "Fold in bean sprouts and serve topped with peanuts, lime and cilantro.",
    ],
    nutrition: {
      calories: 480,
      protein: 26,
      carbs: 62,
      fat: 14,
      fiber: 4,
      sugar: 12,
    },
    tips: [
      "Use a very hot wok and cook in small batches",
      "Don't over-soak the noodles — they keep cooking in the wok",
      "Squeeze fresh lime at the table for brightness",
      "Swap shrimp for tofu to make it vegetarian",
    ],
  },
  {
    id: "honey-garlic-salmon",
    title: "Honey Garlic Salmon",
    desc: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    category: "Seafood",
    rating: 4.9,
    reviews: 187,
    prep: 10,
    cook: 15,
    servings: 2,
    image: "images/honey-garlic-salmon.jpg",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "Whisk honey, soy sauce, garlic and ginger in a small bowl.",
      "Pat the salmon dry and sear in olive oil, skin-side down, for 4 minutes.",
      "Flip the fillets and cook another 3 minutes.",
      "Pour in the glaze and spoon it over the fish until it thickens, about 2 minutes.",
      "Garnish with sesame seeds and green onions.",
    ],
    nutrition: {
      calories: 390,
      protein: 34,
      carbs: 24,
      fat: 17,
      fiber: 0,
      sugar: 22,
    },
    tips: [
      "Pat the salmon completely dry for a crisp sear",
      "Keep the heat medium once the glaze goes in — honey burns fast",
      "Serve over rice or with steamed greens",
      "Salmon is done at 63°C / 145°F",
    ],
  },
  {
    id: "caesar-salad",
    title: "Caesar Salad",
    desc: "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    rating: 4.4,
    reviews: 198,
    prep: 15,
    cook: 0,
    servings: 2,
    image: "images/caesar-salad.jpg",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry the romaine, then tear it into bite-size pieces.",
      "Toss the lettuce with Caesar dressing until evenly coated.",
      "Add croutons and half of the parmesan and toss gently.",
      "Top with the remaining parmesan, anchovies and plenty of black pepper.",
      "Serve immediately with lemon wedges.",
    ],
    nutrition: {
      calories: 310,
      protein: 12,
      carbs: 16,
      fat: 22,
      fiber: 3,
      sugar: 3,
    },
    tips: [
      "Dry the lettuce well so the dressing clings",
      "Make homemade croutons with day-old bread",
      "Dress the salad right before serving to keep it crisp",
      "Add grilled chicken to make it a full meal",
    ],
  },
  {
    id: "chicken-tikka-masala",
    title: "Chicken Tikka Masala",
    desc: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    category: "Indian",
    rating: 4.7,
    reviews: 389,
    prep: 20,
    cook: 30,
    servings: 4,
    image: "images/chicken-tikka-masala.jpg",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate the chicken in yogurt and half of the masala paste for at least 30 minutes.",
      "Sear the chicken in a hot pan until browned, then set aside.",
      "Sauté onion, garlic and ginger, then add the remaining paste and tomatoes.",
      "Simmer 10 minutes, stir in coconut cream and return the chicken to the pan.",
      "Cook 10 more minutes and finish with fresh cilantro.",
    ],
    nutrition: {
      calories: 480,
      protein: 38,
      carbs: 20,
      fat: 28,
      fiber: 4,
      sugar: 9,
    },
    tips: [
      "The longer the marinade, the more tender the chicken",
      "Blend the sauce for a restaurant-smooth texture",
      "Serve with basmati rice or warm naan",
      "A pinch of garam masala at the end lifts the flavor",
    ],
  },
];

function getData(key, defaultValue) {
  var item = localStorage.getItem(key);
  if (item !== null) {
    return JSON.parse(item);
  }
  return defaultValue;
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

var current = RECIPES[0];
var activeTab = "ingredients";
var saved = getData("wfd:saved", []);
var viewed = getData("wfd:history", []);
var settings = getData("wfd:settings", { warning: true });
var toastTimer;

function findRecipe(id) {
  for (var i = 0; i < RECIPES.length; i++) {
    if (RECIPES[i].id === id) {
      return RECIPES[i];
    }
  }
  return null;
}

function showWarning(r) {
  return settings.warning && r.prep + r.cook > 45;
}

function toast(msg) {
  var t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    t.classList.remove("show");
  }, 2000);
}

function renderRecipe(r) {
  document.getElementById("recipe-img").src = r.image;
  document.getElementById("recipe-img").alt = r.title;
  document.getElementById("rating").textContent = r.rating;
  document.getElementById("reviews").textContent =
    "(" + r.reviews + " reviews)";
  document.getElementById("prep").textContent = r.prep + " min";
  document.getElementById("cook").textContent = r.cook + " min";
  document.getElementById("servings").textContent = r.servings + " people";
  document.getElementById("title").textContent = r.title;
  document.getElementById("desc").textContent = r.desc;

  var diff = document.getElementById("tag-diff");
  diff.textContent = r.difficulty;
  diff.className = "badge tag diff-" + r.difficulty;
  document.getElementById("tag-cat").textContent = r.category;

  document.getElementById("warning").hidden = !showWarning(r);

  updateBookmark();
  renderPanel();
}

function renderPanel() {
  var r = current;
  var panel = document.getElementById("panel");

  panel.style.animation = "none";
  panel.offsetHeight;
  panel.style.animation = "";

  if (activeTab === "ingredients") {
    var html = "";
    for (var i = 0; i < r.ingredients.length; i++) {
      html +=
        '<li><span class="num">' +
        (i + 1) +
        "</span>" +
        r.ingredients[i] +
        "</li>";
    }
    panel.innerHTML = '<ul class="ingredients">' + html + "</ul>";

    var items = panel.getElementsByTagName("li");
    for (var j = 0; j < items.length; j++) {
      items[j].addEventListener("click", function () {
        this.classList.toggle("done");
      });
    }
  }

  if (activeTab === "instructions") {
    var steps = "";
    for (var k = 0; k < r.instructions.length; k++) {
      steps +=
        '<li><span class="num">' +
        (k + 1) +
        "</span><span>" +
        r.instructions[k] +
        "</span></li>";
    }
    panel.innerHTML = '<ol class="steps">' + steps + "</ol>";
  }

  if (activeTab === "nutrition") {
    var n = r.nutrition;
    var rows = [
      ["Protein", n.protein, 60],
      ["Carbs", n.carbs, 100],
      ["Fat", n.fat, 50],
      ["Fiber", n.fiber, 15],
      ["Sugar", n.sugar, 40],
    ];

    var bars = "";
    for (var m = 0; m < rows.length; m++) {
      var percent = (rows[m][1] / rows[m][2]) * 100;
      if (percent > 100) {
        percent = 100;
      }
      bars +=
        '<div class="bar-row"><span>' +
        rows[m][0] +
        "</span>" +
        '<div class="progress"><div class="progress-bar" data-w="' +
        percent +
        '"></div></div>' +
        "<b>" +
        rows[m][1] +
        "g</b></div>";
    }

    panel.innerHTML =
      '<div class="nutri">' +
      '<div class="nutri-top">' +
      '<div class="nutri-box"><strong>' +
      n.calories +
      "</strong><span>Calories</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.protein +
      "g</strong><span>Protein</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.carbs +
      "g</strong><span>Carbs</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.fat +
      "g</strong><span>Fat</span></div>" +
      "</div>" +
      bars +
      '<small class="text-secondary">Approximate values per serving.</small>' +
      "</div>";

    setTimeout(function () {
      var progressBars = panel.getElementsByClassName("progress-bar");
      for (var b = 0; b < progressBars.length; b++) {
        progressBars[b].style.width =
          progressBars[b].getAttribute("data-w") + "%";
      }
    }, 50);
  }

  if (activeTab === "tips") {
    var tipsHtml = "";
    for (var t = 0; t < r.tips.length; t++) {
      tipsHtml +=
        '<li><i class="fa-solid fa-circle-check"></i><span>' +
        r.tips[t] +
        "</span></li>";
    }
    panel.innerHTML = '<ul class="tips">' + tipsHtml + "</ul>";
  }
}

function setTab(name) {
  activeTab = name;
  var tabs = document.getElementById("tabs").getElementsByClassName("nav-link");
  for (var i = 0; i < tabs.length; i++) {
    var isActive = tabs[i].getAttribute("data-tab") === name;
    if (isActive) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
    tabs[i].setAttribute("aria-selected", isActive);
  }
  renderPanel();
}

function addTabClick(tab) {
  tab.addEventListener("click", function () {
    setTab(tab.getAttribute("data-tab"));
  });
}

var tabButtons = document
  .getElementById("tabs")
  .getElementsByClassName("nav-link");
for (var i = 0; i < tabButtons.length; i++) {
  addTabClick(tabButtons[i]);
}

function showRecipe(r, animate, addToHistory) {
  if (animate === undefined) {
    animate = true;
  }
  if (addToHistory === undefined) {
    addToHistory = true;
  }

  var card = document.getElementById("recipe-card");

  function apply() {
    current = r;
    renderRecipe(r);

    if (addToHistory) {
      var newHistory = [r.id];
      for (var i = 0; i < viewed.length; i++) {
        if (viewed[i] !== r.id) {
          newHistory.push(viewed[i]);
        }
      }
      viewed = newHistory.slice(0, 12);
      saveData("wfd:history", viewed);
    }

    card.classList.remove("switching");
    card.getElementsByClassName("recipe-scroll")[0].scrollTop = 0;
  }

  if (animate) {
    card.classList.add("switching");
    setTimeout(apply, 280);
  } else {
    apply();
  }
}

document.getElementById("btn-next").addEventListener("click", function (e) {
  var btn = e.currentTarget;
  btn.classList.remove("spin");
  btn.offsetHeight;
  btn.classList.add("spin");

  var next;
  do {
    next = RECIPES[Math.floor(Math.random() * RECIPES.length)];
  } while (next.id === current.id);

  setTab("ingredients");
  showRecipe(next);
});

function updateBookmark() {
  document
    .getElementById("btn-bookmark")
    .setAttribute("aria-pressed", saved.indexOf(current.id) >= 0);

  var count = document.getElementById("saved-count");
  count.hidden = saved.length === 0;
  count.textContent = saved.length;
}

document.getElementById("btn-bookmark").addEventListener("click", function () {
  var index = saved.indexOf(current.id);
  if (index >= 0) {
    saved.splice(index, 1);
    toast("Removed from saved");
  } else {
    saved.push(current.id);
    toast("Recipe saved ✓");
  }
  saveData("wfd:saved", saved);
  updateBookmark();
});

document.getElementById("btn-share").addEventListener("click", function () {
  var text = current.title + " — " + current.desc;

  if (navigator.share) {
    navigator.share({ title: current.title, text: text, url: location.href });
  } else {
    navigator.clipboard.writeText(text + "\n" + location.href);
    toast("Link copied to clipboard");
  }
});

var drawer = document.getElementById("drawer");

function openDrawer(title, html) {
  document.getElementById("drawer-title").textContent = title;
  document.getElementById("drawer-body").innerHTML = html;
  drawer.showModal();
}

function closeDrawer() {
  drawer.close();
}

function listHTML(ids, emptyMsg) {
  var items = [];
  for (var i = 0; i < ids.length; i++) {
    var found = findRecipe(ids[i]);
    if (found) {
      items.push(found);
    }
  }

  if (items.length === 0) {
    return '<p class="empty">' + emptyMsg + "</p>";
  }

  var html = "";
  for (var j = 0; j < items.length; j++) {
    var r = items[j];
    html +=
      '<button class="list-item" data-id="' +
      r.id +
      '">' +
      '<img src="' +
      r.image +
      '" alt="" />' +
      "<div><strong>" +
      r.title +
      "</strong><span>" +
      r.category +
      " · " +
      (r.prep + r.cook) +
      " min</span></div>" +
      "</button>";
  }
  return html;
}

function addListClick(btn) {
  btn.addEventListener("click", function () {
    closeDrawer();
    setTab("ingredients");
    var recipe = findRecipe(btn.getAttribute("data-id"));
    if (recipe) {
      showRecipe(recipe);
    }
  });
}

function bindList() {
  var buttons = document.getElementsByClassName("list-item");
  for (var i = 0; i < buttons.length; i++) {
    addListClick(buttons[i]);
  }
}

document.getElementById("btn-saved").addEventListener("click", function () {
  openDrawer(
    "Saved recipes",
    listHTML(saved, "No saved recipes yet.<br>Tap the bookmark on a recipe."),
  );
  bindList();
});

document.getElementById("btn-history").addEventListener("click", function () {
  var content = listHTML(viewed, "Nothing here yet.");
  if (viewed.length > 0) {
    content +=
      '<button class="clear-btn" id="clear-history">Clear history</button>';
  }

  openDrawer("History", content);
  bindList();

  var clearBtn = document.getElementById("clear-history");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      viewed = [];
      saveData("wfd:history", viewed);
      closeDrawer();
      toast("History cleared");
    });
  }
});

document.getElementById("btn-settings").addEventListener("click", function () {
  var checked = "";
  if (settings.warning) {
    checked = " checked";
  }

  openDrawer(
    "Settings",
    '<div class="setting"><label for="sw-warning">Show long-prep warning</label>' +
      '<span class="switch"><input type="checkbox" id="sw-warning"' +
      checked +
      " /></span></div>",
  );

  document
    .getElementById("sw-warning")
    .addEventListener("change", function (e) {
      settings.warning = e.currentTarget.checked;
      saveData("wfd:settings", settings);
      document.getElementById("warning").hidden = !showWarning(current);
    });
});

showRecipe(current, false);
