/* ============================================================
   KitchenAI — Recipe Finder  (app.js)
   Works entirely in the browser — no API key needed.
   ============================================================ */

// ── Recipe Database ──────────────────────────────────────────
const RECIPE_DB = [
  {
    name: "Spaghetti Aglio e Olio",
    time: "20 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["pasta", "garlic", "olive oil"],
    all: ["pasta", "garlic", "olive oil", "chili flakes", "parsley"],
    steps: [
      "Cook pasta in salted boiling water until al dente.",
      "Slice garlic thinly and toast in olive oil over low heat until golden.",
      "Add chili flakes, then toss the drained pasta in the oil.",
      "Finish with chopped parsley, season to taste, and serve immediately."
    ]
  },
  {
    name: "Classic Omelette",
    time: "10 min", difficulty: "Easy",
    cuisine: "French",
    key: ["egg"],
    all: ["egg", "butter", "salt", "pepper", "cheese"],
    steps: [
      "Whisk 3 eggs with salt and pepper until fully combined.",
      "Melt butter in a non-stick pan over medium heat.",
      "Pour in eggs and stir gently with a spatula, letting the edges set.",
      "Add cheese in the centre, fold the omelette and slide onto a plate."
    ]
  },
  {
    name: "Tomato Basil Bruschetta",
    time: "15 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["tomato", "garlic"],
    all: ["tomato", "garlic", "bread", "olive oil", "basil", "salt"],
    steps: [
      "Dice tomatoes and mix with minced garlic, olive oil, and salt.",
      "Toast or grill slices of bread until golden.",
      "Rub each slice with a cut garlic clove while still hot.",
      "Spoon the tomato mix on top, garnish with basil, and serve."
    ]
  },
  {
    name: "Chicken Stir-Fry",
    time: "25 min", difficulty: "Easy",
    cuisine: "Asian",
    key: ["chicken", "onion"],
    all: ["chicken", "onion", "garlic", "soy sauce", "olive oil", "bell pepper", "ginger"],
    steps: [
      "Slice chicken into thin strips and season with salt and pepper.",
      "Heat oil in a wok over high heat. Stir-fry garlic and ginger for 30 sec.",
      "Add chicken and cook until golden, about 5 minutes.",
      "Toss in onion and bell pepper, add soy sauce and stir-fry 3 more minutes."
    ]
  },
  {
    name: "Potato & Egg Hash",
    time: "30 min", difficulty: "Easy",
    cuisine: "American",
    key: ["potato", "egg"],
    all: ["potato", "egg", "onion", "olive oil", "paprika", "salt", "pepper"],
    steps: [
      "Dice potatoes into small cubes and parboil for 5 minutes, then drain.",
      "Fry onion in olive oil until soft. Add potatoes and fry until crispy.",
      "Season with paprika, salt, and pepper.",
      "Make wells in the hash and crack in eggs. Cover and cook 3–4 min until set."
    ]
  },
  {
    name: "Garlic Butter Rice",
    time: "20 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["rice", "garlic"],
    all: ["rice", "garlic", "butter", "salt", "chicken stock"],
    steps: [
      "Sauté minced garlic in butter for 1 minute until fragrant.",
      "Add rice and stir to coat every grain in the butter.",
      "Pour in chicken stock (or water), bring to a boil, then reduce to a simmer.",
      "Cover and cook 15 minutes. Fluff with a fork before serving."
    ]
  },
  {
    name: "Cheesy Scrambled Eggs",
    time: "10 min", difficulty: "Easy",
    cuisine: "American",
    key: ["egg", "cheese"],
    all: ["egg", "cheese", "butter", "cream", "chives", "salt", "pepper"],
    steps: [
      "Whisk eggs with cream, salt, and pepper.",
      "Melt butter in a pan on low heat and add the egg mixture.",
      "Stir slowly and constantly with a spatula until small curds form.",
      "Remove from heat, fold in grated cheese and serve topped with chives."
    ]
  },
  {
    name: "Pasta Pomodoro",
    time: "25 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["pasta", "tomato"],
    all: ["pasta", "tomato", "garlic", "olive oil", "basil", "salt"],
    steps: [
      "Cook pasta in well-salted boiling water until al dente.",
      "Crush tomatoes with your hands and fry with garlic in olive oil for 15 min.",
      "Toss the drained pasta in the sauce, adding a splash of pasta water.",
      "Finish with fresh basil leaves and a drizzle of extra-virgin olive oil."
    ]
  },
  {
    name: "Lemon Herb Roast Chicken",
    time: "1 hr 20 min", difficulty: "Medium",
    cuisine: "French",
    key: ["chicken", "lemon"],
    all: ["chicken", "lemon", "garlic", "butter", "thyme", "rosemary", "salt", "pepper"],
    steps: [
      "Preheat oven to 200 °C. Pat chicken dry and season generously inside and out.",
      "Mix softened butter with garlic, lemon zest, thyme, and rosemary. Rub all over the chicken.",
      "Stuff the cavity with lemon halves and any remaining garlic cloves.",
      "Roast for 1 hour 15 min until juices run clear. Rest 10 minutes before carving."
    ]
  },
  {
    name: "Tomato & Cheese Toast",
    time: "10 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["tomato", "cheese"],
    all: ["tomato", "cheese", "bread", "olive oil", "salt", "pepper", "oregano"],
    steps: [
      "Slice tomatoes and pat dry. Slice or grate cheese.",
      "Toast a slice of bread until golden.",
      "Arrange tomato slices on the toast, top with cheese.",
      "Grill or broil 2–3 minutes until cheese bubbles. Season and serve."
    ]
  },
  {
    name: "Spanish Tortilla",
    time: "35 min", difficulty: "Medium",
    cuisine: "Spanish",
    key: ["potato", "egg", "onion"],
    all: ["potato", "egg", "onion", "olive oil", "salt", "pepper"],
    steps: [
      "Slice potatoes and onion thinly. Cook gently in plenty of olive oil until soft, ~15 min.",
      "Beat 6 eggs with salt. Drain the potatoes and mix into the eggs.",
      "Heat a little oil in a pan, pour in the mixture, and cook on low until edges set.",
      "Place a plate on top and flip. Slide back into the pan to cook the other side 3 min."
    ]
  },
  {
    name: "Beef & Onion Burger",
    time: "20 min", difficulty: "Easy",
    cuisine: "American",
    key: ["beef", "onion"],
    all: ["beef", "onion", "garlic", "bread", "salt", "pepper", "cheese", "tomato"],
    steps: [
      "Mix ground beef with diced onion, garlic, salt, and pepper. Shape into patties.",
      "Cook patties in a hot skillet 3–4 min per side for medium.",
      "Add cheese in the last minute and cover until melted.",
      "Serve in a bun with sliced tomato and onion."
    ]
  },
  {
    name: "Pasta Carbonara",
    time: "25 min", difficulty: "Medium",
    cuisine: "Italian",
    key: ["pasta", "egg", "cheese"],
    all: ["pasta", "egg", "cheese", "bacon", "garlic", "black pepper"],
    steps: [
      "Cook pasta until al dente. Reserve 1 cup pasta water.",
      "Fry diced bacon until crispy. Add garlic and cook 1 min.",
      "Whisk together eggs, grated pecorino/parmesan, and pepper.",
      "Off heat, toss pasta with bacon, then quickly mix in egg mixture, adding pasta water to create a silky sauce."
    ]
  },
  {
    name: "Fried Rice",
    time: "15 min", difficulty: "Easy",
    cuisine: "Asian",
    key: ["rice", "egg"],
    all: ["rice", "egg", "onion", "garlic", "soy sauce", "olive oil", "carrot", "peas"],
    steps: [
      "Use day-old cold rice for best results. Heat oil in a wok until very hot.",
      "Stir-fry garlic and onion for 1 minute, then add carrot and peas.",
      "Push veggies aside, scramble the egg in the wok, then mix everything together.",
      "Add rice and soy sauce, toss constantly on high heat for 3–4 minutes."
    ]
  },
  {
    name: "Spinach & Egg Frittata",
    time: "25 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["spinach", "egg"],
    all: ["spinach", "egg", "onion", "olive oil", "cheese", "salt", "pepper"],
    steps: [
      "Sauté onion in olive oil until soft. Add spinach and wilt for 2 minutes.",
      "Whisk 6 eggs with salt, pepper, and grated cheese.",
      "Pour eggs over spinach in an oven-safe skillet. Cook until edges set, ~3 min.",
      "Transfer to a 190 °C oven and bake 10 minutes until puffed and golden."
    ]
  },
  {
    name: "Beef Bolognese",
    time: "50 min", difficulty: "Medium",
    cuisine: "Italian",
    key: ["beef", "tomato", "pasta"],
    all: ["beef", "tomato", "pasta", "onion", "garlic", "olive oil", "red wine", "carrot", "celery"],
    steps: [
      "Finely dice onion, carrot, and celery. Sauté in olive oil for 5 minutes.",
      "Add garlic and ground beef, cook until browned.",
      "Pour in red wine and let it evaporate, then add crushed tomatoes.",
      "Simmer on low heat for 30 minutes. Toss with cooked pasta and serve."
    ]
  },
  {
    name: "Cheesy Potato Gratin",
    time: "55 min", difficulty: "Medium",
    cuisine: "French",
    key: ["potato", "cheese"],
    all: ["potato", "cheese", "cream", "garlic", "butter", "thyme", "salt", "pepper"],
    steps: [
      "Preheat oven to 180 °C. Slice potatoes very thinly.",
      "Rub a baking dish with garlic and butter. Layer potato slices, seasoning each layer.",
      "Pour cream over the top and cover with grated cheese.",
      "Bake 45 minutes covered, then uncover and bake 10 more minutes until golden."
    ]
  },
  {
    name: "Chicken & Rice Soup",
    time: "40 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["chicken", "rice"],
    all: ["chicken", "rice", "onion", "garlic", "carrot", "celery", "chicken stock", "parsley"],
    steps: [
      "Simmer chicken pieces in stock with onion, carrot, celery, and garlic for 25 min.",
      "Remove chicken, shred the meat, and discard the bones.",
      "Return chicken to the pot, add rice, and cook 15 more minutes.",
      "Season, garnish with parsley, and serve hot."
    ]
  },
  {
    name: "Lemon Pasta",
    time: "20 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["pasta", "lemon"],
    all: ["pasta", "lemon", "butter", "parmesan", "garlic", "cream", "parsley"],
    steps: [
      "Cook pasta until al dente. Reserve ½ cup pasta water.",
      "Melt butter, add garlic and cook 1 min. Add cream and lemon juice.",
      "Toss pasta in the sauce with parmesan and pasta water to loosen.",
      "Finish with lemon zest and fresh parsley."
    ]
  },
  {
    name: "Tomato Egg Drop Soup",
    time: "15 min", difficulty: "Easy",
    cuisine: "Chinese",
    key: ["tomato", "egg"],
    all: ["tomato", "egg", "garlic", "chicken stock", "cornstarch", "sesame oil", "green onion"],
    steps: [
      "Dice tomatoes and cook with garlic in a splash of oil for 3 minutes.",
      "Add chicken stock and bring to a boil.",
      "Stir in cornstarch mixed with water to thicken slightly.",
      "Slowly drizzle in beaten egg while stirring, add sesame oil and green onion."
    ]
  },
  {
    name: "Garlic Chicken Thighs",
    time: "35 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["chicken", "garlic"],
    all: ["chicken", "garlic", "lemon", "olive oil", "thyme", "paprika", "salt", "pepper"],
    steps: [
      "Score the chicken thighs and season with paprika, salt, and pepper.",
      "Sear skin-side down in an oven-safe pan over medium-high heat for 5 min.",
      "Add whole garlic cloves, lemon slices, and thyme to the pan.",
      "Transfer to a 200 °C oven and roast 25 minutes until cooked through."
    ]
  },
  {
    name: "Spicy Beef Tacos",
    time: "25 min", difficulty: "Easy",
    cuisine: "Mexican",
    key: ["beef", "onion", "tomato"],
    all: ["beef", "onion", "tomato", "garlic", "chili powder", "cumin", "lime", "tortilla", "cheese"],
    steps: [
      "Cook ground beef with onion and garlic until browned.",
      "Add chili powder, cumin, and diced tomato. Cook 5 more minutes.",
      "Warm tortillas in a dry pan. Fill with the beef mixture.",
      "Top with shredded cheese, squeeze of lime, and any toppings you like."
    ]
  },
  {
    name: "Shakshuka",
    time: "25 min", difficulty: "Easy",
    cuisine: "Middle Eastern",
    key: ["tomato", "egg"],
    all: ["tomato", "egg", "onion", "garlic", "bell pepper", "cumin", "paprika", "chili", "olive oil"],
    steps: [
      "Sauté onion and bell pepper in olive oil until soft.",
      "Add garlic, cumin, paprika, and chili; cook 1 minute until fragrant.",
      "Pour in crushed tomatoes. Simmer 10 minutes until sauce thickens.",
      "Make wells, crack in eggs, cover and cook 5–7 min until whites are set."
    ]
  },
  {
    name: "Potato Soup",
    time: "30 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["potato", "onion"],
    all: ["potato", "onion", "garlic", "butter", "chicken stock", "cream", "chives", "salt", "pepper"],
    steps: [
      "Sauté onion and garlic in butter until translucent.",
      "Add diced potatoes and chicken stock. Bring to a boil and simmer 20 min.",
      "Blend until smooth, then stir in cream.",
      "Season to taste and serve topped with chives."
    ]
  },
  {
    name: "Rice & Egg Bowl",
    time: "15 min", difficulty: "Easy",
    cuisine: "Asian",
    key: ["rice", "egg"],
    all: ["rice", "egg", "soy sauce", "sesame oil", "green onion", "butter"],
    steps: [
      "Cook or reheat rice until hot.",
      "Fry an egg in butter to your liking (sunny-side up works great here).",
      "Place the egg on the rice. Drizzle soy sauce and sesame oil over.",
      "Top with sliced green onion and serve immediately."
    ]
  },
  {
    name: "Spinach & Garlic Sauté",
    time: "10 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["spinach", "garlic"],
    all: ["spinach", "garlic", "olive oil", "lemon", "salt", "chili flakes"],
    steps: [
      "Heat olive oil in a wide pan over medium heat.",
      "Add sliced garlic and chili flakes; sauté 30 seconds.",
      "Add spinach in batches, tossing to wilt — about 2–3 minutes.",
      "Squeeze over lemon juice and season with salt. Serve immediately."
    ]
  },
  {
    name: "Cheesy Rice",
    time: "20 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["rice", "cheese"],
    all: ["rice", "cheese", "butter", "onion", "garlic", "chicken stock", "parsley"],
    steps: [
      "Cook onion and garlic in butter until soft. Add rice and toast 1 min.",
      "Add chicken stock and bring to a boil, then reduce to a simmer.",
      "Cover and cook 15 minutes until rice is tender and liquid absorbed.",
      "Stir in grated cheese, season, and garnish with parsley."
    ]
  },
  {
    name: "Roast Potatoes",
    time: "45 min", difficulty: "Easy",
    cuisine: "British",
    key: ["potato"],
    all: ["potato", "olive oil", "garlic", "rosemary", "salt", "pepper"],
    steps: [
      "Peel and cut potatoes into chunks. Parboil 7–8 minutes, then drain.",
      "Shake the pan vigorously to rough up the edges.",
      "Toss in olive oil, garlic, and rosemary on a roasting tray.",
      "Roast at 220 °C for 35 minutes, turning halfway, until golden and crispy."
    ]
  },
  {
    name: "Chicken & Tomato Pasta",
    time: "30 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["chicken", "tomato", "pasta"],
    all: ["chicken", "tomato", "pasta", "garlic", "onion", "olive oil", "basil", "parmesan"],
    steps: [
      "Cook pasta until al dente. Meanwhile dice and brown chicken in olive oil.",
      "Add onion and garlic to the chicken and cook until soft.",
      "Pour in crushed or diced tomatoes and simmer 10 minutes.",
      "Toss with pasta, top with basil and grated parmesan."
    ]
  },
  {
    name: "Lemon Roast Potatoes",
    time: "50 min", difficulty: "Easy",
    cuisine: "Greek",
    key: ["potato", "lemon"],
    all: ["potato", "lemon", "garlic", "olive oil", "oregano", "chicken stock", "salt", "pepper"],
    steps: [
      "Cut potatoes into wedges and place in a roasting dish.",
      "Whisk together lemon juice, olive oil, garlic, oregano, salt, and pepper.",
      "Pour the mixture over the potatoes along with ½ cup stock.",
      "Roast at 200 °C for 45 minutes, turning halfway until golden and tender."
    ]
  },
  {
    name: "Beef & Vegetable Stew",
    time: "1 hr 10 min", difficulty: "Medium",
    cuisine: "French",
    key: ["beef", "potato", "onion"],
    all: ["beef", "potato", "onion", "carrot", "garlic", "tomato", "beef stock", "red wine", "thyme"],
    steps: [
      "Cut beef into chunks and brown in batches in a heavy pot over high heat.",
      "Add onion, carrot, and garlic; cook 3 minutes.",
      "Add tomatoes, stock, red wine, and thyme. Bring to a boil.",
      "Add potato chunks, reduce heat and simmer covered for 50 minutes until tender."
    ]
  },
  {
    name: "Garlic Shrimp Pasta",
    time: "20 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["pasta", "garlic"],
    all: ["pasta", "garlic", "shrimp", "olive oil", "butter", "chili flakes", "parsley", "lemon"],
    steps: [
      "Cook pasta until al dente. Reserve ½ cup pasta water.",
      "Sauté garlic and chili in butter and olive oil until fragrant.",
      "Add shrimp and cook 2 min per side until pink.",
      "Toss with pasta, pasta water, parsley, and a squeeze of lemon."
    ]
  },
  {
    name: "Spinach & Cheese Quesadilla",
    time: "15 min", difficulty: "Easy",
    cuisine: "Mexican",
    key: ["spinach", "cheese"],
    all: ["spinach", "cheese", "tortilla", "garlic", "olive oil", "salt", "sour cream"],
    steps: [
      "Wilt spinach with garlic in a pan, 2 minutes. Season with salt.",
      "Lay a tortilla flat and spread spinach on half. Top generously with cheese.",
      "Fold over and cook in a dry pan 2 min per side until golden and melted.",
      "Cut into wedges and serve with sour cream."
    ]
  },
  {
    name: "Tomato & Garlic Soup",
    time: "30 min", difficulty: "Easy",
    cuisine: "Italian",
    key: ["tomato", "garlic", "onion"],
    all: ["tomato", "garlic", "onion", "olive oil", "vegetable stock", "cream", "basil"],
    steps: [
      "Roast tomatoes, garlic, and onion with olive oil at 200 °C for 20 minutes.",
      "Transfer to a blender with stock and blitz until smooth.",
      "Return to pan, stir in cream, and gently heat.",
      "Season, swirl in more cream and garnish with basil leaves."
    ]
  },
  {
    name: "Ham & Cheese Omelette",
    time: "12 min", difficulty: "Easy",
    cuisine: "French",
    key: ["egg", "cheese"],
    all: ["egg", "cheese", "ham", "butter", "chives", "salt", "pepper"],
    steps: [
      "Whisk 3 eggs with salt and pepper.",
      "Melt butter in a pan over medium heat.",
      "Pour in eggs and gently stir until just beginning to set.",
      "Add diced ham and cheese, fold the omelette and slide onto a plate."
    ]
  },
  {
    name: "Pasta e Fagioli",
    time: "35 min", difficulty: "Medium",
    cuisine: "Italian",
    key: ["pasta", "tomato", "onion"],
    all: ["pasta", "tomato", "onion", "garlic", "cannellini beans", "celery", "carrot", "olive oil", "rosemary"],
    steps: [
      "Sauté onion, carrot, and celery in olive oil until soft.",
      "Add garlic, rosemary, and crushed tomatoes. Cook 5 minutes.",
      "Add beans and stock. Simmer 15 minutes.",
      "Add pasta directly to the pot and cook until al dente. Serve with olive oil."
    ]
  },
  {
    name: "Egg & Spinach Breakfast Bowl",
    time: "15 min", difficulty: "Easy",
    cuisine: "Global",
    key: ["egg", "spinach"],
    all: ["egg", "spinach", "garlic", "olive oil", "feta", "lemon", "salt"],
    steps: [
      "Wilt spinach with garlic in olive oil for 2 minutes.",
      "Make a well and crack in eggs. Reduce heat, cover and cook 4 minutes.",
      "Squeeze over lemon juice and crumble feta on top.",
      "Season and serve directly from the pan."
    ]
  },
  {
    name: "Chicken Fried Rice",
    time: "20 min", difficulty: "Easy",
    cuisine: "Asian",
    key: ["chicken", "rice", "egg"],
    all: ["chicken", "rice", "egg", "onion", "garlic", "soy sauce", "sesame oil", "peas", "carrot"],
    steps: [
      "Dice chicken and cook in a wok with oil until golden.",
      "Add garlic and onion, stir-fry 2 minutes. Add peas and carrot.",
      "Push to the side, scramble eggs in the wok, then mix everything.",
      "Add cold rice and soy sauce. Toss on high heat 3–4 minutes. Finish with sesame oil."
    ]
  },
  {
    name: "Beef & Rice Bowl",
    time: "25 min", difficulty: "Easy",
    cuisine: "Korean",
    key: ["beef", "rice"],
    all: ["beef", "rice", "garlic", "soy sauce", "sesame oil", "ginger", "onion", "egg", "green onion"],
    steps: [
      "Mix ground beef with garlic, soy sauce, sesame oil, and ginger.",
      "Cook the beef mixture in a pan until browned and saucy.",
      "Serve over steamed rice in a bowl.",
      "Top with a fried egg, sliced green onion, and a drizzle of sesame oil."
    ]
  },
  {
    name: "Leek & Potato Soup",
    time: "35 min", difficulty: "Easy",
    cuisine: "British",
    key: ["potato", "onion"],
    all: ["potato", "leek", "onion", "butter", "chicken stock", "cream", "chives", "salt"],
    steps: [
      "Slice leeks and onions; sweat in butter over low heat for 10 minutes.",
      "Add diced potatoes and stock. Bring to a boil and simmer 20 minutes.",
      "Blend until silky smooth. Stir in cream and season.",
      "Serve warm or chilled, topped with chives."
    ]
  },
  {
    name: "Garlic Tomato Baked Eggs",
    time: "25 min", difficulty: "Easy",
    cuisine: "Mediterranean",
    key: ["egg", "tomato", "garlic"],
    all: ["egg", "tomato", "garlic", "olive oil", "feta", "oregano", "chili flakes", "bread"],
    steps: [
      "Pour crushed tomatoes into an oven-safe dish. Add garlic, olive oil, and oregano.",
      "Season and bake at 200 °C for 10 minutes.",
      "Make wells and crack in eggs. Crumble feta over the top.",
      "Return to oven 8–10 minutes until whites are set. Serve with crusty bread."
    ]
  },
  {
    name: "Lemon Chicken Soup",
    time: "40 min", difficulty: "Easy",
    cuisine: "Greek",
    key: ["chicken", "lemon", "egg"],
    all: ["chicken", "lemon", "egg", "rice", "chicken stock", "carrot", "celery", "salt"],
    steps: [
      "Bring chicken stock to a simmer with carrot and celery.",
      "Add cooked shredded chicken and rice. Simmer 15 minutes.",
      "Whisk eggs with lemon juice in a bowl.",
      "Temper egg mixture with a ladle of hot soup, then stir back into the pot."
    ]
  }
];

