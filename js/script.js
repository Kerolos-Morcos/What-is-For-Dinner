// Selecting Elements
var leftSideData = document.getElementById("leftSideData");
var rightSideData = document.getElementById("rightSideData");
var timeWarning = document.getElementById("timeWarning");
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instructions-list");
var nutritionList = document.getElementById("nutrition-list");
var chefTipsList = document.getElementById("tips-tab");
var tryAnotherMeal = document.getElementById("tryAnotherMeal");

// Meal Data Array Of Objects
var meal = [
  // Food 1
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    mImg: "../assets/images/food1.jpeg",
    type: "Seafood",
    difficulty: "Easy",
    rate: "4.8",
    reviewNumber: "356",
    preparationTime: "10",
    cookingTime: "15",
    servingNumber: "2",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    Nutrition: {
      calories: "520",
      protein: "36",
      carbs: "54",
      fat: "18",
      fiber: "3",
      sodium: "620",
    },
    chefTips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  // Food 2
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    mImg: "../assets/images/food2.jpeg",
    type: "Asian",
    difficulty: "Easy",
    rate: "4.6",
    reviewNumber: "289",
    preparationTime: "20",
    cookingTime: "30",
    servingNumber: "4",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    Nutrition: {
      calories: "380",
      protein: "14",
      carbs: "48",
      fat: "16",
      fiber: "12",
      sodium: "480",
    },
    chefTips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
  // Food 3
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    mImg: "../assets/images/food3.jpeg",
    type: "Mediterranean",
    difficulty: "Easy",
    rate: "4.4",
    reviewNumber: "198",
    preparationTime: "15",
    cookingTime: "0",
    servingNumber: "2",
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
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    Nutrition: {
      calories: "320",
      protein: "12",
      carbs: "18",
      fat: "22",
      fiber: "3",
      sodium: "680",
    },
    chefTips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },
  // Food 4
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    mImg: "../assets/images/food4.jpeg",
    type: "Asian",
    difficulty: "Easy",
    rate: "4.5",
    reviewNumber: "324",
    preparationTime: "15",
    cookingTime: "15",
    servingNumber: "4",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    Nutrition: {
      calories: "320",
      protein: "34",
      carbs: "18",
      fat: "12",
      fiber: "5",
      sodium: "840",
    },
    chefTips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  // Food 5
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    mImg: "../assets/images/food5.jpeg",
    type: "American",
    difficulty: "Easy",
    rate: "4.6",
    reviewNumber: "278",
    preparationTime: "15",
    cookingTime: "20",
    servingNumber: "4",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    Nutrition: {
      calories: "420",
      protein: "26",
      carbs: "32",
      fat: "20",
      fiber: "4",
      sodium: "780",
    },
    chefTips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  // Food 6
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    mImg: "../assets/images/food6.jpeg",
    type: "Italian",
    difficulty: "Easy",
    rate: "4.8",
    reviewNumber: "234",
    preparationTime: "15",
    cookingTime: "20",
    servingNumber: "4",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    Nutrition: {
      calories: "520",
      protein: "28",
      carbs: "62",
      fat: "18",
      fiber: "3",
      sodium: "680",
    },
    chefTips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  // Food 7
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    mImg: "../assets/images/food7.jpeg",
    type: "Asian",
    difficulty: "Intermediate",
    rate: "4.7",
    reviewNumber: "389",
    preparationTime: "20",
    cookingTime: "30",
    servingNumber: "4",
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
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes, Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    Nutrition: {
      calories: "450",
      protein: "38",
      carbs: "24",
      fat: "22",
      fiber: "4",
      sodium: "760",
    },
    chefTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  // Food 8
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    mImg: "../assets/images/food8.jpeg",
    type: "American",
    difficulty: "Easy",
    rate: "4.7",
    reviewNumber: "412",
    preparationTime: "15",
    cookingTime: "240",
    servingNumber: "4",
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
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    Nutrition: {
      calories: "620",
      protein: "48",
      carbs: "52",
      fat: "22",
      fiber: "3",
      sodium: "1180",
    },
    chefTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  // Food 9
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    mImg: "../assets/images/food9.jpeg",
    type: "Mediterranean",
    difficulty: "Easy",
    rate: "4.5",
    reviewNumber: "156",
    preparationTime: "20",
    cookingTime: "35",
    servingNumber: "2",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    Nutrition: {
      calories: "480",
      protein: "18",
      carbs: "58",
      fat: "20",
      fiber: "10",
      sodium: "540",
    },
    chefTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  // Food 10
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    mImg: "../assets/images/food10.jpeg",
    type: "Asian",
    difficulty: "Easy",
    rate: "4.7",
    reviewNumber: "367",
    preparationTime: "15",
    cookingTime: "20",
    servingNumber: "2",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    Nutrition: {
      calories: "540",
      protein: "42",
      carbs: "58",
      fat: "14",
      fiber: "4",
      sodium: "1240",
    },
    chefTips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },
  // Food 11
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    mImg: "../assets/images/food11.jpeg",
    type: "Mediterranean",
    difficulty: "Intermediate",
    rate: "4.7",
    reviewNumber: "267",
    preparationTime: "15",
    cookingTime: "60",
    servingNumber: "4",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    Nutrition: {
      calories: "380",
      protein: "18",
      carbs: "36",
      fat: "18",
      fiber: "4",
      sodium: "980",
    },
    chefTips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },
  // Food 12
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    mImg: "../assets/images/food12.jpeg",
    type: "Mediterranean",
    difficulty: "Intermediate",
    rate: "4.8",
    reviewNumber: "234",
    preparationTime: "30",
    cookingTime: "60",
    servingNumber: "4",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    Nutrition: {
      calories: "580",
      protein: "36",
      carbs: "32",
      fat: "32",
      fiber: "8",
      sodium: "820",
    },
    chefTips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
  // Food 13
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    mImg: "../assets/images/food13.jpeg",
    type: "Italian",
    difficulty: "Intermediate",
    rate: "4.9",
    reviewNumber: "478",
    preparationTime: "30",
    cookingTime: "90",
    servingNumber: "4",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    Nutrition: {
      calories: "680",
      protein: "42",
      carbs: "58",
      fat: "28",
      fiber: "6",
      sodium: "920",
    },
    chefTips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  // Food 14
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    mImg: "../assets/images/food14.jpeg",
    type: "Italian",
    difficulty: "Easy",
    rate: "4.5",
    reviewNumber: "189",
    preparationTime: "10",
    cookingTime: "5",
    servingNumber: "2",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    Nutrition: {
      calories: "480",
      protein: "22",
      carbs: "48",
      fat: "22",
      fiber: "3",
      sodium: "680",
    },
    chefTips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  // Food 15
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    mImg: "../assets/images/food15.jpeg",
    type: "Asian",
    difficulty: "Intermediate",
    rate: "4.8",
    reviewNumber: "445",
    preparationTime: "20",
    cookingTime: "15",
    servingNumber: "2",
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
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    Nutrition: {
      calories: "540",
      protein: "32",
      carbs: "62",
      fat: "16",
      fiber: "4",
      sodium: "1120",
    },
    chefTips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  // Food 16
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    mImg: "../assets/images/food16.jpeg",
    type: "American",
    difficulty: "Easy",
    rate: "4.6",
    reviewNumber: "421",
    preparationTime: "15",
    cookingTime: "20",
    servingNumber: "4",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    Nutrition: {
      calories: "650",
      protein: "38",
      carbs: "42",
      fat: "35",
      fiber: "2",
      sodium: "920",
    },
    chefTips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  //  Food 17
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    mImg: "../assets/images/food17.jpeg",
    type: "Asian",
    difficulty: "Intermediate",
    rate: "4.7",
    reviewNumber: "312",
    preparationTime: "15",
    cookingTime: "25",
    servingNumber: "4",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
    ],
    Nutrition: {
      calories: "420",
      protein: "26",
      carbs: "22",
      fat: "26",
      fiber: "5",
      sodium: "890",
    },
    chefTips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },
  // Food 18
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    mImg: "../assets/images/food18.jpeg",
    type: "Seafood",
    difficulty: "Easy",
    rate: "4.9",
    reviewNumber: "187",
    preparationTime: "10",
    cookingTime: "15",
    servingNumber: "2",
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
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.A",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
    ],
    Nutrition: {
      calories: "380",
      protein: "35",
      carbs: "28",
      fat: "14",
      fiber: "0",
      sodium: "720",
    },
    chefTips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal",
    ],
  },
  // Food 19
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    mImg: "../assets/images/food19.jpeg",
    type: "Italian",
    difficulty: "Intermediate",
    rate: "4.9",
    reviewNumber: "512",
    preparationTime: "90",
    cookingTime: "12",
    servingNumber: "2",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    Nutrition: {
      calories: "580",
      protein: "24",
      carbs: "68",
      fat: "22",
      fiber: "4",
      sodium: "920",
    },
    chefTips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
];

