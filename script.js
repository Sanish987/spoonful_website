/* ==========================================================================
   Spoonful — script.js
   Vanilla JS · recipe box, filters, servings scaler, saved recipes & shopping list
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  /* ------------------------------------------------------------------ *
   * 1. Recipe data
   * ------------------------------------------------------------------ */
  const CATEGORIES = ["Pasta & noodles", "Bowls & salads", "Breakfast & brunch", "Soup & cozy", "Sweet things"];

  const RECIPES = [
    {
      id: "lemon-butter-pasta",
      title: "20-Minute Lemon Butter Pasta",
      category: "Pasta & noodles",
      diet: "Vegetarian",
      time: 20,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.9,
      reviews: 312,
      emoji: "🍝",
      bg: "#ffe3bd",
      accent: "#e8502a",
      pattern: "stripes",
      blurb: "Silky, bright and on the table before the kettle boils over. Starchy pasta water does the heavy lifting.",
      description:
        "This is the dinner we make when we're too hungry to think but want something that tastes like we tried. Butter, garlic, lemon and a splash of pasta water melt into a glossy sauce that clings to every strand — no cream, no fuss, no dirty blender.",
      tags: ["20 minutes", "Weeknight hero", "One pan", "Pantry-friendly"],
      ingredients: [
        { qty: 350, unit: "g", name: "spaghetti" },
        { qty: 60, unit: "g", name: "unsalted butter" },
        { qty: 1, unit: "", name: "lemon, zested and juiced" },
        { qty: 2, unit: "clove", name: "garlic, finely sliced" },
        { qty: 40, unit: "g", name: "parmesan, finely grated, plus extra to serve" },
        { qty: 1, unit: "handful", name: "fresh basil leaves" },
        { qty: 0.5, unit: "tsp", name: "chilli flakes" },
        { text: "Flaky salt and black pepper, to taste" },
      ],
      steps: [
        "Bring a large pot of well-salted water to the boil. Cook the spaghetti until just shy of al dente, about 8 minutes. Scoop out a mug of pasta water, then drain.",
        "Melt the butter in a wide pan over medium heat. Add the garlic and chilli flakes and sizzle for 30 seconds, until fragrant but not browned.",
        "Add the drained pasta, lemon zest and 2 tablespoons of the pasta water. Toss hard for 1–2 minutes, adding more water splashes until the sauce turns glossy and clings.",
        "Off the heat, stir in the lemon juice and parmesan. Taste and season boldly with salt and pepper.",
        "Pile into warm bowls, tear over the basil and finish with extra parmesan and a drizzle of olive oil.",
      ],
      tip: "Reserve more pasta water than you think you need — it's the secret to a silky sauce that never splits.",
    },
    {
      id: "crispy-gnocchi",
      title: "Crispy Gnocchi with Burst Tomatoes",
      category: "Pasta & noodles",
      diet: "Vegetarian",
      time: 25,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.9,
      reviews: 207,
      emoji: "🥘",
      bg: "#ffd4c2",
      accent: "#c93f1c",
      pattern: "dots",
      blurb: "Pan-fried until golden and pillowy, then tossed with jammy tomatoes, garlic and a snowfall of parmesan.",
      description:
        "Shelf-stable gnocchi are the unsung hero of our weeknight rotation. Straight into a hot pan with olive oil, they turn crisp outside and fluffy inside while cherry tomatoes burst into a sweet, jammy sauce. One pan, twenty-five minutes, dangerously easy to eat straight from the skillet.",
      tags: ["One pan", "25 minutes", "Comfort food", "Meat-free"],
      ingredients: [
        { qty: 500, unit: "g", name: "shelf-stable gnocchi" },
        { qty: 300, unit: "g", name: "cherry tomatoes" },
        { qty: 3, unit: "tbsp", name: "olive oil" },
        { qty: 2, unit: "clove", name: "garlic, sliced" },
        { qty: 30, unit: "g", name: "parmesan, finely grated" },
        { qty: 1, unit: "handful", name: "fresh basil leaves" },
        { qty: 0.5, unit: "tsp", name: "dried oregano" },
        { text: "Flaky salt and black pepper, to taste" },
      ],
      steps: [
        "Heat the olive oil in a large non-stick frying pan over medium-high heat. Add the gnocchi in a single layer and cook, untouched, for 3 minutes until golden underneath.",
        "Flip the gnocchi and cook for another 3–4 minutes, shaking the pan now and then, until crisp and golden all over. Tip onto a plate.",
        "Add the tomatoes and garlic to the same pan with a pinch of salt. Cover and cook for 6–8 minutes, shaking occasionally, until the tomatoes burst and turn jammy.",
        "Return the gnocchi to the pan with the oregano and a splash of water. Toss for 1 minute so every piece gets coated.",
        "Fold through the basil, shower with parmesan and finish with black pepper. Serve straight from the pan.",
      ],
      tip: "No need to boil shelf-stable gnocchi first. If you're using chilled fresh gnocchi, give them an extra minute in the pan — they release more moisture.",
    },
    {
      id: "charred-corn-halloumi",
      title: "Charred Corn & Halloumi Bowl",
      category: "Bowls & salads",
      diet: "Vegetarian",
      time: 25,
      difficulty: "Easy",
      baseServings: 2,
      servingLabel: "servings",
      rating: 4.8,
      reviews: 184,
      emoji: "🥗",
      bg: "#dcefc7",
      accent: "#2e6a43",
      pattern: "waves",
      blurb: "Smoky sweetcorn, squeaky golden halloumi and a lime-yoghurt drizzle that ties the whole bowl together.",
      description:
        "A bowl that eats like a proper summer dinner: charred corn, golden halloumi, creamy avocado and peppery leaves, all brought together by a two-minute lime yoghurt dressing. It's generous enough to fill you up and bright enough to make you want seconds.",
      tags: ["Summer", "25 minutes", "Gluten-free", "No oven"],
      ingredients: [
        { qty: 2, unit: "", name: "corn cobs, kernels sliced off" },
        { qty: 225, unit: "g", name: "halloumi, sliced" },
        { qty: 1, unit: "", name: "ripe avocado, sliced" },
        { qty: 2, unit: "handful", name: "mixed salad leaves" },
        { qty: 1, unit: "", name: "lime, zested and juiced" },
        { qty: 2, unit: "tbsp", name: "Greek yoghurt" },
        { qty: 1, unit: "tbsp", name: "olive oil" },
        { qty: 0.5, unit: "tsp", name: "smoked paprika" },
        { text: "Salt and freshly ground black pepper, to taste" },
      ],
      steps: [
        "Toss the corn kernels with half the olive oil and the smoked paprika. Heat a griddle pan over high heat and char the corn for 4–5 minutes until lightly blackened in spots. Tip into a bowl.",
        "Brush the halloumi slices with the remaining oil and griddle for 2 minutes on each side, until deeply golden.",
        "Whisk the yoghurt with the lime zest and juice and a pinch of salt to make a quick dressing.",
        "Divide the leaves between two bowls and top with the corn, halloumi and avocado.",
        "Spoon over the lime yoghurt, season with salt and pepper and serve while the halloumi is still warm.",
      ],
      tip: "Pat the halloumi very dry before it hits the pan — moisture is the enemy of a golden crust.",
    },
    {
      id: "sticky-salmon-bowls",
      title: "Sticky Miso Salmon Bowls",
      category: "Bowls & salads",
      diet: "Pescatarian",
      time: 30,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.8,
      reviews: 268,
      emoji: "🍱",
      bg: "#cfe6ea",
      accent: "#2b6f7a",
      pattern: "checks",
      blurb: "Caramelised miso-glazed salmon over rice with cool cucumber, creamy avocado and sesame.",
      description:
        "A four-ingredient glaze does all the heavy lifting here: white miso, honey, soy and a touch of sesame oil bubble down into a sticky, savoury-sweet coating for salmon. Serve it over rice with plenty of crunchy, cool things alongside — dinner feels sorted before you've even sat down.",
      tags: ["30 minutes", "Omega-3", "Weeknight hero", "Dairy-free"],
      ingredients: [
        { qty: 4, unit: "", name: "skin-on salmon fillets" },
        { qty: 2, unit: "tbsp", name: "white miso paste" },
        { qty: 1, unit: "tbsp", name: "honey" },
        { qty: 1, unit: "tbsp", name: "soy sauce" },
        { qty: 1, unit: "tsp", name: "sesame oil" },
        { qty: 250, unit: "g", name: "sushi rice" },
        { qty: 1, unit: "", name: "cucumber, thinly sliced" },
        { qty: 1, unit: "", name: "ripe avocado, sliced" },
        { qty: 2, unit: "", name: "spring onions, finely sliced" },
        { qty: 1, unit: "tsp", name: "sesame seeds" },
        { text: "Pickled ginger, to serve" },
      ],
      steps: [
        "Rinse the rice until the water runs clear, then cook according to the packet instructions. Keep warm with the lid on.",
        "Mix the miso, honey, soy sauce and sesame oil in a small bowl. Brush the salmon fillets all over with half of the glaze.",
        "Heat a large non-stick pan over medium-high heat. Cook the salmon skin-side down for 3–4 minutes, then flip and cook for 2 minutes more.",
        "Pour the remaining glaze into the pan and let it bubble for 30–60 seconds, spooning it over the salmon until sticky and glossy.",
        "Divide the rice between bowls and top with the salmon, cucumber, avocado and spring onions. Scatter with sesame seeds and serve with pickled ginger.",
      ],
      tip: "No sushi rice? Short-grain pudding rice works in a pinch — just keep the grains a little sticky.",
    },
    {
      id: "miso-mushroom-toast",
      title: "Miso Mushroom Toast",
      category: "Breakfast & brunch",
      diet: "Vegetarian",
      time: 15,
      difficulty: "Easy",
      baseServings: 2,
      servingLabel: "servings",
      rating: 4.7,
      reviews: 96,
      emoji: "🍄",
      bg: "#eadfce",
      accent: "#7a5636",
      pattern: "dots",
      blurb: "Golden mushrooms glazed in savoury miso, piled onto sourdough with crème fraîche and parsley.",
      description:
        "The savoury breakfast that feels like a treat. Mushrooms get left alone in a hot pan until deeply golden, then tossed in a salty-sweet miso glaze and piled onto crisp sourdough with cool crème fraîche. Fifteen minutes, one pan, zero regrets.",
      tags: ["15 minutes", "Savoury breakfast", "One pan", "Meat-free"],
      ingredients: [
        { qty: 4, unit: "slice", name: "thick sourdough" },
        { qty: 300, unit: "g", name: "mixed mushrooms, torn" },
        { qty: 1, unit: "tbsp", name: "unsalted butter" },
        { qty: 1, unit: "tbsp", name: "white miso paste" },
        { qty: 1, unit: "tsp", name: "soy sauce" },
        { qty: 1, unit: "clove", name: "garlic, finely grated" },
        { qty: 2, unit: "tbsp", name: "crème fraîche" },
        { qty: 1, unit: "handful", name: "flat-leaf parsley, roughly chopped" },
        { text: "A squeeze of lemon and black pepper, to taste" },
      ],
      steps: [
        "Toast the sourdough until golden and crisp on both sides. Keep warm.",
        "Melt the butter in a wide pan over high heat. Add the mushrooms in a single layer and leave them for 2 minutes without stirring, so they start to brown.",
        "Stir and cook for another 3–4 minutes until deeply golden. Add the garlic and cook for 30 seconds.",
        "Mix the miso with the soy sauce and 1 tablespoon of water, then pour into the pan. Toss until the mushrooms are glossy.",
        "Spread the toast with crème fraîche, pile the mushrooms on top, and finish with parsley, lemon and plenty of black pepper.",
      ],
      tip: "Don't crowd the mushrooms — cook them in two batches if your pan is small. Space equals colour.",
    },
    {
      id: "banana-pancakes",
      title: "Brown Butter Banana Pancakes",
      category: "Breakfast & brunch",
      diet: "Vegetarian",
      time: 20,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.9,
      reviews: 341,
      emoji: "🥞",
      bg: "#ffe7a8",
      accent: "#c98a14",
      pattern: "stripes",
      blurb: "Fluffy little pancakes sweetened with ripe bananas and finished with nutty brown butter.",
      description:
        "The weekend breakfast that uses up the sad bananas on the counter. Whisk the wet ingredients together, fold in the flour, and cook in a hot pan until fluffy and golden. The browned butter in the batter (and in the pan) gives them a nutty, toasted edge.",
      tags: ["20 minutes", "Kid-friendly", "Weekend brunch", "Pantry-friendly"],
      ingredients: [
        { qty: 2, unit: "", name: "very ripe bananas, mashed" },
        { qty: 2, unit: "", name: "large eggs" },
        { qty: 150, unit: "g", name: "plain flour" },
        { qty: 1, unit: "tsp", name: "baking powder" },
        { qty: 180, unit: "ml", name: "milk" },
        { qty: 40, unit: "g", name: "unsalted butter, melted and browned" },
        { qty: 1, unit: "tbsp", name: "maple syrup, plus extra to serve" },
        { qty: 1, unit: "pinch", name: "fine sea salt" },
        { text: "Sliced banana and extra maple syrup, to serve" },
      ],
      steps: [
        "Whisk the mashed banana, eggs, milk and maple syrup together in a jug until smooth.",
        "Tip the flour, baking powder and salt into a large bowl. Pour in the wet ingredients and whisk gently until just combined — a few lumps are fine.",
        "Stir in the melted butter. Rest the batter for 5 minutes while you heat a non-stick pan over medium heat.",
        "Brush the pan with a little butter and ladle in small rounds of batter. Cook for 2 minutes, until bubbles appear on top, then flip and cook for 1 minute more.",
        "Stack the pancakes on warm plates and serve with sliced banana and a generous drizzle of maple syrup.",
      ],
      tip: "The browner your bananas, the sweeter the pancakes. Freeze overly ripe ones for pancake Sundays.",
    },
    {
      id: "sweet-potato-soup",
      title: "Miso Sweet Potato Soup",
      category: "Soup & cozy",
      diet: "Vegan",
      time: 35,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.8,
      reviews: 121,
      emoji: "🍲",
      bg: "#ffd2ae",
      accent: "#d75a22",
      pattern: "waves",
      blurb: "Velvety sweet potato and coconut soup with a savoury miso backbone and toasty pumpkin seeds.",
      description:
        "Sweet potato gets blended until silky with coconut milk and stock, then whisked with white miso for that deeply savoury, can't-quite-place-it flavour. A squeeze of lime at the end keeps it from feeling heavy, and toasted pumpkin seeds add the crunch.",
      tags: ["35 minutes", "Vegan", "Freezer-friendly", "Cosy"],
      ingredients: [
        { qty: 800, unit: "g", name: "sweet potatoes, peeled and cubed" },
        { qty: 1, unit: "", name: "onion, roughly chopped" },
        { qty: 2, unit: "clove", name: "garlic, chopped" },
        { qty: 1, unit: "tbsp", name: "freshly grated ginger" },
        { qty: 2, unit: "tbsp", name: "white miso paste" },
        { qty: 400, unit: "ml", name: "coconut milk" },
        { qty: 500, unit: "ml", name: "vegetable stock" },
        { qty: 1, unit: "tbsp", name: "olive oil" },
        { qty: 1, unit: "", name: "lime, juiced" },
        { qty: 2, unit: "tbsp", name: "pumpkin seeds, toasted" },
        { text: "Salt and chilli flakes, to taste" },
      ],
      steps: [
        "Heat the olive oil in a large pot over medium heat. Add the onion and cook for 5 minutes until soft, then add the garlic and ginger for 1 minute more.",
        "Add the sweet potato, coconut milk and stock. Bring to a simmer, cover and cook for 18–20 minutes, until the sweet potato is completely tender.",
        "Blend until silky with a stick blender. Whisk the miso with a ladleful of hot soup, then stir it back into the pot.",
        "Add the lime juice, taste, and season with salt and a pinch of chilli flakes.",
        "Ladle into bowls and top with toasted pumpkin seeds and a swirl of coconut milk.",
      ],
      tip: "Don't let the soup boil hard after the miso goes in — gentle heat keeps its savoury depth intact.",
    },
    {
      id: "golden-coconut-dal",
      title: "Golden Coconut Dal",
      category: "Soup & cozy",
      diet: "Vegan",
      time: 35,
      difficulty: "Easy",
      baseServings: 4,
      servingLabel: "servings",
      rating: 4.9,
      reviews: 165,
      emoji: "🍛",
      bg: "#ffe59b",
      accent: "#d18c12",
      pattern: "dots",
      blurb: "Creamy red lentils simmered with turmeric, coconut milk and ginger — dinner from the pantry.",
      description:
        "Red lentils melt into a creamy, golden pot of comfort with almost no effort. Turmeric, cumin, ginger and garlic build the flavour base, coconut milk makes it rich, and a squeeze of lemon at the end wakes the whole thing up. Serve with flatbread for scooping.",
      tags: ["35 minutes", "Vegan", "Pantry-friendly", "Batch-cook"],
      ingredients: [
        { qty: 250, unit: "g", name: "red lentils, rinsed" },
        { qty: 1, unit: "", name: "onion, finely chopped" },
        { qty: 3, unit: "clove", name: "garlic, crushed" },
        { qty: 1, unit: "tbsp", name: "freshly grated ginger" },
        { qty: 2, unit: "tsp", name: "ground turmeric" },
        { qty: 1, unit: "tsp", name: "ground cumin" },
        { qty: 400, unit: "ml", name: "coconut milk" },
        { qty: 600, unit: "ml", name: "vegetable stock" },
        { qty: 1, unit: "tbsp", name: "olive oil" },
        { qty: 1, unit: "", name: "lemon, cut into wedges" },
        { text: "Fresh coriander and warm flatbreads, to serve" },
      ],
      steps: [
        "Heat the olive oil in a large pan over medium heat. Cook the onion for 5 minutes until soft and golden at the edges.",
        "Add the garlic, ginger, turmeric and cumin and stir for 1 minute, until the spices smell fragrant.",
        "Tip in the lentils, coconut milk and stock. Bring to a gentle simmer and cook for 20–25 minutes, stirring often, until the lentils are soft and creamy.",
        "Season well with salt and add a squeeze of lemon. Loosen with a splash of hot water if it feels too thick.",
        "Spoon into bowls, scatter with coriander and serve with lemon wedges and warm flatbreads.",
      ],
      tip: "Red lentils love a stir — give the pan a scrape every few minutes so nothing catches on the bottom.",
    },
    {
      id: "tahini-cookies",
      title: "Tahini Choc Chip Cookies",
      category: "Sweet things",
      diet: "Vegetarian",
      time: 22,
      difficulty: "Easy",
      baseServings: 12,
      servingLabel: "cookies",
      rating: 4.9,
      reviews: 412,
      emoji: "🍪",
      bg: "#f2d9bf",
      accent: "#7c4a26",
      pattern: "checks",
      blurb: "Chewy, nutty and deeply chocolatey — one bowl, no mixer, ready before the kettle's cold.",
      description:
        "Tahini does something magical in a cookie: it keeps the middle chewy, adds a savoury sesame depth and makes the whole thing taste grown-up without any extra effort. One bowl, a wooden spoon and a generous amount of dark chocolate are all you need.",
      tags: ["22 minutes", "One bowl", "No mixer", "Freezer-friendly"],
      ingredients: [
        { qty: 120, unit: "g", name: "tahini, well stirred" },
        { qty: 100, unit: "g", name: "light brown sugar" },
        { qty: 1, unit: "", name: "large egg" },
        { qty: 1, unit: "tsp", name: "vanilla extract" },
        { qty: 100, unit: "g", name: "plain flour" },
        { qty: 0.5, unit: "tsp", name: "baking soda" },
        { qty: 0.5, unit: "tsp", name: "flaky salt" },
        { qty: 150, unit: "g", name: "dark chocolate, roughly chopped" },
        { text: "Extra flaky salt, for sprinkling" },
      ],
      steps: [
        "Heat the oven to 180°C (160°C fan) and line two baking trays with parchment.",
        "Whisk the tahini, brown sugar, egg and vanilla in a bowl until smooth and glossy.",
        "Add the flour, baking soda and salt and fold until just combined, then stir through the chopped chocolate.",
        "Roll the dough into 12 balls, place on the trays with plenty of space, and flatten each one slightly with the back of a spoon.",
        "Bake for 9–11 minutes, until the edges are set but the centres still look a little soft. Sprinkle with flaky salt and cool on the trays for 10 minutes before moving.",
      ],
      tip: "Pull them out while the centres look underdone — they keep cooking on the hot tray and end up chewy in the middle.",
    },
    {
      id: "strawberry-ricotta-toast",
      title: "Roasted Strawberry Ricotta Toast",
      category: "Sweet things",
      diet: "Vegetarian",
      time: 15,
      difficulty: "Easy",
      baseServings: 2,
      servingLabel: "servings",
      rating: 4.7,
      reviews: 88,
      emoji: "🍓",
      bg: "#ffd4d6",
      accent: "#d63b4a",
      pattern: "stripes",
      blurb: "Jammy roasted strawberries over whipped ricotta and crisp sourdough, finished with honey and pistachios.",
      description:
        "Sweet enough for dessert, quick enough for breakfast. Roasting strawberries with a little honey concentrates their flavour into something syrupy and intense, which is the perfect contrast to cool, creamy ricotta on golden toast. A crack of black pepper on top is the unexpected bit everyone asks about.",
      tags: ["15 minutes", "Summer", "No-fuss dessert", "Brunch"],
      ingredients: [
        { qty: 250, unit: "g", name: "strawberries, hulled and halved" },
        { qty: 1, unit: "tsp", name: "honey, plus extra to serve" },
        { qty: 1, unit: "tsp", name: "olive oil" },
        { qty: 2, unit: "slice", name: "thick sourdough" },
        { qty: 150, unit: "g", name: "ricotta" },
        { qty: 1, unit: "tsp", name: "lemon zest" },
        { qty: 1, unit: "tbsp", name: "pistachios, roughly chopped" },
        { text: "Black pepper and extra honey, to serve" },
      ],
      steps: [
        "Heat the oven to 200°C (180°C fan). Toss the strawberries with the honey and olive oil on a small baking tray.",
        "Roast for 8–10 minutes, until the strawberries are soft and syrupy at the edges.",
        "Meanwhile, toast the sourdough until golden. Spread each slice generously with ricotta.",
        "Spoon the warm strawberries and their juices over the toast. Scatter with lemon zest and pistachios.",
        "Finish with a drizzle of honey and a crack of black pepper — trust us on the pepper.",
      ],
      tip: "No strawberries? Roasted grapes or cherries work beautifully with ricotta and black pepper too.",
    },
  ];

  const recipeById = (id) => RECIPES.find((recipe) => recipe.id === id);
  const dietEmoji = (diet) => (diet === "Vegan" ? "🌱" : diet === "Pescatarian" ? "🐟" : "🥬");

  /* ------------------------------------------------------------------ *
   * 2. Persistent state (saved recipes + shopping list)
   * ------------------------------------------------------------------ */
  const SAVED_KEY = "spoonful-saved-v1";
  const LIST_KEY = "spoonful-list-v1";

  let savedRecipes = new Set();
  try {
    const raw = JSON.parse(window.localStorage.getItem(SAVED_KEY) || "[]");
    if (Array.isArray(raw)) {
      raw.forEach((id) => {
        if (recipeById(id)) savedRecipes.add(id);
      });
    }
  } catch {
    savedRecipes = new Set();
  }

  let listItems = [];
  try {
    const raw = JSON.parse(window.localStorage.getItem(LIST_KEY) || "[]");
    if (Array.isArray(raw)) {
      listItems = raw
        .filter((item) => item && typeof item.id === "string" && typeof item.name === "string")
        .map((item) => ({
          id: item.id,
          qty: String(item.qty || ""),
          name: String(item.name),
          recipe: String(item.recipe || "Added by you"),
          recipeId: item.recipeId || null,
          checked: Boolean(item.checked),
          manual: Boolean(item.manual),
        }));
    }
  } catch {
    listItems = [];
  }

  const persistSaved = () => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(Array.from(savedRecipes)));
    } catch {
      /* Storage unavailable — session state still works. */
    }
  };

  const persistList = () => {
    try {
      window.localStorage.setItem(LIST_KEY, JSON.stringify(listItems));
    } catch {
      /* Storage unavailable — session state still works. */
    }
  };

  /* ------------------------------------------------------------------ *
   * 3. DOM references
   * ------------------------------------------------------------------ */
  const menuToggle = $("#menu-toggle");
  const nav = $("#primary-nav");
  const heroSearchForm = $("#hero-search-form");
  const heroSearch = $("#hero-search");
  const recipeSearch = $("#recipe-search");
  const timeFilter = $("#time-filter");
  const dietFilter = $("#diet-filter");
  const savedFilter = $("#saved-filter");
  const savedTotal = $("#saved-total");
  const categoryTabs = $("#category-tabs");
  const recipeGrid = $("#recipe-grid");
  const recipeCount = $("#recipe-count");
  const recipeEmpty = $("#recipe-empty");
  const resetRecipesBtn = $("#reset-recipes");
  const emptyResetBtn = $("#empty-reset");
  const dialog = $("#recipe-dialog");
  const dialogClose = $("#recipe-dialog-close");
  const dialogSave = $("#dialog-save");
  const addToListBtn = $("#add-to-list");
  const servingsMinus = $("#servings-minus");
  const servingsPlus = $("#servings-plus");
  const listDrawer = $("#list-drawer");
  const listBackdrop = $("#list-backdrop");
  const listBody = $("#list-body");
  const listCount = $("#list-count");
  const listProgress = $("#list-progress");
  const openListBtn = $("#open-list");
  const closeListBtn = $("#close-list");
  const clearListBtn = $("#clear-list");
  const copyListBtn = $("#copy-list");
  const manualAddForm = $("#manual-add-form");
  const manualItemInput = $("#manual-item");
  const toastEl = $("#toast");

  /* ------------------------------------------------------------------ *
   * 4. Header, mobile nav, reveal, toast
   * ------------------------------------------------------------------ */
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    nav.classList.toggle("is-open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("click", (event) => {
    if (
      window.innerWidth <= 960 &&
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  let toastTimer = null;
  const showToast = (message) => {
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("show");
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2800);
  };

  /* ------------------------------------------------------------------ *
   * 5. Filters, category tabs & recipe grid
   * ------------------------------------------------------------------ */
  const state = {
    category: "All",
    time: "any",
    diet: "all",
    query: "",
    savedOnly: false,
  };

  const hasActiveFilters = () =>
    state.category !== "All" ||
    state.time !== "any" ||
    state.diet !== "all" ||
    state.query.trim() !== "" ||
    state.savedOnly;

  const countForCategory = (category) =>
    category === "All" ? RECIPES.length : RECIPES.filter((recipe) => recipe.category === category).length;

  const renderTabs = () => {
    const names = ["All", ...CATEGORIES];
    categoryTabs.innerHTML = names
      .map((name) => {
        const active = state.category === name;
        return `<button class="cat-tab${active ? " is-active" : ""}" type="button" data-category="${escapeHtml(name)}" aria-pressed="${active}">${escapeHtml(name)} <span class="cat-count">${countForCategory(name)}</span></button>`;
      })
      .join("");
  };

  const updateTabsUI = () => {
    $$(".cat-tab", categoryTabs).forEach((tab) => {
      const active = tab.dataset.category === state.category;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
  };

  const syncControls = () => {
    recipeSearch.value = state.query;
    heroSearch.value = state.query;
    timeFilter.value = state.time;
    dietFilter.value = state.diet;
    savedFilter.classList.toggle("is-active", state.savedOnly);
    savedFilter.setAttribute("aria-pressed", String(state.savedOnly));
  };

  const recipeSearchText = (recipe) =>
    [
      recipe.title,
      recipe.category,
      recipe.diet,
      recipe.difficulty,
      recipe.blurb,
      recipe.description,
      `${recipe.time} min`,
      `${recipe.time} minutes`,
      recipe.baseServings,
      ...recipe.tags,
      ...recipe.ingredients.map((ing) => ing.name || ing.text || ""),
      ...recipe.steps,
    ]
      .join(" ")
      .toLowerCase();

  const matchesFilters = (recipe) => {
    if (state.category !== "All" && recipe.category !== state.category) return false;
    if (state.time !== "any" && recipe.time > Number(state.time)) return false;

    if (state.diet !== "all") {
      if (state.diet === "Vegetarian") {
        if (recipe.diet !== "Vegetarian" && recipe.diet !== "Vegan") return false;
      } else if (recipe.diet !== state.diet) {
        return false;
      }
    }

    if (state.savedOnly && !savedRecipes.has(recipe.id)) return false;

    const query = state.query.trim().toLowerCase();
    if (query && !recipeSearchText(recipe).includes(query)) return false;

    return true;
  };

  const heartSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.6 4.8 7 4.8c2 0 3.6 1.1 5 2.9 1.4-1.8 3-2.9 5-2.9 3.4 0 5.5 3.2 4.3 6.5-1.8 4.6-9.3 9.2-9.3 9.2Z"/></svg>`;

  const cardMarkup = (recipe, index) => {
    const saved = savedRecipes.has(recipe.id);
    return `<article class="recipe-card" data-id="${recipe.id}" style="animation-delay:${index * 45}ms">
      <div class="recipe-visual pattern-${recipe.pattern}" style="--dish-bg:${recipe.bg};--dish-accent:${recipe.accent}">
        <span class="visual-pattern" aria-hidden="true"></span>
        <span class="visual-cat">${escapeHtml(recipe.category)}</span>
        <button class="heart-btn${saved ? " is-saved" : ""}" type="button" data-save="${recipe.id}" aria-pressed="${saved}" aria-label="${saved ? "Remove" : "Save"} ${escapeHtml(recipe.title)} ${saved ? "from" : "to"} saved recipes">${heartSvg}</button>
        <div class="plate"><span class="plate-emoji" role="img" aria-label="${escapeHtml(recipe.title)}">${recipe.emoji}</span></div>
        <span class="visual-time"><span aria-hidden="true">⏱</span> ${recipe.time} min</span>
      </div>
      <div class="recipe-body">
        <h3>${escapeHtml(recipe.title)}</h3>
        <p class="recipe-desc">${escapeHtml(recipe.blurb)}</p>
        <div class="recipe-meta">
          <span class="recipe-rating"><span class="star" aria-hidden="true">★</span>${recipe.rating.toFixed(1)} <small>(${recipe.reviews})</small></span>
          <span class="diet-pill ${recipe.diet.toLowerCase()}"><span aria-hidden="true">${dietEmoji(recipe.diet)}</span>${recipe.diet}</span>
        </div>
        <div class="recipe-foot">
          <span class="recipe-serves">${recipe.difficulty} · serves ${recipe.baseServings}</span>
          <button class="view-btn" type="button" data-open-recipe="${recipe.id}">View recipe <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </article>`;
  };

  const renderRecipes = () => {
    const filtered = RECIPES.filter(matchesFilters);
    const active = hasActiveFilters();

    if (filtered.length) {
      recipeGrid.innerHTML = filtered.map(cardMarkup).join("");
      recipeGrid.hidden = false;
      recipeEmpty.hidden = true;
    } else {
      recipeGrid.innerHTML = "";
      recipeGrid.hidden = true;
      recipeEmpty.hidden = false;
    }

    recipeCount.innerHTML = `<strong>${filtered.length}</strong> of ${RECIPES.length} recipes${active ? " match your filters" : " in the box"}`;
    resetRecipesBtn.hidden = !active;
  };

  const resetAllFilters = () => {
    state.category = "All";
    state.time = "any";
    state.diet = "all";
    state.query = "";
    state.savedOnly = false;
    updateTabsUI();
    syncControls();
    renderRecipes();
  };

  const scrollToRecipes = () => {
    $("#recipes").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  };

  categoryTabs.addEventListener("click", (event) => {
    const tab = event.target.closest(".cat-tab");
    if (!tab) return;
    state.category = tab.dataset.category;
    updateTabsUI();
    renderRecipes();
  });

  recipeSearch.addEventListener("input", () => {
    state.query = recipeSearch.value;
    heroSearch.value = recipeSearch.value;
    renderRecipes();
  });

  heroSearch.addEventListener("input", () => {
    state.query = heroSearch.value;
    recipeSearch.value = heroSearch.value;
    renderRecipes();
  });

  heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = heroSearch.value;
    recipeSearch.value = heroSearch.value;
    renderRecipes();
    scrollToRecipes();
  });

  timeFilter.addEventListener("change", () => {
    state.time = timeFilter.value;
    renderRecipes();
  });

  dietFilter.addEventListener("change", () => {
    state.diet = dietFilter.value;
    renderRecipes();
  });

  savedFilter.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    savedFilter.classList.toggle("is-active", state.savedOnly);
    savedFilter.setAttribute("aria-pressed", String(state.savedOnly));
    renderRecipes();
  });

  resetRecipesBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  /* ------------------------------------------------------------------ *
   * 6. Saved recipes
   * ------------------------------------------------------------------ */
  const updateDialogSaveButton = () => {
    const recipe = activeRecipeId ? recipeById(activeRecipeId) : null;
    if (!recipe) return;
    const saved = savedRecipes.has(recipe.id);
    dialogSave.classList.toggle("is-saved", saved);
    dialogSave.setAttribute("aria-pressed", String(saved));
    dialogSave.innerHTML = saved
      ? `Saved <span aria-hidden="true">♥</span>`
      : `Save recipe <span aria-hidden="true">♡</span>`;
  };

  const syncSavedUI = () => {
    savedTotal.textContent = String(savedRecipes.size);

    $$(".heart-btn[data-save]").forEach((btn) => {
      const saved = savedRecipes.has(btn.dataset.save);
      const recipe = recipeById(btn.dataset.save);
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      if (recipe) {
        btn.setAttribute(
          "aria-label",
          `${saved ? "Remove" : "Save"} ${recipe.title} ${saved ? "from" : "to"} saved recipes`
        );
      }
    });

    updateDialogSaveButton();
  };

  const toggleSaved = (id, { silent = false } = {}) => {
    const recipe = recipeById(id);
    if (!recipe) return;

    const wasSaved = savedRecipes.has(id);
    if (wasSaved) savedRecipes.delete(id);
    else savedRecipes.add(id);

    persistSaved();

    if (state.savedOnly) renderRecipes();
    syncSavedUI();

    if (!silent) {
      showToast(wasSaved ? `Removed ${recipe.title} from saved recipes.` : `Saved ${recipe.title} for later.`);
    }
  };

  /* ------------------------------------------------------------------ *
   * 7. Quantity formatting + ingredient scaling
   * ------------------------------------------------------------------ */
  const FRACTIONS = [
    [0.125, "⅛"],
    [0.25, "¼"],
    [0.333, "⅓"],
    [0.375, "⅜"],
    [0.5, "½"],
    [0.625, "⅝"],
    [0.667, "⅔"],
    [0.75, "¾"],
    [0.875, "⅞"],
  ];

  const formatQty = (value) => {
    if (!Number.isFinite(value) || value <= 0) return "";
    const rounded = Math.round(value * 100) / 100;
    const nearestInt = Math.round(rounded);

    if (Math.abs(rounded - nearestInt) < 0.02) return String(nearestInt);

    const whole = Math.floor(rounded + 0.001);
    const frac = rounded - whole;
    let glyph = null;
    let bestDiff = 0.06;

    FRACTIONS.forEach(([val, symbol]) => {
      const diff = Math.abs(frac - val);
      if (diff < bestDiff) {
        bestDiff = diff;
        glyph = symbol;
      }
    });

    if (glyph) return whole > 0 ? `${whole}${glyph}` : glyph;
    return rounded >= 10 ? String(Math.round(rounded)) : String(Math.round(rounded * 10) / 10);
  };

  const UNIT_FORMS = {
    clove: ["clove", "cloves"],
    can: ["can", "cans"],
    handful: ["handful", "handfuls"],
    slice: ["slice", "slices"],
    bunch: ["bunch", "bunches"],
    sprig: ["sprig", "sprigs"],
  };

  const unitLabel = (unit, amount) => {
    if (!unit) return "";
    const forms = UNIT_FORMS[unit];
    if (forms) return amount > 1 ? forms[1] : forms[0];
    return unit;
  };

  const formatIngredient = (ingredient, factor) => {
    if (ingredient.text) return { qty: "", name: ingredient.text };
    const amount = ingredient.qty * factor;
    const qtyNumber = formatQty(amount);
    const unit = unitLabel(ingredient.unit, amount);
    return { qty: [qtyNumber, unit].filter(Boolean).join(" "), name: ingredient.name };
  };

  const servingWord = (recipe, n) => {
    const label = recipe.servingLabel || "servings";
    if (n === 1) return label.replace(/s$/, "");
    return label;
  };

  /* ------------------------------------------------------------------ *
   * 8. Recipe dialog
   * ------------------------------------------------------------------ */
  let activeRecipeId = null;
  let currentServings = 4;
  let lastRecipeTrigger = null;

  const renderDialogIngredients = () => {
    const recipe = activeRecipeId ? recipeById(activeRecipeId) : null;
    if (!recipe) return;

    const keepChecked = new Set(
      $$("#ingredient-list input[type='checkbox']:checked").map((input) => input.dataset.ingredient)
    );
    const factor = currentServings / recipe.baseServings;

    $("#servings-value").textContent = `${currentServings} ${servingWord(recipe, currentServings)}`;
    servingsMinus.disabled = currentServings <= 1;
    servingsPlus.disabled = currentServings >= 12;

    $("#ingredient-list").innerHTML = recipe.ingredients
      .map((ingredient, index) => {
        const { qty, name } = formatIngredient(ingredient, factor);
        const text = qty
          ? `<strong>${escapeHtml(qty)}</strong> ${escapeHtml(name)}`
          : escapeHtml(name);
        return `<li class="ingredient-item">
          <label>
            <input type="checkbox" data-ingredient="${index}">
            <span class="ingredient-text">${text}</span>
          </label>
        </li>`;
      })
      .join("");

    keepChecked.forEach((index) => {
      const box = $(`#ingredient-list input[data-ingredient="${index}"]`);
      if (box) box.checked = true;
    });
  };

  const openRecipe = (id) => {
    const recipe = recipeById(id);
    if (!recipe) return;

    lastRecipeTrigger = document.activeElement;
    activeRecipeId = recipe.id;
    currentServings = recipe.baseServings;

    const side = $("#recipe-dialog-side");
    side.className = `recipe-dialog-side pattern-${recipe.pattern}`;
    side.style.setProperty("--dish-bg", recipe.bg);
    side.style.setProperty("--dish-accent", recipe.accent);

    $("#recipe-dialog-side-label").textContent = `Spoonful recipe box · ${recipe.category}`;
    $("#recipe-dialog-plate").innerHTML = `<span class="dialog-emoji" aria-hidden="true">${recipe.emoji}</span>`;
    $("#recipe-dialog-side-note").textContent = `“${recipe.blurb}”`;

    $("#recipe-dialog-cat").innerHTML = `<span>${escapeHtml(recipe.category)}</span> · ${escapeHtml(recipe.difficulty)}`;
    $("#recipe-dialog-title").textContent = recipe.title;
    $("#recipe-dialog-desc").textContent = recipe.description;
    $("#recipe-dialog-meta").innerHTML = `
      <span class="meta-chip"><span aria-hidden="true">⏱</span> ${recipe.time} minutes</span>
      <span class="meta-chip"><span aria-hidden="true">🍽</span> ${recipe.difficulty}</span>
      <span class="meta-chip"><span aria-hidden="true">★</span> ${recipe.rating.toFixed(1)} (${recipe.reviews})</span>
      <span class="meta-chip"><span aria-hidden="true">${dietEmoji(recipe.diet)}</span> ${recipe.diet}</span>`;
    $("#recipe-dialog-tags").innerHTML = recipe.tags.map((tag) => `<span>#${escapeHtml(tag)}</span>`).join("");
    $("#recipe-dialog-tip").textContent = recipe.tip;
    $("#step-list").innerHTML = recipe.steps
      .map(
        (step, index) =>
          `<li class="step-item"><span class="step-num" aria-hidden="true">${index + 1}</span><p>${escapeHtml(step)}</p></li>`
      )
      .join("");

    renderDialogIngredients();
    updateDialogSaveButton();

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("modal-open");
    dialog.scrollTop = 0;
    $(".recipe-dialog-main", dialog).scrollTop = 0;
  };

  const closeRecipe = () => {
    if (!dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      document.body.classList.remove("modal-open");
    }
  };

  dialogClose.addEventListener("click", closeRecipe);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeRecipe();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    activeRecipeId = null;
    if (
      !listDrawer.classList.contains("is-open") &&
      lastRecipeTrigger &&
      document.contains(lastRecipeTrigger) &&
      typeof lastRecipeTrigger.focus === "function"
    ) {
      lastRecipeTrigger.focus();
    }
  });

  servingsMinus.addEventListener("click", () => {
    if (currentServings > 1) {
      currentServings -= 1;
      renderDialogIngredients();
    }
  });

  servingsPlus.addEventListener("click", () => {
    if (currentServings < 12) {
      currentServings += 1;
      renderDialogIngredients();
    }
  });

  dialogSave.addEventListener("click", () => {
    if (activeRecipeId) toggleSaved(activeRecipeId, { silent: true });
  });

  addToListBtn.addEventListener("click", () => {
    const recipe = activeRecipeId ? recipeById(activeRecipeId) : null;
    if (!recipe) return;

    const factor = currentServings / recipe.baseServings;
    let addedCount = 0;
    let updatedCount = 0;

    recipe.ingredients.forEach((ingredient, index) => {
      const { qty, name } = formatIngredient(ingredient, factor);
      const id = `${recipe.id}:${index}`;
      const existing = listItems.find((item) => item.id === id);

      if (existing) {
        existing.qty = qty;
        existing.name = name;
        existing.checked = false;
        updatedCount += 1;
      } else {
        listItems.push({
          id,
          qty,
          name,
          recipe: recipe.title,
          recipeId: recipe.id,
          checked: false,
          manual: false,
        });
        addedCount += 1;
      }
    });

    persistList();
    const message =
      addedCount > 0
        ? `Added ${addedCount} ingredient${addedCount === 1 ? "" : "s"} for ${recipe.title} to your list.`
        : `Updated ${recipe.title} in your shopping list.`;

    const opener = lastRecipeTrigger;
    closeRecipe();
    renderList();
    openListDrawer();
    if (opener) lastFocusBeforeList = opener;
    showToast(message);
  });

  /* ------------------------------------------------------------------ *
   * 9. Shopping list drawer
   * ------------------------------------------------------------------ */
  let lastFocusBeforeList = null;

  const updateListMeta = () => {
    const total = listItems.length;
    const checked = listItems.filter((item) => item.checked).length;

    listCount.textContent = String(total);
    openListBtn.setAttribute("aria-label", `Open shopping list (${total} ${total === 1 ? "item" : "items"})`);

    if (total === 0) {
      listProgress.textContent = "Nothing on the list yet";
    } else if (checked === total) {
      listProgress.textContent = `All ${total} items picked up — you're good to go 🎉`;
    } else {
      listProgress.textContent = `${checked} of ${total} picked up`;
    }

    clearListBtn.disabled = total === 0;
    copyListBtn.disabled = total === 0;
  };

  const renderList = () => {
    if (!listItems.length) {
      listBody.innerHTML = `<div class="drawer-empty">
        <div class="empty-icon" aria-hidden="true">🧺</div>
        <h3>Your list is empty.</h3>
        <p>Open a recipe and tap “Add to shopping list” — we'll sort out the quantities for you.</p>
        <button class="btn btn-tomato" type="button" data-browse-recipes>Browse recipes</button>
      </div>`;
    } else {
      listBody.innerHTML = listItems
        .map((item) => {
          const qtyHtml = item.qty ? `<b class="list-qty">${escapeHtml(item.qty)}</b> ` : "";
          return `<li class="list-item${item.checked ? " is-checked" : ""}">
            <label>
              <input type="checkbox" data-check="${escapeHtml(item.id)}" ${item.checked ? "checked" : ""}>
              <span class="list-text">
                <span class="list-line">${qtyHtml}<span class="list-name">${escapeHtml(item.name)}</span></span>
                <small>${escapeHtml(item.recipe)}</small>
              </span>
            </label>
            <button class="remove-item" type="button" data-remove="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)} from list">✕</button>
          </li>`;
        })
        .join("");
    }

    updateListMeta();
  };

  const openListDrawer = ({ focusClose = true } = {}) => {
    lastFocusBeforeList = document.activeElement;
    closeMenu();
    renderList();
    listDrawer.classList.add("is-open");
    listBackdrop.classList.add("is-open");
    listDrawer.setAttribute("aria-hidden", "false");
    listBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    if (focusClose) window.setTimeout(() => closeListBtn.focus(), 60);
  };

  const closeListDrawer = ({ restoreFocus = true } = {}) => {
    if (!listDrawer.classList.contains("is-open")) return;
    listDrawer.classList.remove("is-open");
    listBackdrop.classList.remove("is-open");
    listDrawer.setAttribute("aria-hidden", "true");
    listBackdrop.setAttribute("aria-hidden", "true");
    if (!dialog.open) document.body.classList.remove("drawer-open");
    if (restoreFocus && lastFocusBeforeList && typeof lastFocusBeforeList.focus === "function") {
      lastFocusBeforeList.focus();
    }
  };

  openListBtn.addEventListener("click", () => openListDrawer());
  $("#footer-open-list").addEventListener("click", () => openListDrawer());
  closeListBtn.addEventListener("click", () => closeListDrawer());
  listBackdrop.addEventListener("click", () => closeListDrawer());

  // Checkbox toggles + item removal inside the drawer
  listBody.addEventListener("change", (event) => {
    const checkbox = event.target.closest("input[data-check]");
    if (!checkbox) return;
    const item = listItems.find((entry) => entry.id === checkbox.dataset.check);
    if (!item) return;
    item.checked = checkbox.checked;
    persistList();
    const row = checkbox.closest(".list-item");
    if (row) row.classList.toggle("is-checked", item.checked);
    updateListMeta();
  });

  listBody.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove]");
    if (!removeBtn) return;
    const id = removeBtn.dataset.remove;
    const item = listItems.find((entry) => entry.id === id);
    listItems = listItems.filter((entry) => entry.id !== id);
    persistList();
    renderList();
    if (item) showToast(`Removed ${item.name} from your list.`);
  });

  manualAddForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = manualItemInput.value.trim();
    if (!value) {
      manualItemInput.focus();
      return;
    }

    const id = `manual-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    listItems.push({
      id,
      qty: "",
      name: value,
      recipe: "Added by you",
      recipeId: null,
      checked: false,
      manual: true,
    });
    persistList();
    renderList();
    manualAddForm.reset();
    manualItemInput.focus();
    showToast(`Added “${value}” to your list.`);
  });

  clearListBtn.addEventListener("click", () => {
    if (!listItems.length) return;
    listItems = [];
    persistList();
    renderList();
    showToast("Shopping list cleared.");
  });

  const copyToClipboard = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* fall through to the legacy path */
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      textarea.remove();
      return ok;
    } catch {
      return false;
    }
  };

  copyListBtn.addEventListener("click", async () => {
    if (!listItems.length) return;
    const lines = ["Spoonful shopping list", ""];
    listItems.forEach((item) => {
      const line = [item.qty, item.name].filter(Boolean).join(" ");
      const note = item.manual ? "" : `  (${item.recipe})`;
      lines.push(`[${item.checked ? "x" : " "}] ${line}${note}`);
    });
    lines.push("", "— from spoonful.cooking");

    const ok = await copyToClipboard(lines.join("\n"));
    showToast(ok ? "Shopping list copied to clipboard." : "Couldn't copy automatically — select the items and copy instead.");
  });

  // Keep keyboard focus inside the open list drawer
  listDrawer.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !listDrawer.classList.contains("is-open")) return;
    const focusables = $$(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      listDrawer
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------ *
   * 10. Global click delegation + surprise me
   * ------------------------------------------------------------------ */
  document.addEventListener("click", (event) => {
    const saveBtn = event.target.closest("[data-save]");
    if (saveBtn) {
      event.stopPropagation();
      toggleSaved(saveBtn.dataset.save);
      return;
    }

    const quickChip = event.target.closest("[data-quick-category]");
    if (quickChip) {
      state.category = quickChip.dataset.quickCategory;
      state.time = "any";
      state.diet = "all";
      state.query = "";
      state.savedOnly = false;
      updateTabsUI();
      syncControls();
      renderRecipes();
      scrollToRecipes();
      return;
    }

    const browseBtn = event.target.closest("[data-browse-recipes]");
    if (browseBtn) {
      closeListDrawer({ restoreFocus: false });
      scrollToRecipes();
      return;
    }

    const openBtn = event.target.closest("[data-open-recipe]");
    if (openBtn) {
      openRecipe(openBtn.dataset.openRecipe);
      return;
    }

    const card = event.target.closest(".recipe-card");
    if (card && !event.target.closest("button")) {
      openRecipe(card.dataset.id);
    }
  });

  let lastSurpriseId = null;
  const surpriseMe = () => {
    const pool = RECIPES.filter((recipe) => recipe.id !== lastSurpriseId);
    const recipe = pool[Math.floor(Math.random() * pool.length)];
    lastSurpriseId = recipe.id;
    openRecipe(recipe.id);
  };

  $$("#surprise-btn, #tonight-surprise").forEach((btn) => btn.addEventListener("click", surpriseMe));

  /* ------------------------------------------------------------------ *
   * 11. Global Escape + year + init
   * ------------------------------------------------------------------ */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (listDrawer.classList.contains("is-open") && !dialog.open) {
      closeListDrawer();
    } else if (nav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderTabs();
  renderRecipes();
  renderList();
  syncSavedUI();
  syncControls();
})();