// ── State ────────────────────────────────────────────────────
const INGREDIENTS = new Set();

// ── DOM refs ─────────────────────────────────────────────────
const input        = document.getElementById('ingredientInput');
const addBtn       = document.getElementById('addBtn');
const tagsEl       = document.getElementById('selectedTags');
const emptyMsg     = document.getElementById('emptyMsg');
const clearAll     = document.getElementById('clearAll');
const findBtn      = document.getElementById('findBtn');
const loader       = document.getElementById('loader');
const resultsSec   = document.getElementById('resultsSection');
const grid         = document.getElementById('recipesGrid');
const countBadge   = document.getElementById('resultsCount');
const overlay      = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose   = document.getElementById('modalClose');

// ── Ingredient management ────────────────────────────────────
function addIngredient(raw) {
  // Handle comma-separated input
  const parts = raw.split(',').map(s => s.trim().toLowerCase().replace(/[^a-z\s-]/g, '').trim()).filter(Boolean);
  let added = false;
  parts.forEach(clean => {
    if (clean && !INGREDIENTS.has(clean)) {
      INGREDIENTS.add(clean);
      added = true;
    }
  });
  input.value = '';
  if (added) {
    renderTags();
    syncQuickTags();
    // Auto-find recipes as soon as tags are added
    if (INGREDIENTS.size > 0) findRecipes();
  }
}