// Get a Random Meal
var usedIndexes = [];
function getRandomMeal() {
  var randomIndex = Math.floor(Math.random() * meal.length);
  if (usedIndexes.length === meal.length) {
    usedIndexes = [];
  }
  while (usedIndexes.includes(randomIndex)) {
    randomIndex = Math.floor(Math.random() * meal.length);
  }
  usedIndexes.push(randomIndex);
  console.log(usedIndexes, randomIndex);
  return meal[randomIndex];
}
var randomMeal = getRandomMeal();

// Display All Meal Data
displayMealData();
function displayMealData() {
  displayWarningTimeDiv();
  displayLeftSideData();
  displayRightSideData();
}

// Display Warning Time Div
function displayWarningTimeDiv() {
  Number(randomMeal.preparationTime) + Number(randomMeal.cookingTime) > 45
    ? (timeWarning.style.display = "block")
    : (timeWarning.style.display = "none");
}

// Left Side Data
function displayLeftSideData() {
  var leftBox = `
      <div class="left-side-img">
        <img src=${randomMeal.mImg} alt="food" />
        <div class="rating-review">
          <div class="rating-item d-flex align-items-center gap-2">
            <i class="fa fa-star"></i>
            <p id="ratingRatio">
              ${randomMeal.rate}
              <span id="ratingTotalNumber">(${randomMeal.reviewNumber} reviews)</span>
            </p>
          </div>
        </div>
        <div class="cooking-data">
          <div class="cooking-items d-flex align-items-center justify-content-evenly gap-4">
            <div class="cooking-item">
              <i class="fa fa-clock"></i>
              <p>Prep Time</p>
              <span id="prepTime">${randomMeal.preparationTime} min</span>
            </div>
            <div class="cooking-item">
              <i class="fa fa-fire-burner"></i>
              <p>Cook Time</p>
              <span id="cookTime">${randomMeal.cookingTime} min</span>
            </div>
            <div class="cooking-item">
              <i class="fa fa-users"></i>
              <p>Savings</p>
              <span id="servingCount">${randomMeal.servingNumber} People</span>
            </div>
          </div>
        </div>
      </div>
  `;

  leftSideData.innerHTML = leftBox;
}

