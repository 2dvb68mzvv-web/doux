// Guide indicatif de tolérance symptomatique, pas une liste validée aliment par aliment.
// Les groupes ci-dessous appliquent des principes généraux (NHS, NIDDK, Assurance Maladie).
const groups = [
["Féculents","soft","Préparation simple, peu grasse et non épicée : souvent un choix pratique. Garde une portion adaptée à ton appétit.",`
Riz blanc|white rice;plain rice;riz nature
Riz basmati|basmati rice
Riz thaï|jasmine rice;riz jasmin
Riz rond|round rice
Riz vapeur|steamed rice
Pâtes nature|plain pasta;spaghetti nature;macaroni
Coquillettes|small pasta
Nouilles nature|plain noodles
Vermicelles|vermicelli
Semoule nature|plain couscous;semoule fine
Couscous nature|semoule couscous
Polenta|cornmeal
Pommes de terre vapeur|steamed potatoes;patate vapeur
Pommes de terre à l'eau|boiled potato
Purée de pommes de terre|mashed potatoes;mousline|Vérifie la quantité de beurre, crème et lait. Une purée peu grasse peut être plus facile à tolérer.
Patate douce cuite|sweet potato
Pain blanc|white bread;pain de mie blanc;baguette
Pain grillé|toast;toasted bread
Biscottes nature|rusks
Pain pita nature|pita bread
Pain libanais nature|flatbread
Tortilla de blé nature|flour tortilla;wrap nature
Galette de riz|rice cake
Galette de maïs nature|corn cake
Flocons d'avoine cuits|oatmeal;porridge
Porridge nature|plain porridge
Quinoa cuit|cooked quinoa
`],
["Féculents","test","Les fibres, les matières grasses et la portion peuvent influencer les ballonnements ou les brûlures. Selon ta tolérance.",`
Riz complet|brown rice;riz brun
Riz sauvage|wild rice
Pâtes complètes|whole wheat pasta
Pain complet|wholemeal bread
Pain aux céréales|multigrain bread
Pain de seigle|rye bread
Pain au levain|sourdough
Pain de maïs|cornbread
Muesli|granola
Céréales sucrées|cereal;lion;chocapic;frosties
Corn Flakes|cornflakes
Brioche nature|brioche tranchée;milk bread
Crêpe nature|crepe;pancake
Pancake nature|pancakes
Bagel nature|bagel
Pain naan|naan bread
Gnocchis nature|gnocchi
Tapioca|cassava
`],
["Féculents","trigger","Souvent plus gras, frit ou assaisonné ; ces préparations peuvent accentuer reflux et gêne digestive.",`
Frites|fries;chips;french fries
Potatoes|potato wedges
Pommes noisettes|pommes dauphines
Röstis|hash browns
Chips de pommes de terre|crisps;chips salées
Riz frit|fried rice;riz cantonais
Riz djerbien|riz tunisien
Riz pilaf épicé|spiced rice
Riz biryani|biryani
Pâtes à la sauce tomate|tomato pasta;pasta pomodoro
`],
["Viandes, poissons & œufs","soft","Protéines utiles pour couvrir les besoins. Choisis si possible une cuisson simple, sans friture ni sauce forte.",`
Poulet nature|plain chicken;chicken breast;poulet grillé;blanc de poulet
Escalope de poulet|chicken fillet
Dinde nature|turkey breast;turkey
Escalope de dinde|turkey fillet
Poulet rôti sans peau|roast chicken
Jambon de dinde nature|turkey slices
Poisson blanc|white fish
Cabillaud|cod
Colin|hake
Merlu|hake;whiting
Lieu noir|pollock
Sole|sole fish
Tilapia|tilapia fish
Dorade|sea bream
Bar de mer|sea bass
Thon au naturel|tuna in water;thon en boite nature
Crevettes nature|plain shrimp;prawns
Œuf dur|hard boiled egg;oeuf dur
Œuf à la coque|soft boiled egg;oeuf coque
Œuf poché|poached egg;oeuf poche
Omelette nature peu grasse|plain omelette
Œufs brouillés peu gras|scrambled eggs
Tofu nature|plain tofu
`],
["Viandes, poissons & œufs","test","La tolérance varie avec la quantité de gras, les accompagnements et les assaisonnements. Une cuisson légère est préférable en cas de brûlures.",`
Steak haché maigre|ground beef;steak hache 5%
Bœuf maigre|lean beef;beef
Veau nature|veal
Agneau maigre|lean lamb
Saumon nature|salmon
Truite|trout
Sardines|sardines
Maquereau|mackerel
Thon à l'huile|tuna in oil
Œuf au plat|fried egg;oeuf au plat
Jambon blanc|ham
Surimi|crab stick
Moules nature|mussels
Calamars non frits|squid
Canard|duck
Tempeh|tempeh
`],
["Viandes, poissons & œufs","trigger","La friture, le gras, les épices et les marinades acides sont des déclencheurs possibles de symptômes. Essaie une version nature si nécessaire.",`
Poulet frit|fried chicken;crispy chicken;kfc;krousty;crousty
Nuggets|chicken nuggets
Tenders|chicken tenders
Wings|chicken wings
Poisson pané|breaded fish;fish fingers;batonnets de poisson
Cordon bleu|cordon bleu
Escalope panée|schnitzel
Poulet tandoori|tandoori chicken
Poulet mariné épicé|spicy chicken;escalope marinée
Poulet curry|chicken curry
Merguez|spicy sausage
Saucisse|sausage
Chorizo|chorizo
Salami|salami
Saucisson|dry sausage
Bacon|bacon
Kebab viande|doner meat
Viande shawarma|shawarma meat
Fish and chips|poisson frites
`],
["Légumes & légumineuses","soft","Cuits simplement et sans sauce irritante, ces légumes peuvent être bien tolérés. Adapter les fibres et la portion selon les symptômes.",`
Carottes cuites|cooked carrots;boiled carrots
Courgettes cuites|cooked zucchini;courgette vapeur
Potiron|pumpkin;citrouille
Courge butternut|butternut squash
Haricots verts cuits|green beans
Aubergine cuite|cooked eggplant
Betterave cuite|cooked beetroot
Épinards cuits|cooked spinach
Fenouil cuit|cooked fennel
Navet cuit|turnip
Panais cuit|parsnip
Chayote cuite|chayote
Velouté de légumes doux|vegetable soup;veloute de carotte;potiron soup|Vérifie l'absence de tomate, piment et excès de crème selon ta tolérance.
Soupe de courgette|zucchini soup
`],
["Légumes & légumineuses","test","Les fibres, certains sucres fermentescibles ou les crudités peuvent provoquer gaz ou gêne chez certaines personnes. Rien n'impose de les exclure si tu les tolères.",`
Salade verte|green salad;lettuce
Concombre|cucumber
Carotte crue|raw carrot
Courgette crue|raw zucchini
Chou-fleur|cauliflower
Brocoli|broccoli
Chou vert|cabbage
Chou rouge|red cabbage
Choux de Bruxelles|brussels sprouts
Pois chiches|chickpeas;garbanzo
Lentilles|lentils
Haricots rouges|kidney beans
Haricots blancs|white beans
Petits pois|peas
Maïs|sweet corn
Champignons|mushrooms
Poireaux|leeks
Céleri|celery
Asperges|asparagus
Oignon cuit|cooked onion
Ail cuit|cooked garlic
Poivron cuit|bell pepper
Radis|radish
Endive|chicory
Avocat|avocado|Pas acide, mais riche en lipides : surveille la tolérance en cas de reflux.
Houmous|hummus|Pois chiches, ail, citron et quantité d'huile peuvent modifier la tolérance.
Falafels non frits|baked falafel
`],
["Légumes & légumineuses","trigger","Acidité, assaisonnement fort ou ingrédients parfois associés aux brûlures. Évalue ta réaction réelle plutôt que d'en faire une interdiction permanente.",`
Tomate crue|tomato
Tomates cerises|cherry tomatoes
Tomate cuite|cooked tomato
Sauce tomate|tomato sauce;passata
Concentré de tomate|tomato paste
Oignon cru|raw onion
Ail cru|raw garlic
Piment|chilli;chili
Cornichons au vinaigre|pickles;gherkin
Olives marinées|olives
Choucroute|sauerkraut
Kimchi|kimchi
Falafels frits|fried falafel
`],
["Fruits","soft","Fruit peu acide ou préparé en texture tendre : souvent une option pratique si tu le tolères. Ne remplace pas un repas complet par du fruit seul.",`
Banane mûre|ripe banana;banana
Compote de pommes sans sucre ajouté|apple sauce;applesauce;compote
Pomme cuite|baked apple
Poire cuite|poached pear
Melon|cantaloupe;melon
Pastèque|watermelon
Papaye mûre|papaya
`],
["Fruits","test","Même un fruit peu acide peut être mal toléré selon la maturité, la portion et les ballonnements. Teste selon ton expérience.",`
Pomme crue|raw apple;apple
Poire crue|pear
Pêche|peach
Nectarine|nectarine
Abricot|apricot
Prune|plum
Mangue|mango
Raisin|grapes
Myrtille|blueberry
Fraise|strawberry
Framboise|raspberry
Mûre|blackberry
Figue|fig
Datte|date fruit
Raisins secs|raisins
Abricots secs|dried apricot
Fruits secs|dried fruit
Noix de coco|coconut
Litchi|lychee
Kaki|persimmon
`],
["Fruits","trigger","Les fruits ou jus acides peuvent accentuer des brûlures chez certaines personnes ; si tu les tolères, il n'y a pas d'interdiction universelle.",`
Orange|orange
Clémentine|clementine;mandarine
Citron|lemon
Citron vert|lime
Pamplemousse|grapefruit
Ananas|pineapple
Kiwi|kiwifruit
Fruit de la passion|passion fruit
Grenade|pomegranate
Groseille|currants
Pomme verte très acide|granny smith
`],
["Produits laitiers","soft","Option généralement simple et nutritive si les produits laitiers te conviennent. La tolérance au lactose et aux matières grasses varie.",`
Yaourt nature peu gras|plain yogurt;yoghurt
Fromage blanc nature|fromage frais;quark
Skyr nature|skyr
Petit-suisse nature|petit suisse
Lait demi-écrémé|semi skimmed milk
Lait sans lactose|lactose free milk
Lait écrémé|skimmed milk
Boisson d'avoine nature|oat milk
Boisson de riz nature|rice milk
Boisson d'amande nature|almond milk
`],
["Produits laitiers","test","Le lactose, la richesse en gras et les ajouts (chocolat, fruits acides) peuvent changer la tolérance. Ce produit n'est pas forcément irritant pour toi.",`
Yaourt grec|greek yogurt;yaos
Yaourt brassé|stirred yogurt
Yaourt à la vanille|vanilla yogurt
Yaourt à la pistache|pistachio yogurt
Yaourt aux fruits|fruit yogurt
Actimel|probiotic drink
Kéfir|kefir
Danette vanille|creme dessert vanille
Flan vanille|custard
Riz au lait|rice pudding
Semoule au lait|semolina pudding
Lait entier|whole milk
Lait chocolaté|chocolate milk;candyup
Mozzarella|mozzarella
Ricotta|ricotta
Emmental|emmental;swiss cheese
Gouda|gouda
Edam|edam
Comté|comte
Cheddar|cheddar
Brie|brie
Camembert|camembert
Ortolan|fromage ortolan
Feta|feta
Chèvre frais|goat cheese
Tartare fromage|tartare ail fines herbes
Vache qui rit|laughing cow
Kiri|cream cheese
Parmesan|parmesan
Crème fraîche|cream
Beurre|butter
Margarine|primevere;margarine
`],
["Desserts & en-cas","test","Un en-cas peut être parfaitement compatible avec tes besoins. Le gras, le chocolat, la quantité ou les arômes sont à évaluer selon les symptômes.",`
Madeleine nature|madeleine
Petit beurre|petit-beurre;lu
Biscuit sec nature|plain biscuit;cracker
Boudoir|ladyfinger;savoiardi
Palet breton|shortbread
Sablé nature|butter biscuit
Gâteau au yaourt nature|yogurt cake
Génoise nature|sponge cake
Quatre-quarts|pound cake
Biscuit BN nature|bn;casse croute
Cracottes nature|cracotte;crispbread
Cracotte fraise|cracotte strawberry
Confiture de fraise|strawberry jam
Miel|honey
Sirop d'érable|maple syrup
Sucre|sugar
Compote sucrée|sweetened applesauce
Gelée de fruits|fruit jelly
Pâte de fruits|fruit candy
Guimauve|marshmallow
Bonbons non acides|candy
Amandes|almonds
Noix|walnuts
Noisettes|hazelnut
Pistaches|pistachios
Noix de cajou|cashew
Cacahuètes|peanuts
Beurre de cacahuète|peanut butter
Tahini|sesame paste
Graines de chia|chia seeds
Graines de lin|flaxseed
Glace vanille|vanilla ice cream
Sorbet non acide|sorbet
`],
["Desserts & en-cas","trigger","Le chocolat, les desserts riches et parfois les arômes acides peuvent favoriser les brûlures. Si tu les tolères, leur présence seule ne signifie pas une lésion de l'estomac.",`
Chocolat noir|dark chocolate
Chocolat au lait|milk chocolate;milka
Chocolat blanc|white chocolate
Nutella|pate a tartiner chocolat;hazelnut spread;nutella and go
Pâte à tartiner banane|banana spread
Danette chocolat|chocolate pudding
Mousse au chocolat|chocolate mousse
Brownie|brownies
Cookie chocolat|chocolate chip cookie
Moelleux au chocolat|chocolate cake
Pain au chocolat|chocolate croissant
Croissant|croissant;viennoiserie
Donut|doughnut
Beignet|fritter
Mille-feuille|millefeuille
Éclair au chocolat|eclair
Tarte au citron|lemon tart
Cheesecake|cheese cake
Bonbons acides|sour candy
Glace chocolat|chocolate ice cream
`],
["Boissons","soft","Privilégie une hydratation régulière et une boisson non gazeuse. Boire suffisamment reste important.",`
Eau plate|still water;water;eau minérale;cristalline
Eau tiède|warm water
Infusion de camomille|chamomile tea
Tisane de rooibos|rooibos
Bouillon doux|mild broth;clear soup
`],
["Boissons","test","La réaction varie selon la composition et la quantité. Vérifie la caféine, l'acidité, les arômes et le gaz.",`
Infusion de tilleul|linden tea
Infusion de verveine|verbena
Thé décaféiné|decaf tea
Café décaféiné|decaf coffee
Jus de pomme|apple juice
Jus de poire|pear juice
Smoothie banane|banana smoothie
Lait végétal aromatisé|plant milk
Eau aromatisée non gazeuse|flavoured still water
`],
["Boissons","trigger","Caféine, alcool, acidité, menthe ou gaz peuvent accroître les symptômes. L'alcool peut aussi irriter la muqueuse gastrique.",`
Café|coffee;espresso;americano
Cappuccino|cappuccino
Latte au café|coffee latte
Thé noir|black tea
Thé vert|green tea
Thé à la menthe|mint tea
Infusion de menthe poivrée|peppermint tea
Coca-Cola|cola;coke;coca
Pepsi|pepsi
Soda|soft drink;fizzy drink
Eau gazeuse|sparkling water;perrier
Jus d'orange|orange juice
Jus de citron|lemon juice
Jus d'ananas|pineapple juice
Jus de pamplemousse|grapefruit juice
Limonade|lemonade;sprite
Fanta|orange soda
Boisson énergisante|energy drink;red bull;monster
Chocolat chaud|hot chocolate
Alcool|alcohol;biere;vin;cocktail
`],
["Sauces & condiments","soft","Un assaisonnement léger peut aider à conserver des repas variés. Dose selon ta tolérance.",`
Basilic|basil
Persil|parsley
Aneth|dill
Ciboulette|chives
Herbes de Provence|herbs
Sauce au yaourt nature|plain yogurt sauce
`],
["Sauces & condiments","test","La teneur en gras, sel, épices ou produits acides dépend de la recette. Demande à part si possible, pour ajuster.",`
Huile d'olive|olive oil
Huile de colza|rapeseed oil
Sauce crème|cream sauce
Sauce béchamel|bechamel
Sauce forestière|mushroom sauce
Sauce au fromage|cheese sauce
Sauce soja|soy sauce
Sauce teriyaki|teriyaki sauce
Sauce blanche|white sauce
Sauce pesto|pesto
Mayonnaise|mayo
Sauce sweet chili|sweet chilli sauce
Curcuma|turmeric
Gingembre|ginger
Cumin|cumin
Cannelle|cinnamon
Paprika doux|mild paprika
Sel|salt
`],
["Sauces & condiments","trigger","Souvent acide, épicé ou gras : peut augmenter les brûlures. Cela dépend de la quantité et de la recette.",`
Ketchup|ketchup
Harissa|harissa
Sriracha|sriracha
Sauce piquante|hot sauce;chili sauce
Sauce samouraï|samourai
Sauce algérienne|algerienne sauce
Sauce barbecue|bbq sauce
Sauce burger|burger sauce
Sauce tasty|tasty sauce;sauce crousty
Sauce andalouse|andalouse
Sauce aigre-douce|sweet and sour sauce
Moutarde|mustard
Vinaigre|vinegar
Vinaigrette|salad dressing
Poivre fort|black pepper
Paprika fort|hot paprika
Curry épicé|spicy curry
Wasabi|wasabi
`],
["Plats préparés","soft","Repas simple et équilibré, à condition que la cuisson soit légère et la sauce adaptée. L'appellation ne garantit pas sa composition.",`
Riz et poulet nature|chicken and rice
Riz et thon nature|rice and tuna
Riz et poisson blanc|fish and rice
Purée et poisson nature|mashed potato and fish
Pâtes et poulet nature|chicken pasta plain
Poulet pommes de terre vapeur|chicken and potatoes
Soupe douce et pain|soup and bread
Sandwich poulet nature|plain chicken sandwich|Vérifie l'absence de sauce épicée et ajoute des garnitures selon ta tolérance.
Sandwich dinde nature|turkey sandwich
`],
["Plats préparés","test","La recette change beaucoup selon le restaurant ou le fabricant. Regarde les sauces, la quantité de gras et les épices avant de choisir.",`
Gratin de pommes de terre|potato gratin;gratin dauphinois
Gratin de pâtes|pasta bake
Pâtes au fromage|pastabox fromage;mac and cheese
Pâtes à la crème|cream pasta
Pâtes forestières|mushroom pasta
Raviolis ricotta épinards|spinach ravioli
Quiche|quiche
Omelette au fromage|cheese omelette
Risotto nature|risotto
Sandwich thon mayonnaise|tuna sandwich
Wrap poulet|chicken wrap
Salade de riz|rice salad
Salade de pâtes|pasta salad
Salade César|caesar salad
Sushi saumon sans wasabi|sushi
Maki avocat|avocado maki
Bowl poulet riz|poke bowl
Couscous poulet|chicken couscous
Soupe chorba|chorba
Soupe lentilles|lentil soup
Soupe harira|harira
Tajine poulet|chicken tagine
Mansaf|mansaf
Kabsa poulet|kabsa
Machboos|machboos
Mandi poulet|chicken mandi
Foul mudammas|ful medames
Labneh|labne
Taboulé|tabbouleh
Fattoush|fattoush
Samoussa au four|baked samosa
Dim sum vapeur|steamed dumplings
`],
["Plats préparés","trigger","Plat fréquemment gras, frit, tomaté ou épicé. Une adaptation (sauce à part, cuisson simple) est possible ; ne saute pas un repas par peur des aliments.",`
Pizza margherita|pizza margarita
Pizza pepperoni|pepperoni pizza
Pizza quatre fromages|four cheese pizza
Lasagnes bolognaise|lasagna
Spaghetti bolognaise|spaghetti bolognese
Pâtes carbonara|carbonara
Burger|hamburger;cheeseburger
Big Mac|mcdonalds;mcdo
Whopper|burger king;bk
Tacos français|french tacos;tacos escalope
Tacos mexicains|mexican taco
Kebab sandwich|doner kebab
Shawarma sandwich|chicken shawarma
Krousty riz poulet|tasty crousty;riz krousty;krousty
Hot dog|hotdog
Poulet sauce aigre-douce|sweet and sour chicken
Poulet tikka masala|tikka masala
Poulet butter chicken|butter chicken
Chili con carne|chili con carne
Nems frits|spring rolls
Samoussa frit|samosa
Ramen épicé|spicy ramen
Nouilles sautées|fried noodles
Pad thaï|pad thai
Tom yum|tom yum soup
Tom kha épicé|tom kha
Moussaka|moussaka
Shakshuka|chakchouka;shakshouka
Poutine|poutine
`]
];
const FOODS = groups.flatMap(([category,status,defaultReason,rows])=>rows.trim().split("\n").filter(Boolean).map(row=>{
  const [name,aliases="",reason=defaultReason]=row.split("|");
  return {id:name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),name,aliases:aliases.split(";").filter(Boolean),category,status,reason};
})).sort((a,b)=>a.name.localeCompare(b.name,"fr"));
if(typeof module!=="undefined") module.exports=FOODS;