function removeIngredient(ing) {
  INGREDIENTS.delete(ing);
  renderTags();
  syncQuickTags();
  if (INGREDIENTS.size > 0) findRecipes();
  else {
    resultsSec.style.display = 'none';
    if (loader) loader.style.display = 'none';
  }
}

function renderTags() {
  const arr = [...INGREDIENTS];
  emptyMsg.style.display    = arr.length ? 'none' : '';
  clearAll.style.display    = arr.length ? '' : 'none';
  if (findBtn) findBtn.disabled = arr.length === 0;

  // Remove old chips
  tagsEl.querySelectorAll('.sel-tag, .selected-chip').forEach(t => t.remove());

  arr.forEach(ing => {
    const tag = document.createElement('span');
    // Support both CSS themes
    tag.className = 'sel-tag selected-chip';
    tag.innerHTML = `${ing} <button class="sel-tag-remove chip-remove" data-ing="${ing}" aria-label="Remove ${ing}">×</button>`;
    tagsEl.appendChild(tag);
  });
}

function syncQuickTags() {
  document.querySelectorAll('.quick-tag').forEach(btn => {
    const ing = btn.dataset.ingredient;
    btn.classList.toggle('used', INGREDIENTS.has(ing));
  });
}

// ── Recipe matching engine ───────────────────────────────────
function scoreRecipe(recipe, userSet) {
  const allReq = recipe.all.map(i => i.toLowerCase());
  const keyReq = recipe.key.map(i => i.toLowerCase());

  // Check key ingredients (must have at least one)
  const hasKey = keyReq.some(k => userSet.has(k) || [...userSet].some(u => k.includes(u) || u.includes(k)));
  if (!hasKey) return -1;

  // Score: proportion of recipe ingredients the user has
  let matches = 0;
  const essentials = ['salt', 'pepper', 'olive oil', 'oil', 'butter', 'water', 'stock', 'cream', 'bread'];
  allReq.forEach(req => {
    if (essentials.includes(req)) { matches++; return; } // Pantry staples — assume user has them
    const matched = userSet.has(req) || [...userSet].some(u => req.includes(u) || u.includes(req));
    if (matched) matches++;
  });

  return Math.round((matches / allReq.length) * 100);
}