// Right Side Data
function displayRightSideData() {
  handleMealHeadings();
  handleMealTabs();
}

// Meal Headings
function handleMealHeadings() {
  var rightHeadingBox = `
            <div class="meal-right-side-text pt-4">
                    <div class="difficulty-nationality-spans d-flex gap-2" >
                      <span>${randomMeal.difficulty}</span>
                      <span>${randomMeal.type}</span>
                    </div>
                    <h3>${randomMeal.name}</h3>
                    <p>${randomMeal.description}</p>
                  </div>
    `;
  rightSideData.innerHTML = rightHeadingBox;
}

// Meal Tabs
function handleMealTabs() {
  handleIngredientsTab();
  handleInstructionsTab();
  handleNutritionTab();
  handleChefTipsTab();
}

// Handling Meal Tabs
// Ingredients
function handleIngredientsTab() {
  var ingredientsBox = "";
  for (var i = 0; i < randomMeal.ingredients.length; i++) {
    ingredientsBox += `
    <ul class="ingredients-list" >
                        <li class="d-flex align-items-center">
                          <div
                            class="num rounded-5 d-flex align-items-center justify-content-center text-white flex-lg-shrink-0"
                          >
                            ${i + 1}
                          </div>
                          <span>${randomMeal.ingredients[i]}</span>
                        </li>
                      </ul>
    `;
  }
  ingredientsList.innerHTML = ingredientsBox;
}
// Instructions
function handleInstructionsTab() {
  var instructionsBox = "";
  for (var i = 0; i < randomMeal.instructions.length; i++) {
    instructionsBox += `
      <div class="list-item d-flex">
                        <div
                          class="num d-flex rounded-2 align-items-center justify-content-center text-white flex-shrink-0"
                        >
                          ${i + 1}
                        </div>
                        <div class="flex-1 pt-2">
                          <p>
                            ${randomMeal.instructions[i]}
                          </p>
                        </div>
                      </div>
      `;
  }
  instructionsList.innerHTML = instructionsBox;
}
// Nutrition
function handleNutritionTab() {
  var nutritionBox = `
    <div class="row gy-3 gx-2">
                        <!-- Calories -->
                        <div class="col-12 col-md-6">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-orange d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-fire text-orange"></i>
                              </div>
                              <span class="title">Calories</span>
                            </div>
                            <span class="value" id="calories-value">
                              ${randomMeal.Nutrition.calories} kcal
                            </span>
                          </div>
                        </div>

                        <!-- Protein -->
                        <div class="col-12 col-md-6">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-blue d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-dumbbell text-blue"></i>
                              </div>
                              <span class="title">Protein</span>
                            </div>
                            <span class="value" id="protein-value">${randomMeal.Nutrition.protein}g</span>
                          </div>
                        </div>

                        <!-- Carbs -->
                        <div class="col-12 col-md-6">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-yellow d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-wheat-awn text-yellow"></i>
                              </div>
                              <span class="title">Carbohydrates</span>
                            </div>
                            <span class="value" id="carbs-value">${randomMeal.Nutrition.carbs}g</span>
                          </div>
                        </div>

                        <!-- Fat -->
                        <div class="col-12 col-md-6">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-red d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-droplet text-red"></i>
                              </div>
                              <span class="title">Fat</span>
                            </div>
                            <span class="value" id="fat-value">${randomMeal.Nutrition.fat}g</span>
                          </div>
                        </div>

                        <!-- Fiber -->
                        <div class="col-12 col-md-6">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-green d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-seedling text-green"></i>
                              </div>
                              <span class="title">Fiber</span>
                            </div>
                            <span class="value" id="fiber-value">${randomMeal.Nutrition.fiber}g</span>
                          </div>
                        </div>

                        <!-- Sodium -->
                        <div class="col-12 col-md-6 mb-3">
                          <div
                            class="nutrition-card d-flex justify-content-between align-items-center"
                          >
                            <div class="d-flex align-items-center gap-2">
                              <div
                                class="icon-box bg-pink d-flex justify-content-center align-items-center"
                              >
                                <i class="fa fa-cube text-pink"></i>
                              </div>
                              <span class="title">Sodium</span>
                            </div>
                            <span class="value" id="sodium-value">${randomMeal.Nutrition.sodium}mg</span>
                          </div>
                        </div>
                      </div>
    `;
  nutritionList.innerHTML = nutritionBox;
}
// Chef's Tips
function handleChefTipsTab() {
  var chefTipsBox = "";
  for (var i = 0; i < randomMeal.chefTips.length; i++) {
    chefTipsBox += `
    <div id="tips-list" class="d-flex flex-column gap-3">
        <!-- Tip Item -->
        <div class="tip-card d-flex gap-3 align-items-start">
            <div class="check-icon">
                <i class="fa fa-check"></i>
            </div>
            <p class="tip-text">
                ${randomMeal.chefTips[i]}
            </p>
        </div>               
    </div>
      `;
  }
  chefTipsList.innerHTML = chefTipsBox;
}

// Display Random Meal Button
function displayRandomlyMealData() {
  randomMeal = getRandomMeal();
  displayMealData();
}
