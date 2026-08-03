export type MenuItem = {
  name: string;
  price?: string;
  description?: string;
  featured?: boolean;
};

export type MenuSection = {
  name: string;
  note?: string;
  items: MenuItem[];
};

export type MenuGroup = {
  id: string;
  label: string;
  eyebrow: string;
  intro: string;
  sections: MenuSection[];
};

export const menuGroups: MenuGroup[] = [
  {
    id: "dinner",
    label: "Main Menu",
    eyebrow: "Served daily",
    intro: "New Orleans inspired plates, Southern comfort, hand-cut steaks and Gulf seafood.",
    sections: [
      {
        name: "Appetizers",
        items: [
          { name: "Bayou Shrimp Dip", price: "$12.99", description: "A creamy shrimp blend served with our chipotle chips.", featured: true },
          { name: "Pesto Goat Cheese Dip", price: "$12.99", description: "The house favorite, served with toasted French bread." },
          { name: "Buffalo Wings", price: "$12.99", description: "A dozen wings with homemade bleu cheese. Mild, Medium, Hot, Too Hot, or BBQ." },
          { name: "Chicken Tenders", price: "$11.99", description: "Southern battered and fried tender white meat with honey mustard." },
          { name: "Fried Calamari Rings", price: "$12.99" },
          { name: "Cajun Popcorn", price: "$12.99", description: "Crispy fried crawfish tails and shrimp with remoulade." },
          { name: "Shrimp Cocktail", price: "$11.99", description: "Eight large low-country boiled shrimp with cocktail sauce." },
          { name: "Gator Bites", price: "$14.99", description: "A Crawdaddy's favorite. Cajun battered and fried with remoulade.", featured: true },
          { name: "Fried Green Tomatoes", price: "$12.99", description: "Crispy fried and topped with lump crab cream sauce." },
          { name: "Stuffed Portobello", price: "$11.99", description: "Portobello mushrooms stuffed with our shrimp dip." },
          { name: "Steamed Mussels", price: "$12.99", description: "Blue lip mussels sauteed in tomato wine sauce with grilled French bread." },
          { name: "Crawdaddy's Crab Cakes", price: "$13.99", description: "Two lump and claw meat cakes with mixed greens and remoulade.", featured: true },
          { name: "Fried Catfish Niblets", price: "$12.99", description: "Southern cornmeal fried with remoulade." },
          { name: "Blackened Scallops", price: "$15.99", description: "Tomato-clam wine sauce and grilled French bread." },
          { name: "Oysters on the Half Shell", price: "$12.99 / $20.99", description: "Half dozen or dozen fresh Gulf oysters with the trimmings.", featured: true },
          { name: "Buffalo Cauliflower", price: "$10.99", description: "Deep fried and tossed in your choice of buffalo sauce." },
        ],
      },
      {
        name: "Soups & Salads",
        note: "Homemade dressings: Ranch, Dill Ranch, Bleu Cheese, Honey Mustard, Caesar, Parmesan Vinaigrette, Tomato Vinaigrette, and Mandarin Balsamic Vinaigrette.",
        items: [
          { name: "Fried Chicken Salad", price: "$12.99", description: "Fried chicken over a garden salad with your choice of dressing." },
          { name: "Blackened or Grilled Chicken Salad", price: "$12.99", description: "Tender chicken over our garden salad with your choice of dressing." },
          { name: "Salmon Caesar", price: "$13.99", description: "Fresh salmon, homemade Caesar salad, red onions and fried capers." },
          { name: "Black & Bleu Caesar", price: "$14.99", description: "Blackened ribeye, Caesar salad, red onions, fried capers and bleu cheese crumbles." },
          { name: "Crawdaddy's Garden Salad", price: "$3.99 / $8.99", description: "Tomatoes, cucumbers, broccoli, carrots, onions, mushrooms, cheese, croutons and romaine." },
          { name: "Mandarin Chicken Salad", price: "$14.99", description: "Grilled chicken, mandarin oranges, candied pecans and bleu cheese crumbles." },
          { name: "Pulled Pork Gumbo", price: "$5.99 / $9.99", description: "Creole-style pulled pork, sausage, okra and white rice." },
          { name: "Gulf Shrimp Bisque", price: "$5.99 / $9.99", description: "A creamy blend of shrimp and seafood stock." },
          { name: "Soup of the Day", price: "$5.99 / $9.99", description: "Ask your server for today's selection." },
        ],
      },
      {
        name: "Cajun Flavors",
        items: [
          { name: "Crawfish Etouffee", price: "$15.99", description: "Add shrimp, chicken, or Andouille sausage for $2.49 each.", featured: true },
          { name: "Jambalaya", price: "$12.99", description: "Chicken and Andouille sausage served with rice." },
          { name: "Cajun Sampler Platter", price: "$17.99", description: "Crawfish Etouffee, Jambalaya and Gumbo.", featured: true },
        ],
      },
      {
        name: "Sandwiches",
        note: "Served with kettle chips. Add fries $1.00. Make any sandwich a wrap for $0.50.",
        items: [
          { name: "Fried Shrimp Po Boy", price: "$11.99", description: "Gambino's French bread with remoulade." },
          { name: "Fried Crawfish Po Boy", price: "$11.99", description: "Gambino's French bread with remoulade." },
          { name: "Fried Oyster Po Boy", price: "$11.99", description: "Gambino's French bread with remoulade." },
          { name: "French Dip", price: "$12.99", description: "Slow-roasted beef, horseradish and jack cheese with au jus." },
          { name: "Philly Steak Sandwich", price: "$13.99", description: "Sauteed onions and peppers with jack cheese on French bread." },
          { name: "Ribeye Steak Sandwich", price: "$13.99", description: "Grilled ribeye and jack cheese on French bread with au jus." },
          { name: "Grilled Chicken Club", price: "$11.99", description: "Jack cheese, lettuce and tomato on a kaiser." },
          { name: "Buffalo Chicken Sandwich", price: "$11.99", description: "Fried chicken, mild wing sauce and bleu cheese on a kaiser." },
          { name: "Bourbon Street Cheeseburger", price: "$11.99", description: "Smoked cheddar, lettuce and tomato on a kaiser." },
          { name: "Fat Tuesday Burger", price: "$13.99", description: "Half-pound burger, bacon, sauteed mushrooms and onions, smoked cheddar and etouffee sauce." },
          { name: "Fried Green BLT", price: "$11.99", description: "Fried green tomatoes, lettuce and bacon Po Boy with remoulade." },
          { name: "Mango Mahi Wrap", price: "$13.99", description: "Mahi, mango salsa, lettuce and lemon-basil aioli." },
          { name: "Lobster Roll", price: "$12.99", description: "New England-style lobster salad on a warm buttered split-top roll." },
          { name: "Turkey Pesto Wrap", price: "$11.99", description: "Turkey, bacon, jack cheese, lettuce, pesto and tomato vinaigrette." },
          { name: "The Swamp Dog", price: "$10.99", description: "Alligator sausage, caramelized onions, jalapeno relish and Dijon." },
        ],
      },
      {
        name: "Chicken & Pasta",
        items: [
          { name: "Chicken Tenders", price: "$16.99", description: "Southern battered and fried with fries and one side." },
          { name: "Bourbon Glazed Chicken", price: "$16.99", description: "Grilled chicken glazed with house bourbon sauce and two sides." },
          { name: "Pesto Grilled Chicken", price: "$18.99", description: "Ten-ounce breast with pesto and parmesan, served with two sides." },
          { name: "Smothered BBQ Chicken", price: "$17.99", description: "BBQ chicken with jack, cheddar and bacon bits, served with two sides." },
          { name: "Chicken Fettuccini Alfredo", price: "$17.99", description: "Grilled or blackened chicken over fettuccini Alfredo." },
          { name: "Buffalo Chicken Pasta", price: "$18.99", description: "Buffalo chicken over spicy fettuccini Alfredo." },
          { name: "Shrimp Scampi Pasta", price: "$18.99", description: "Sauteed shrimp in garlic white wine sauce over fettuccini." },
          { name: "Cajun Penne Pasta", price: "$19.99", description: "Shrimp in spicy chipotle-tomato cream sauce over penne.", featured: true },
          { name: "Lobster Mac & Cheese", price: "$19.99", description: "Lobster sauteed with white cheddar macaroni and cheese." },
        ],
      },
      {
        name: "Choice Cuts",
        note: "Hand-cut fresh every day and served with your choice of two sides.",
        items: [
          { name: "Grilled or Blackened Filet", price: "$34.99", description: "Eight-ounce center-cut tenderloin." },
          { name: "Surf & Turf", price: "$39.99", description: "Eight-ounce filet with four pan-seared scallops or six grilled shrimp.", featured: true },
          { name: "Carpet Bagger Filet", price: "$38.99", description: "Center-cut tenderloin with lump crab cream sauce." },
          { name: "Garden District Medallions", price: "$36.99", description: "Tenderloin medallions with Madeira wine cream sauce." },
          { name: "Grilled or Blackened Ribeye", price: "$31.99", description: "Thirteen-ounce choice ribeye." },
          { name: "Cowboy Cut Ribeye", price: "$44.99", description: "Twenty-two-ounce bone-in ribeye." },
          { name: "Ribeye Diablo", price: "$36.99", description: "Blackened ribeye topped with six honey-chipotle glazed shrimp.", featured: true },
          { name: "New York Strip", price: "$29.99", description: "Twelve-ounce strip. Add mushrooms and onions for $2." },
          { name: "Jack Daniels Sirloin", price: "$23.99", description: "Grilled and finished with house bourbon glaze." },
          { name: "Royal St. Rack of Lamb", price: "$17.99 / $29.99", description: "Half or whole New Zealand rack with balsamic-honey soy reduction." },
          { name: "Frenched Cut Pork Chop", price: "$19.99", description: "Twelve-ounce seasoned and grilled chop." },
        ],
      },
      {
        name: "Seafood",
        items: [
          { name: "Grilled or Blackened Salmon", price: "$22.99", description: "Eight-ounce filet with two sides." },
          { name: "Citrus Glazed Salmon", price: "$24.99", description: "Orange-ginger sauce and goat cheese with two sides." },
          { name: "California Sea Bass", price: "$20.99", description: "Lemon-basil cream sauce over rice with two sides." },
          { name: "Pan Seared Tuna", price: "$20.99", description: "Two yellowfin medallions with honey-soy reduction and two sides." },
          { name: "Mango Mahi", price: "$21.99", description: "Eight-ounce filet with homemade mango salsa and two sides." },
          { name: "Fish & Chips", price: "$18.99", description: "Southern beer-battered Atlantic cod with fries." },
          { name: "Carpet Bagger Catfish", price: "$20.99", description: "Pan-seared catfish with lump crab cream sauce and two sides." },
          { name: "Caribbean Spiny Lobster Tail", price: "$32.99", description: "Twelve-ounce tail with drawn butter, Cajun rice and one side." },
          { name: "Grilled Shrimp", price: "$19.99", description: "A dozen seasoned shrimp with two sides." },
          { name: "Louisiana Hot Garlic Shrimp", price: "$20.99", description: "Garlic and white wine shrimp over rice with two sides." },
          { name: "Shrimp & Grits", price: "$19.99", description: "Lemon-spiced shrimp, garlic cheese grits and fried okra.", featured: true },
          { name: "Shrimp & Scallops Creole", price: "$22.99", description: "Scallops, shrimp and sausage in Creole cream sauce over rice." },
          { name: "Pan Seared Scallops", price: "$24.99", description: "Jumbo sea scallops with special seasoning and two sides." },
          { name: "Crawdaddy's Crab Cakes", price: "$22.99", description: "Three lump and claw meat cakes with remoulade and two sides." },
          { name: "Fried Seafood Platter", price: "$20.99", description: "Shrimp, crawfish and catfish with fries." },
          { name: "Blackened Redfish", price: "$21.99", description: "Lemon brown-butter sauce over cheese grits." },
        ],
      },
      {
        name: "Sides",
        items: [
          { name: "Fried Brussels Sprouts" }, { name: "French Fries" }, { name: "Creamed Spinach" },
          { name: "Garlic Cheese Grits" }, { name: "Broccoli" }, { name: "Grilled Asparagus", price: "+$1.49" },
          { name: "Roasted Red Potatoes" }, { name: "Fried Okra" }, { name: "Cajun Rice" },
          { name: "Fried Green Beans" }, { name: "Baked or Sweet Potato", price: "+$1.00" },
          { name: "Sweet Potato Fries" }, { name: "Mac & Cheese" },
        ],
      },
      {
        name: "Kids",
        note: "For guests 12 and under.",
        items: [
          { name: "Kids Shrimp", price: "$5.99", description: "Served with French fries." },
          { name: "Kids Chicken Strips", price: "$5.99", description: "Served with French fries." },
          { name: "Kids Cheesy Pasta", price: "$5.99", description: "Penne pasta and cheese." },
        ],
      },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    eyebrow: "Monday-Friday, 11 AM-2 PM",
    intro: "Lunch-sized favorites for a quick downtown break. Not available on holidays.",
    sections: [
      {
        name: "Lunch Soups & Salads",
        items: [
          { name: "Fried Chicken Salad", price: "$12.99", description: "Fried chicken, garden salad, cheese and dressing." },
          { name: "Blackened or Grilled Chicken Salad", price: "$12.99", description: "Tender chicken over garden romaine with dressing." },
          { name: "Salmon Caesar", price: "$13.99", description: "Fresh salmon, homemade Caesar, red onions and fried capers." },
          { name: "Black & Bleu Caesar", price: "$14.99", description: "Blackened ribeye, Caesar, red onions and fried capers." },
          { name: "Mandarin Chicken Salad", price: "$14.99", description: "Chicken, mandarin oranges, candied pecans and bleu cheese." },
          { name: "Crawdaddy's Garden Salad", price: "$9.99", description: "Fresh vegetables, cheese and romaine." },
          { name: "Pulled Pork Gumbo", price: "$5.99 / $9.99", description: "Creole-style pulled pork, sausage, okra and rice." },
          { name: "Gulf Shrimp Bisque", price: "$5.99 / $9.99", description: "Creamy shrimp and seafood base." },
          { name: "Soup of the Day", price: "$5.99 / $9.99", description: "Ask your server for details." },
          { name: "Crawdaddy's Lunch Combo", price: "$13.99", description: "Pick two: side salad, cup of soup, jambalaya, etouffee, baked potato, or sweet potato." },
        ],
      },
      {
        name: "Lunch Entrees",
        note: "Served with roasted garlic mashed potatoes and fried green beans unless noted.",
        items: [
          { name: "Pan Seared Tuna", price: "$12.99", description: "Four-ounce yellowfin tuna cooked to your liking." },
          { name: "Grilled Salmon", price: "$11.99", description: "Five-ounce cut grilled to perfection." },
          { name: "Citrus Glazed Salmon", price: "$12.99", description: "Pan-seared with citrus glaze and goat cheese." },
          { name: "Blackened Catfish", price: "$10.99", description: "Six-ounce filet with jambalaya. No side." },
          { name: "Fried Catfish Niblets", price: "$10.99", description: "Crispy catfish with French fries." },
          { name: "Grilled Ribeye", price: "$12.99", description: "Five-ounce choice cut." },
          { name: "Shrimp & Grits", price: "$10.99", description: "Lemon-spiced shrimp over garlic cheese grits. No side." },
          { name: "Louisiana Hot Garlic Shrimp", price: "$11.99", description: "Sauteed with garlic and white wine." },
          { name: "Pesto Grilled Chicken", price: "$12.99", description: "Six-ounce breast with pesto and parmesan." },
          { name: "Bourbon Glazed Chicken", price: "$11.99", description: "Grilled with house bourbon sauce." },
          { name: "Smothered BBQ Chicken", price: "$12.99", description: "BBQ breast with blended cheese and bacon bits." },
          { name: "Fish & Chips", price: "$11.99", description: "Beer-battered cod with French fries." },
        ],
      },
    ],
  },
  {
    id: "brunch",
    label: "Sunday Brunch",
    eyebrow: "Sunday, 10:30 AM-2 PM",
    intro: "Slow Sunday plates, Cajun twists, and a few proper eye-openers.",
    sections: [
      {
        name: "Sunday Brunch",
        note: "Turn any omelet into a breakfast wrap for $1.00.",
        items: [
          { name: "Crawdaddy's Omelet", price: "$13.99", description: "Ham, cheese, tomato, mushroom, onion and green peppers. Broccoli may replace ham." },
          { name: "Ragin' Cajun Omelet", price: "$13.99", description: "Andouille sausage, red peppers and spicy Cajun seasoning." },
          { name: "Steak & Eggs", price: "$17.99", description: "Five-ounce ribeye and two eggs cooked your way." },
          { name: "French Toast Plate", price: "$9.99", description: "New Orleans-style French toast." },
          { name: "Eggs Benedict", price: "$13.99", description: "Poached eggs, Canadian bacon, English muffins and Hollandaise." },
          { name: "Eggs Dalton", price: "$16.99", description: "Poached eggs, Canadian bacon, fried green tomato and lump crab cream sauce." },
          { name: "Crab Cakes Benedict", price: "$16.99", description: "Poached eggs, crab cake, English muffins, Hollandaise and lump crab." },
          { name: "Bavarian Waffle", price: "$9.99", description: "Whipped cream and maple syrup with bacon or sausage." },
          { name: "Strawberry Waffle", price: "$11.99", description: "Fresh strawberries, whipped cream and maple syrup with bacon or sausage." },
          { name: "Candied Pecan Waffle", price: "$11.99", description: "Candied pecans, whipped cream and maple syrup with bacon or sausage." },
        ],
      },
      {
        name: "Sunday Eye Openers",
        items: [
          { name: "Zesty Mimosa", price: "$2.99" },
          { name: "Zing Zang Bloody Mary", price: "$4.99" },
          { name: "Dreamy Bellini", price: "$2.99" },
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    eyebrow: "From the full bar",
    intro: "New Orleans favorites, classic cocktails, wine, local taps, bottled beer and a deep whiskey bench.",
    sections: [
      {
        name: "Specialty Cocktails",
        items: [
          { name: "Blue's World Famous Pink Flamingo", description: "Vodka, passion fruit liqueur, pineapple, orange and cranberry juices, and Sprite." },
          { name: "Ravenous Red Sangria", description: "Merlot, cabernet, passion fruit liqueur, juices, fresh fruit and Sprite." },
          { name: "Monumental Mai Tai", description: "Light rum, pineapple and orange juices, grenadine and a dark rum float." },
          { name: "Marvelous Manhattan", description: "Your choice of bourbon, sweet vermouth and a cherry." },
          { name: "Made-to-Order Long Island Tea", description: "Vodka, gin, rum, tequila, triple sec, sweet and sour, and Coke." },
          { name: "Luxurious Lemonade & Limeade", description: "Flavored vodka, Sprite, soda and your choice of lemon or lime juice." },
          { name: "One-of-a-Kind White Sangria", description: "Chardonnay, passion fruit, strawberry rum, pineapple and cranberry juices, and Sprite." },
          { name: "Aperol Spritz", description: "Prosecco, Aperol and a touch of club soda." },
        ],
      },
      {
        name: "New Orleans Favorites",
        items: [
          { name: "Hand Grenade", description: "Vodka, gin, rum, tequila, melon liqueur, sweet and sour, and Sprite." },
          { name: "Hurricane", description: "Light and dark rum, pineapple, orange and cranberry juices, and grenadine." },
          { name: "Abita Brewery's Finest", description: "Strawberry, Amber, Purple Haze and Turbodog." },
        ],
      },
      {
        name: "White & Blush Wine",
        note: "Glass / bottle where two prices are shown.",
        items: [
          { name: "47 LB Rooster Pinot Grigio", price: "$6 / $20" },
          { name: "Ecco Domani Pinot Grigio", price: "$7 / $26" },
          { name: "Brancott Sauvignon Blanc", price: "$8 / $30" },
          { name: "Fat Bastard Chardonnay", price: "$7 / $26" },
          { name: "Kendall Jackson Chardonnay", price: "$8 / $30" },
          { name: "Francis Coppola Chardonnay", price: "$9 / $36" },
          { name: "Hogue Riesling", price: "$7 / $24" },
          { name: "Relax Riesling", price: "$8 / $28" },
          { name: "Beringer White Zinfandel", price: "$6 / $22" },
        ],
      },
      {
        name: "Red Wine",
        note: "Glass / bottle where two prices are shown.",
        items: [
          { name: "47 LB Rooster Pinot Noir", price: "$7 / $26" },
          { name: "Castle Rock Pinot Noir", price: "$8 / $28" },
          { name: "Coppola Director's Cut Pinot Noir", price: "$10 / $40" },
          { name: "MacMurray Pinot Noir", price: "$36" },
          { name: "Barefoot Merlot", price: "$6 / $22" },
          { name: "Genesis Merlot", price: "$8 / $30" },
          { name: "Blackstone Merlot", price: "$9 / $34" },
          { name: "Ravenswood Petite Sirah", price: "$7 / $26" },
          { name: "Fat Bastard Shiraz", price: "$7 / $26" },
          { name: "Alamos Malbec", price: "$7 / $26" },
          { name: "47 LB Rooster Cabernet Sauvignon", price: "$6 / $20" },
          { name: "William Hill Cabernet Sauvignon", price: "$7 / $26" },
          { name: "Shooting Star Cabernet Sauvignon", price: "$8 / $28" },
          { name: "Coppola Director's Cut Cabernet Sauvignon", price: "$10 / $40" },
          { name: "Benziger Cabernet Sauvignon", price: "$42" },
          { name: "Mettler Cabernet Sauvignon", price: "$42" },
          { name: "Smith & Hook Cabernet Sauvignon", price: "$56" },
          { name: "Cakebread Cellars Cabernet Sauvignon", price: "$125" },
          { name: "Gnarly Head Red Zinfandel", price: "$7 / $26" },
          { name: "Francis Coppola Zinfandel", price: "$9 / $34" },
          { name: "Rombauer Red Zinfandel", price: "$60" },
          { name: "Coppola Rosso", price: "$7 / $26" },
          { name: "Heavyweight Cab Blend", price: "$8 / $30" },
          { name: "Orin Swift Abstract Red Blend", price: "$46" },
        ],
      },
      {
        name: "House & Sparkling",
        note: "Glass / bottle where two prices are shown.",
        items: [
          { name: "Crane Lake Chardonnay", price: "$4.75 / $16" },
          { name: "Crane Lake White Zinfandel", price: "$4.75 / $16" },
          { name: "Crane Lake Merlot", price: "$4.75 / $16" },
          { name: "Crane Lake Cabernet Sauvignon", price: "$4.75 / $16" },
          { name: "St. Germain Sangria, Red or White", price: "$6 / $20" },
          { name: "Sofia Mini", price: "$7" },
          { name: "J. Roget Brut", price: "$4.75 / $20" },
          { name: "Martini & Rossi Asti Spumante", price: "$30" },
          { name: "Moet White Star", price: "$85" },
        ],
      },
      {
        name: "Beer on Tap",
        note: "Ask your server about current selections.",
        items: [
          { name: "Yazoo Dos Perros" }, { name: "Calfkiller Grassroots" }, { name: "Calfkiller Seasonal" },
          { name: "Predators Golden Ale" }, { name: "Blue Moon" }, { name: "Modelo Especial" },
          { name: "Michelob Ultra" }, { name: "Crawdaddy's Featured Beer" },
        ],
      },
      {
        name: "Bottled Beer",
        items: [
          { name: "Abita Amber" }, { name: "Abita Turbodog" }, { name: "Abita Purple Haze" }, { name: "Abita Strawberry" },
          { name: "Angry Orchard" }, { name: "Bud Light" }, { name: "Budweiser" }, { name: "Clausthaler" },
          { name: "Coors Light" }, { name: "Coors Original" }, { name: "Corona" }, { name: "Corona Premier" },
          { name: "Deer Crossing" }, { name: "Monday Night Dr. Robot" }, { name: "Dos Equis Amber" }, { name: "Dos Equis Lager" },
          { name: "Fat Tire" }, { name: "Guinness" }, { name: "Heineken" }, { name: "Honky Tonk IPA" },
          { name: "Killian's" }, { name: "Lagunitas IPA" }, { name: "Landshark" }, { name: "Michelob Ultra" },
          { name: "Miller Lite" }, { name: "Modelo Especial" }, { name: "Montucky" }, { name: "Negra Modelo" },
          { name: "Red Stripe" }, { name: "Rolling Rock" }, { name: "Sam Adams" }, { name: "Sierra Nevada Pale Ale" },
          { name: "Stella Artois" }, { name: "Yazoo Hop Perfect IPA" }, { name: "Yuengling" }, { name: "White Claw Black Cherry" },
        ],
      },
      {
        name: "Whiskey Selection",
        items: [
          { name: "1792 Small Batch" }, { name: "Angel's Envy" }, { name: "Blackbone Prime" }, { name: "Basil Hayden" },
          { name: "Bird Dog Blackberry" }, { name: "Blanton's" }, { name: "Buffalo Trace" }, { name: "Bulleit" },
          { name: "Canadian Club" }, { name: "Canadian Mist" }, { name: "Crown Royal" }, { name: "Crown Royal Apple" },
          { name: "Crown Royal Peach" }, { name: "Crown Royal XO" }, { name: "Eagle Rare" }, { name: "Fireball" },
          { name: "Four Roses Small Batch" }, { name: "Gentleman Jack" }, { name: "George Dickel" }, { name: "Jack Daniel's" },
          { name: "Jack Daniel's Fire" }, { name: "Jameson" }, { name: "Jefferson's" }, { name: "Jim Beam" },
          { name: "Knob Creek" }, { name: "Larceny" }, { name: "Maker's Mark" }, { name: "Old Chapter 8 Year" },
          { name: "Old Hickory" }, { name: "Sazerac Rye" }, { name: "Seagram's Seven" }, { name: "Seagram's Seven Dark Honey" },
          { name: "Skrewball Peanut Butter Whiskey" }, { name: "Southern Comfort" }, { name: "Tin Cup" }, { name: "W.L. Weller" },
          { name: "Wild Turkey 101" }, { name: "Wild Turkey Rare Breed" }, { name: "Willett Single Barrel" }, { name: "Woodford Reserve" },
        ],
      },
    ],
  },
  {
    id: "dessert",
    label: "Dessert",
    eyebrow: "For your sweet tooth",
    intro: "New Orleans classics and skillet-baked finishes worth saving room for.",
    sections: [
      {
        name: "Desserts",
        items: [
          { name: "Molten Lava Cake", price: "$8.99", description: "Chocolate cake filled with hot chocolate lava and vanilla bean ice cream." },
          { name: "Creme Brulee", price: "$6.99", description: "Creamy custard with caramelized sugar." },
          { name: "Bread Pudding", price: "$6.99", description: "The New Orleans classic with bourbon creme Anglaise.", featured: true },
          { name: "NY Style Cheesecake", price: "$7.99", description: "With raspberry or chocolate sauce." },
          { name: "Pecan Cobbler A La Mode", price: "$8.99", description: "Southern pecan cobbler with vanilla ice cream." },
          { name: "Salted Caramel Skillet Cookie", price: "$8.99", description: "Macadamia nuts and vanilla ice cream." },
          { name: "Dessert of the Day", description: "Ask your server for today's creation." },
        ],
      },
    ],
  },
];