function findRecipes() {
  if (INGREDIENTS.size === 0) return;

  const userSet = new Set([...INGREDIENTS].map(i => i.toLowerCase()));

  // Score all recipes
  const scored = RECIPE_DB
    .map(r => ({ ...r, matchScore: scoreRecipe(r, userSet) }))
    .filter(r => r.matchScore >= 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 9); // Top 9

  if (loader) loader.style.display = 'none';
  renderResults(scored, userSet);
}

// ── Render results ───────────────────────────────────────────
function renderResults(list, userSet) {
  if (!list.length) {
    countBadge.textContent = '0 found';
    grid.innerHTML = `<p style="font-size:14px;font-style:italic;opacity:.6;grid-column:1/-1;">
      No recipes matched your ingredients yet — try adding more!
    </p>`;
    resultsSec.style.display = 'block';
    return;
  }

  countBadge.textContent = `${list.length} found`;
  grid.innerHTML = '';

  list.forEach((r, i) => {
    const matchClass = r.matchScore >= 75 ? 'high' : r.matchScore >= 50 ? 'med' : 'low';
    const matchLabel = r.matchScore >= 75 ? 'Great match' : r.matchScore >= 50 ? 'Good match' : 'Partial';

    // Ingredient chips — pantry staples assumed available
    const pantryStaples = new Set(['salt', 'pepper', 'olive oil', 'oil', 'butter', 'water', 'stock', 'cream', 'bread']);
    const chips = r.all.map(ing => {
      const have = pantryStaples.has(ing.toLowerCase()) ||
                   userSet.has(ing.toLowerCase()) ||
                   [...userSet].some(u => ing.toLowerCase().includes(u) || u.includes(ing.toLowerCase()));
      return `<span class="ing-chip ${have ? 'have' : 'need'}">${ing}</span>`;
    }).join('');

    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.style.animationDelay = `${i * 55}ms`;
    card.innerHTML = `
      <div class="card-banner ${matchClass}"></div>
      <div class="card-body">
        <div class="card-top">
          <div class="card-name">${r.name}</div>
          <span class="match-pill ${matchClass}">${matchLabel}</span>
        </div>
        <div class="card-meta">${r.time} &nbsp;·&nbsp; ${r.difficulty} &nbsp;·&nbsp; ${r.cuisine}</div>
        <div class="ing-row">${chips}</div>
      </div>
      <div class="card-footer">
        <span class="view-link">
          View recipe
          <svg class="view-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    `;
    card.addEventListener('click', () => openModal(r, userSet));
    grid.appendChild(card);
  });

  resultsSec.style.display = 'block';
  resultsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Modal ────────────────────────────────────────────────────
function openModal(r, userSet) {
  const pantryStaples = new Set(['salt', 'pepper', 'olive oil', 'oil', 'butter', 'water', 'stock', 'cream', 'bread']);

  const ingHtml = r.all.map(ing => {
    const have = pantryStaples.has(ing.toLowerCase()) ||
                 userSet.has(ing.toLowerCase()) ||
                 [...userSet].some(u => ing.toLowerCase().includes(u) || u.includes(ing.toLowerCase()));
    return `<span class="modal-ing-chip have-${have}">${ing}</span>`;
  }).join('');

  const missing = r.all.filter(ing => {
    if (pantryStaples.has(ing.toLowerCase())) return false;
    return !userSet.has(ing.toLowerCase()) &&
           ![...userSet].some(u => ing.toLowerCase().includes(u) || u.includes(ing.toLowerCase()));
  });

  const missingHtml = missing.length
    ? missing.map(m => `<span class="modal-ing-chip need">${m}</span>`).join('')
    : `<span style="font-size:13px;color:var(--sage,#4caf7d);font-style:italic;">✓ You have everything!</span>`;

  const stepsHtml = r.steps.map((s, i) => `
    <li class="step-item">
      <span class="step-num">${i + 1}</span>
      <span class="step-text">${s}</span>
    </li>
  `).join('');

  modalContent.innerHTML = `
    <div class="modal-eyebrow">${r.cuisine} &nbsp;·&nbsp; ${r.difficulty} &nbsp;·&nbsp; ${r.time}</div>
    <h2 class="modal-title">${r.name}</h2>

    <div class="modal-section-title">All Ingredients</div>
    <div class="modal-ingredients">${ingHtml}</div>

    <div class="modal-section-title">Still Need</div>
    <div class="modal-ingredients">${missingHtml}</div>

    <div class="modal-section-title">Instructions</div>
    <ol class="steps-list">${stepsHtml}</ol>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Event listeners ──────────────────────────────────────────
tagsEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-ing]');
  if (btn) removeIngredient(btn.dataset.ing);
});

addBtn.addEventListener('click', () => addIngredient(input.value));

input.addEventListener('keydown', e => {
  if (e.key === 'Enter') addIngredient(input.value);
});

document.querySelectorAll('.quick-tag').forEach(btn => {
  btn.addEventListener('click', () => addIngredient(btn.dataset.ingredient));
});

clearAll.addEventListener('click', () => {
  INGREDIENTS.clear();
  renderTags();
  syncQuickTags();
  resultsSec.style.display  = 'none';
  if (loader) loader.style.display = 'none';
});

if (findBtn) {
  findBtn.addEventListener('click', () => findRecipes());
}

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Fix modal-ing-chip coloring (compatible with both CSS themes)
const style = document.createElement('style');
style.textContent = `
  .modal-ing-chip { display:inline-block; font-size:13px; padding:5px 13px; border-radius:20px; border:1px solid; margin:3px 2px; }
  .modal-ing-chip.have-true,
  .modal-ing-chip.have  { background:#e6ede7; border-color:rgba(109,143,114,.35); color:#3d6b42; }
  .modal-ing-chip.have-false,
  .modal-ing-chip.need  { background:#f2ebe0; border-color:#e4d8c6; color:#9c8774; font-style:italic; }
`;
document.head.appendChild(style);
