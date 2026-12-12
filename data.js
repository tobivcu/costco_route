// Costco Store Layout, Route Order, Ownership & Bilingual Dictionary
// Designed specifically for Tong & Xinxin's Costco floorplan

window.COSTCO_CONFIG = {
  people: {
    tong: {
      id: "tong",
      name: "Tong",
      color: "#2563EB",
      lightBg: "#EFF6FF",
      border: "#93C5FD",
      emoji: "🛒"
    },
    xinxin: {
      id: "xinxin",
      name: "Xinxin",
      color: "#E11D48",
      lightBg: "#FFF1F2",
      border: "#FDA4AF",
      emoji: "🛍️"
    }
  },

  // Corridor backbone coordinates in SVG viewBox (0 0 820 590)
  // Inverted-U counter-clockwise loop: Entrance (bottom-right) -> Up Right Aisle -> Left Top Aisle -> Down Left Aisle -> Check Out (bottom-left)
  corridor: {
    entrance: { x: 605, y: 505 },
    topRightCorner: { x: 605, y: 108 },
    topLeftCorner: { x: 245, y: 108 },
    checkout: { x: 245, y: 505 }
  },

  // 13 zones in strict counter-clockwise walking order (1 -> 13)
  zones: [
    {
      id: "clothes",
      order: 1,
      owner: "xinxin",
      nameZh: "衣服服饰",
      nameEn: "Clothes",
      shortName: "Clothes",
      icon: "👕",
      segment: "right", // right aisle going UP
      rect: { x: 448, y: 318, w: 124, h: 138 },
      stopPoint: { x: 605, y: 387 },
      anchorSide: "left"
    },
    {
      id: "fruit_veggie",
      order: 2,
      owner: "xinxin",
      nameZh: "水果蔬菜",
      nameEn: "Fruit & Veggie",
      shortName: "Fruit / Veggie",
      icon: "🥬",
      segment: "right",
      rect: { x: 636, y: 210, w: 152, h: 175 },
      stopPoint: { x: 605, y: 298 },
      anchorSide: "right"
    },
    {
      id: "meat_shrimp",
      order: 3,
      owner: "tong",
      nameZh: "肉类 & 虾",
      nameEn: "Meat & Shrimp",
      shortName: "Meat / Shrimp",
      icon: "🥩",
      segment: "right",
      rect: { x: 448, y: 148, w: 124, h: 148 },
      stopPoint: { x: 605, y: 222 },
      anchorSide: "left"
    },
    {
      id: "bread",
      order: 4,
      owner: "xinxin",
      nameZh: "面包烘焙",
      nameEn: "Bread",
      shortName: "Bread",
      icon: "🥐",
      segment: "right",
      rect: { x: 636, y: 124, w: 152, h: 68 },
      stopPoint: { x: 605, y: 158 },
      anchorSide: "right"
    },
    {
      id: "fish",
      order: 5,
      owner: "tong",
      nameZh: "鱼 & 海鲜",
      nameEn: "Fish",
      shortName: "Fish",
      icon: "🐟",
      segment: "top", // top aisle going LEFT
      rect: { x: 492, y: 24, w: 266, h: 58 },
      stopPoint: { x: 560, y: 108 },
      anchorSide: "top"
    },
    {
      id: "dairy",
      order: 6,
      owner: "tong",
      nameZh: "乳制品 (蛋/奶)",
      nameEn: "Dairy: Egg, Milk",
      shortName: "Dairy: Egg, Milk",
      icon: "🥛",
      segment: "top",
      rect: { x: 256, y: 24, w: 214, h: 58 },
      stopPoint: { x: 363, y: 108 },
      anchorSide: "top"
    },
    {
      id: "toilet_paper",
      order: 7,
      owner: "tong",
      nameZh: "纸巾",
      nameEn: "Toilet Paper",
      shortName: "Toilet Paper",
      icon: "🧻",
      segment: "left", // left aisle going DOWN
      rect: { x: 32, y: 24, w: 178, h: 72 },
      stopPoint: { x: 245, y: 118 },
      anchorSide: "left"
    },
    {
      id: "water_drink",
      order: 8,
      owner: "tong",
      nameZh: "水 & 饮料",
      nameEn: "Water & Drink",
      shortName: "Water / Drink",
      icon: "💧",
      segment: "left",
      rect: { x: 32, y: 112, w: 178, h: 72 },
      stopPoint: { x: 245, y: 152 },
      anchorSide: "left"
    },
    {
      id: "toys",
      order: 9,
      owner: "xinxin",
      nameZh: "玩具",
      nameEn: "Toys",
      shortName: "Toys",
      icon: "🧸",
      segment: "left",
      rect: { x: 278, y: 148, w: 142, h: 148 },
      stopPoint: { x: 245, y: 208 },
      anchorSide: "right"
    },
    {
      id: "rice_flour_oil",
      order: 10,
      owner: "tong",
      nameZh: "米 / 面 / 油",
      nameEn: "Rice, Flour, Oil",
      shortName: "Rice, Flour, Oil",
      icon: "🍚",
      segment: "left",
      rect: { x: 32, y: 200, w: 178, h: 82 },
      stopPoint: { x: 245, y: 252 },
      anchorSide: "left"
    },
    {
      id: "cleaning",
      order: 11,
      owner: "tong",
      nameZh: "清洁用品",
      nameEn: "Cleaning",
      shortName: "Cleaning",
      icon: "🧴",
      segment: "left",
      rect: { x: 32, y: 298, w: 178, h: 78 },
      stopPoint: { x: 245, y: 337 },
      anchorSide: "left"
    },
    {
      id: "snack",
      order: 12,
      owner: "xinxin",
      nameZh: "零食",
      nameEn: "Snack",
      shortName: "Snack",
      icon: "🍿",
      segment: "left",
      rect: { x: 278, y: 318, w: 142, h: 138 },
      stopPoint: { x: 245, y: 387 },
      anchorSide: "right"
    },
    {
      id: "pharmacy",
      order: 13,
      owner: "tong",
      nameZh: "药房 & 个护",
      nameEn: "Pharmacy & Personal Care",
      shortName: "Pharmacy / Care",
      icon: "💊",
      segment: "left",
      rect: { x: 32, y: 392, w: 178, h: 86 },
      stopPoint: { x: 245, y: 435 },
      anchorSide: "left"
    }
  ],

  // Rich bilingual keyword dictionary (longest match takes priority)
  keywords: {
    clothes: [
      "羽绒服", "冲锋衣", "防晒衣", "运动服", "瑜伽裤", "牛仔裤", "休闲裤", "打底裤",
      "内裤", "内衣", "秋衣", "秋裤", "睡衣", "家居服", "外套", "夹克", "大衣", "风衣",
      "毛衣", "针织衫", "卫衣", "衬衫", "体恤", "t恤", "短袖", "长袖", "背心", "裙子",
      "连衣裙", "短裤", "长裤", "裤子", "袜子", "船袜", "长袜", "鞋子", "运动鞋", "拖鞋",
      "凉鞋", "靴子", "帽子", "围巾", "手套", "腰带", "皮带", "泳衣", "衣服", "服饰", "童装",
      "clothes", "clothing", "shirt", "t-shirt", "tshirt", "pants", "jeans", "shorts",
      "leggings", "socks", "underwear", "boxers", "bra", "jacket", "coat", "hoodie",
      "sweater", "fleece", "pajama", "pajamas", "shoes", "sneakers", "slippers", "boots",
      "sandals", "hat", "cap", "gloves", "scarf", "dress", "skirt", "vest", "apparel"
    ],

    fruit_veggie: [
      "牛油果", "车厘子", "猕猴桃", "奇异果", "火龙果", "百香果", "哈密瓜", "香瓜", "甜瓜",
      "圣女果", "小番茄", "西红柿", "青椒", "红椒", "彩椒", "甜椒", "灯笼椒", "菜椒", "辣椒", "尖椒",
      "西兰花", "西蓝花", "花椰菜", "白花菜", "卷心菜", "包菜", "圆白菜", "大白菜", "小白菜", "娃娃菜",
      "上海青", "油麦菜", "生菜", "罗马生菜", "菠菜", "空心菜", "韭菜", "蒜苔", "蒜苗",
      "胡萝卜", "白萝卜", "红萝卜", "土豆", "马铃薯", "红薯", "地瓜", "紫薯", "山药", "芋头",
      "莲藕", "洋葱", "紫洋葱", "大蒜", "蒜", "生姜", "老姜", "姜", "大葱", "小葱", "香葱", "葱", "香菜",
      "芹菜", "西芹", "黄瓜", "小黄瓜", "水果黄瓜", "丝瓜", "苦瓜", "冬瓜", "南瓜", "西葫芦",
      "茄子", "四季豆", "豆角", "长豆角", "扁豆", "荷兰豆", "甜豆", "毛豆", "玉米", "甜玉米", "芦笋", "秋葵",
      "蘑菇", "香菇", "口蘑", "白蘑菇", "金针菇", "杏鲍菇", "平菇", "竹笋", "豆芽", "绿豆芽",
      "苹果", "香蕉", "蓝莓", "草莓", "黑莓", "树莓", "覆盆子", "葡萄", "提子", "青提", "红提",
      "西瓜", "橙子", "脐橙", "橘子", "柑橘", "蜜桔", "柚子", "西柚", "柠檬", "青柠",
      "桃子", "水蜜桃", "油桃", "黄桃", "李子", "杏子", "樱桃", "芒果", "菠萝", "凤梨",
      "梨", "雪梨", "香梨", "石榴", "柿子", "枣", "椰青", "沙拉", "蔬菜", "青菜", "水果", "鲜果", "菜",
      "fruit", "fruits", "veggie", "veggies", "vegetable", "vegetables", "produce",
      "apple", "apples", "banana", "bananas", "blueberry", "blueberries", "strawberry", "strawberries",
      "raspberry", "raspberries", "blackberry", "blackberries", "berry", "berries", "grape", "grapes",
      "avocado", "avocados", "orange", "oranges", "mandarin", "clementine", "tangerine", "lemon", "lime",
      "watermelon", "cantaloupe", "melon", "mango", "mangoes", "pineapple", "peach", "peaches",
      "pear", "pears", "cherry", "cherries", "kiwi", "plum", "pomegranate", "papaya",
      "tomato", "tomatoes", "cucumber", "cucumbers", "lettuce", "romaine", "spinach", "kale",
      "arugula", "salad", "broccoli", "cauliflower", "cabbage", "bok choy", "celery", "carrot", "carrots",
      "potato", "potatoes", "sweet potato", "yam", "onion", "onions", "garlic", "ginger", "scallion",
      "green onion", "cilantro", "parsley", "mushroom", "mushrooms", "asparagus", "zucchini",
      "squash", "eggplant", "pepper", "bell pepper", "jalapeno", "corn", "green beans", "snap peas"
    ],

    meat_shrimp: [
      "五花肉", "梅花肉", "里脊肉", "猪里脊", "猪蹄", "猪脚", "猪排", "排骨", "小排", "肋排",
      "肉馅", "猪肉馅", "牛肉馅", "鸡肉馅", "肉末", "肉丝", "肉片", "涮羊肉", "肥牛", "肥牛卷",
      "羊肉卷", "牛仔骨", "牛排", "眼肉", "西冷", "菲力", "牛腩", "牛腱", "牛尾", "牛筋", "牛百叶",
      "牛肉", "猪肉", "羊肉", "羊排", "羊腿", "鸡肉", "整鸡", "烤鸡", "烧鸡", "鸡翅", "鸡中翅",
      "鸡翅根", "鸡腿", "琵琶腿", "鸡胸", "鸡胸肉", "鸡柳", "鸡爪", "鸭肉", "烤鸭", "火鸡",
      "培根", "香肠", "烤肠", "腊肠", "广式香肠", "火腿", "火腿肠", "午餐肉", "肉丸", "丸子",
      "大虾", "白虾", "黑虎虾", "阿根廷红虾", "基围虾", "虾仁", "鲜虾", "冻虾", "龙虾", "龙虾尾",
      "螃蟹", "帝王蟹", "雪蟹", "蟹腿", "青口", "青口贝", "扇贝", "带子", "生蚝", "蛤蜊", "花甲",
      "鱿鱼", "墨鱼", "章鱼", "虾", "肉",
      "meat", "pork", "pork belly", "pork loin", "pork chop", "ribs", "spare ribs", "baby back",
      "beef", "steak", "ribeye", "sirloin", "brisket", "short rib", "chuck", "flank", "oxtail",
      "ground beef", "ground pork", "ground turkey", "ground chicken", "lamb", "lamb chop",
      "chicken", "rotisserie", "rotisserie chicken", "chicken breast", "chicken thigh", "drumstick",
      "wings", "chicken wings", "duck", "turkey", "bacon", "sausage", "hot dog", "ham", "salami",
      "prosciutto", "meatball", "meatballs", "shrimp", "prawns", "lobster", "crab", "king crab",
      "snow crab", "scallop", "scallops", "mussel", "mussels", "oyster", "clam", "squid", "calamari"
    ],

    bread: [
      "牛角包", "可颂", "全麦面包", "吐司", "白吐司", "切片面包", "法棍", "法式面包", "贝果",
      "马芬", "麦芬", "纸杯蛋糕", "芝士蛋糕", "提拉米苏", "水果塔", "蛋挞", "丹麦酥", "肉桂卷",
      "餐包", "小餐包", "汉堡胚", "热狗面包", "甜面包", "红豆面包", "菠萝包", "肉松面包",
      "奶酪包", "欧包", "酸面包", "墨西哥卷饼", "印度烤饼", "薄饼", "华夫饼", "松饼", "派",
      "苹果派", "南瓜派", "布朗尼", "蛋糕", "甜点", "烘焙", "面包", "馒头", "包子", "花卷",
      "bread", "toast", "croissant", "croissants", "bagel", "bagels", "muffin", "muffins",
      "cake", "cheesecake", "tiramisu", "cupcake", "danish", "cinnamon roll", "baguette",
      "sourdough", "brioche", "ciabatta", "rolls", "dinner rolls", "bun", "buns", "pastry",
      "bakery", "pie", "apple pie", "brownie", "tart", "tortilla", "tortillas", "naan", "pita",
      "english muffin", "waffle", "pancake", "madeleine"
    ],

    fish: [
      "三文鱼", "烟熏三文鱼", "三文鱼排", "鳕鱼", "银鳕鱼", "黑鳕鱼", "真鳕鱼", "龙利鱼", "巴沙鱼",
      "鲈鱼", "海鲈鱼", "金枪鱼", "吞拿鱼", "鲷鱼", "罗非鱼", "比目鱼", "大比目鱼", "秋刀鱼",
      "青花鱼", "鲭鱼", "带鱼", "黄鱼", "黄花鱼", "鲳鱼", "鳗鱼", "烤鳗鱼", "鱼片", "鱼柳",
      "鱼排", "鱼丸", "鱼籽", "刺身", "生鱼片", "寿司", "海鲜", "鱼",
      "fish", "salmon", "smoked salmon", "cod", "black cod", "tilapia", "sea bass", "seabass",
      "halibut", "mahi", "mahi mahi", "tuna", "trout", "snapper", "flounder", "sole", "catfish",
      "mackerel", "sardine", "eel", "unagi", "fillet", "fish fillet", "seafood", "sushi", "sashimi",
      "poke", "ceviche"
    ],

    dairy: [
      "有机牛奶", "全脂牛奶", "低脂牛奶", "脱脂牛奶", "巴氏奶", "鲜牛奶", "鲜奶", "牛奶", "纯牛奶",
      "舒化奶", "无乳糖奶", "低乳糖奶", "lactaid", "fairlife",
      "豆腐", "老豆腐", "嫩豆腐", "水豆腐", "有机豆腐", "tofu",
      "燕麦奶", "杏仁奶", "豆奶", "椰奶", "羊奶", "巧克力奶", "炼乳", "淡奶", "淡奶油", "鲜奶油",
      "打发奶油", "奶油", "重奶油", "黄油", "无盐黄油", "有盐黄油", "植物黄油", "酸奶油",
      "希腊酸奶", "老酸奶", "酸奶", "养乐多", "益生菌饮品", "奶酪", "芝士", "芝士片", "芝士碎",
      "马苏里拉", "车打芝士", "帕玛森", "奶油奶酪", "干酪", "起司", "鸡蛋", "有机鸡蛋", "土鸡蛋",
      "草鸡蛋", "白鸡蛋", "红鸡蛋", "咸鸭蛋", "皮蛋", "松花蛋", "鹌鹑蛋", "蛋液", "蛋", "乳制品", "奶",
      "dairy", "milk", "whole milk", "skim milk", "organic milk", "oat milk", "almond milk",
      "soy milk", "egg", "eggs", "organic eggs", "egg whites", "yogurt", "greek yogurt", "yakult",
      "kefir", "cheese", "cheddar", "mozzarella", "parmesan", "cream cheese", "cottage cheese",
      "string cheese", "feta", "brie", "butter", "kerrygold", "margarine", "cream", "heavy cream",
      "whipping cream", "sour cream", "half and half", "creamer", "condensed milk"
    ],

    toilet_paper: [
      "卫生纸", "卷纸", "厕纸", "手纸", "厨房纸", "厨房用纸", "抽纸", "面巾纸", "纸面巾",
      "餐巾纸", "湿厕纸", "婴儿湿巾", "湿纸巾", "湿巾", "棉柔巾", "洗脸巾", "纸巾", "纸",
      "toilet paper", "bath tissue", "tp", "paper towel", "paper towels", "kitchen towel",
      "tissue", "facial tissue", "kleenex", "napkin", "napkins", "wipes", "baby wipes",
      "flushable wipes", "wet wipes", "charmin", "bounty"
    ],

    water_drink: [
      "矿泉水", "纯净水", "山泉水", "桶装水", "瓶装水", "气泡水", "苏打水", "巴黎水", "圣培露",
      "椰子水", "柠檬水", "功能饮料", "运动饮料", "电解质水", "电解质", "碳酸饮料", "汽水",
      "可乐", "无糖可乐", "零度可乐", "百事", "雪碧", "芬达", "姜汁汽水", "根啤", "果汁",
      "橙汁", "苹果汁", "葡萄汁", "蔓越莓汁", "石榴汁", "芒果汁", "番茄汁", "胡萝卜汁",
      "冰红茶", "绿茶", "乌龙茶", "茉莉花茶", "红茶", "花茶", "抹茶", "奶茶", "茶叶", "茶包", "茶",
      "咖啡豆", "咖啡粉", "速溶咖啡", "挂耳咖啡", "胶囊咖啡", "冷萃咖啡", "拿铁", "美式", "咖啡",
      "可可粉", "热巧克力", "啤酒", "精酿", "红酒", "葡萄酒", "白葡萄酒", "起泡酒", "香槟",
      "清酒", "梅子酒", "威士忌", "伏特加", "白酒", "米酒", "酒", "饮料", "饮品", "水",
      "water", "spring water", "purified water", "sparkling water", "seltzer", "la croix",
      "perrier", "san pellegrino", "topo chico", "soda", "coke", "coca cola", "pepsi", "sprite",
      "ginger ale", "root beer", "dr pepper", "juice", "orange juice", "apple juice", "coconut water",
      "lemonade", "iced tea", "green tea", "oolong", "tea", "matcha", "boba", "coffee", "espresso",
      "coffee beans", "k-cup", "cold brew", "starbucks", "nespresso", "hot cocoa", "gatorade",
      "powerade", "bodyarmor", "red bull", "monster", "celsius", "liquid iv", "electrolyte",
      "beer", "wine", "champagne", "prosecco", "whiskey", "vodka", "sake", "liquor", "drink", "drinks", "beverage"
    ],

    toys: [
      "乐高", "积木", "拼图", "桌游", "卡牌", "益智玩具", "遥控车", "玩具车", "小汽车", "轨道车",
      "变形金刚", "芭比", "洋娃娃", "娃娃", "毛绒玩具", "公仔", "玩偶", "手办", "盲盒",
      "滑板车", "平衡车", "儿童自行车", "自行车", "篮球", "足球", "羽毛球", "网球", "乒乓球",
      "水枪", "泡泡机", "黏土", "橡皮泥", "画笔", "彩笔", "蜡笔", "水彩笔", "画板", "绘本",
      "童书", "故事书", "图书", "书", "贴纸", "文具", "铅笔", "笔记本", "游戏机", "游戏", "玩具",
      "toy", "toys", "lego", "blocks", "puzzle", "puzzles", "board game", "card game", "game",
      "doll", "barbie", "plush", "stuffed animal", "squishmallow", "action figure", "rc car",
      "hot wheels", "nerf", "play-doh", "playdoh", "slime", "craft", "art set", "coloring",
      "crayons", "markers", "book", "books", "kids book", "scooter", "bike", "bicycle", "ball",
      "basketball", "soccer", "playset", "trampoline", "stationery"
    ],

    rice_flour_oil: [
      "东北大米", "泰国香米", "茉莉香米", "日本米", "寿司米", "蓬莱米", "长粒米", "短粒米", "丝苗米",
      "糙米", "黑米", "紫米", "红米", "糯米", "小米", "藜麦", "薏米", "大米", "米",
      "高筋面粉", "中筋面粉", "低筋面粉", "全麦面粉", "玉米面", "糯米粉", "粘米粉", "淀粉", "生粉",
      "玉米淀粉", "土豆淀粉", "红薯粉", "面粉", "发面", "酵母", "泡打粉", "小苏打",
      "特级初榨橄榄油", "橄榄油", "牛油果油", "鳄梨油", "花生油", "菜籽油", "玉米油", "葵花籽油",
      "大豆油", "植物油", "食用油", "炒菜油", "香油", "芝麻油", "花椒油", "辣椒油", "红油", "喷雾油", "油",
      "生抽", "老抽", "酱油", "味极鲜", "蒸鱼豉油", "陈醋", "香醋", "米醋", "白醋", "苹果醋", "黑醋", "醋",
      "蚝油", "料酒", "黄酒", "味淋", "海鲜酱", "豆瓣酱", "甜面酱", "黄豆酱", "柱侯酱", "沙茶酱",
      "老干妈", "辣酱", "番茄酱", "沙拉酱", "蛋黄酱", "千岛酱", "芝麻酱", "花生酱", "果酱", "蓝莓酱",
      "草莓酱", "蜂蜜", "枫糖浆", "糖浆", "白糖", "白砂糖", "红糖", "黑糖", "冰糖", "代糖", "糖",
      "海盐", "精盐", "食用盐", "盐", "黑胡椒", "白胡椒", "胡椒粉", "孜然", "五香粉", "十三香",
      "花椒", "八角", "桂皮", "咖喱", "鸡精", "味精", "高汤", "鸡汤", "浓汤宝", "调料", "调味料", "香料",
      "意大利面", "意面", "通心粉", "挂面", "拉面", "方便面", "泡面", "辛拉面", "乌冬面", "荞麦面",
      "米粉", "米线", "河粉", "粉丝", "粉条", "宽粉", "面条", "燕麦", "燕麦片", "即食燕麦", "麦片",
      "红豆", "绿豆", "黑豆", "黄豆", "鹰嘴豆", "扁豆", "木耳", "银耳", "干香菇", "枸杞", "红枣",
      "干货", "罐头", "金枪鱼罐头", "玉米罐头", "番茄罐头", "豆子", "椰浆",
      "rice", "jasmine rice", "basmati", "brown rice", "sushi rice", "quinoa", "flour", "bread flour",
      "all purpose flour", "starch", "cornstarch", "yeast", "baking soda", "baking powder",
      "oil", "olive oil", "avocado oil", "canola oil", "vegetable oil", "coconut oil", "sesame oil",
      "cooking spray", "soy sauce", "vinegar", "balsamic", "oyster sauce", "cooking wine",
      "ketchup", "mayo", "mayonnaise", "mustard", "bbq sauce", "hot sauce", "sriracha", "salsa",
      "pesto", "marinara", "pasta sauce", "dressing", "peanut butter", "almond butter", "nutella",
      "jam", "jelly", "honey", "maple syrup", "syrup", "sugar", "brown sugar", "salt", "sea salt",
      "pepper", "black pepper", "spice", "spices", "seasoning", "garlic powder", "cinnamon",
      "broth", "stock", "bouillon", "pasta", "spaghetti", "macaroni", "noodle", "noodles", "ramen",
      "udon", "soba", "oats", "oatmeal", "cereal", "canned", "beans", "chickpeas", "lentils", "coconut milk"
    ],

    cleaning: [
      "洗衣液", "洗衣粉", "洗衣凝珠", "洗衣球", "柔顺剂", "留香珠", "衣物消毒液", "烘干纸", "防静电纸",
      "洗洁精", "洗碗液", "洗碗粉", "洗碗块", "洗碗凝珠", "洗碗机", "漂白水", "漂白剂", "去渍剂",
      "消毒液", "消毒喷雾", "消毒湿巾", "酒精湿巾", "洁厕灵", "马桶清洁剂", "玻璃水", "玻璃清洁剂",
      "地板清洁剂", "油烟净", "重油污", "厨房清洁", "浴室清洁", "除霉剂", "管道疏通剂", "空气清新剂",
      "除味剂", "除湿袋", "樟脑丸", "杀虫剂", "蟑螂药", "驱蚊",
      "垃圾袋", "厨余袋", "保鲜膜", "保鲜袋", "密实袋", "密封袋", "冷冻袋", "食物袋", "锡纸",
      "铝箔纸", "烘焙纸", "吸油纸", "一次性手套", "橡胶手套", "洗碗海绵", "百洁布", "钢丝球",
      "抹布", "超细纤维布", "拖把", "拖把头", "扫把", "簸箕", "刷子", "马桶刷", "粘毛器", "滚筒粘毛",
      "电池", "五号电池", "七号电池", "灯泡", "过滤芯", "滤芯", "清洁", "清洁剂", "清洁用品", "日用",
      "cleaning", "cleaner", "detergent", "laundry", "laundry detergent", "tide", "tide pods",
      "gain", "persil", "downy", "fabric softener", "dryer sheets", "bounce", "oxiclean", "bleach",
      "dish soap", "dawn", "dishwasher", "cascade", "finish", "clorox", "lysol", "disinfectant",
      "windex", "pine-sol", "febreze", "swiffer", "mop", "broom", "sponge", "scrub daddy",
      "microfiber", "trash bag", "trash bags", "garbage bag", "ziploc", "zip bag", "plastic wrap",
      "saran wrap", "foil", "aluminum foil", "parchment", "parchment paper", "wax paper",
      "gloves", "rubber gloves", "lint roller", "battery", "batteries", "brita", "filter", "light bulb"
    ],

    snack: [
      "薯片", "虾条", "玉米片", "锅巴", "米饼", "仙贝", "雪饼", "饼干", "曲奇", "苏打饼干",
      "夹心饼干", "奥利奥", "威化", "蛋卷", "华夫脆", "蝴蝶酥", "凤梨酥", "沙琪玛", "麻花",
      "混合坚果", "每日坚果", "坚果", "核桃", "山核桃", "碧根果", "杏仁", "巴旦木", "腰果",
      "开心果", "夏威夷果", "榛子", "松子", "花生", "瓜子", "南瓜子", "葵花籽", "板栗", "栗子",
      "巧克力", "黑巧克力", "白巧克力", "松露巧克力", "费列罗", "糖果", "软糖", "水果软糖",
      "小熊软糖", "奶糖", "硬糖", "薄荷糖", "口香糖", "棒棒糖", "棉花糖", "果冻", "布丁",
      "牛肉干", "猪肉脯", "猪肉干", "肉松", "手撕牛肉", "鸡肉干", "鱿鱼丝", "鱼片干", "小鱼干",
      "海苔", "烤海苔", "海苔脆", "海苔卷", "紫菜", "爆米花", "芒果干", "草莓干", "蓝莓干",
      "蔓越莓干", "葡萄干", "无花果干", "杏干", "西梅干", "椰子脆", "脆枣", "香蕉片", "果干",
      "话梅", "蜜饯", "山楂", "果丹皮", "辣条", "魔芋爽", "豆干", "凤爪", "卤蛋",
      "能量棒", "蛋白棒", "燕麦棒", "谷物棒", "格兰诺拉", "果泥", "苹果泥", "零食", "小吃", "点心",
      "snack", "snacks", "chips", "potato chips", "tortilla chips", "doritos", "lays", "kettle",
      "pringles", "cheetos", "goldfish", "cheez-it", "cracker", "crackers", "cookie", "cookies",
      "oreo", "biscuit", "wafer", "pretzel", "pretzels", "popcorn", "pirates booty", "skinny pop",
      "nuts", "mixed nuts", "almond", "almonds", "walnut", "walnuts", "cashew", "cashews",
      "pistachio", "pistachios", "pecan", "macadamia", "peanut", "peanuts", "seeds", "chestnut",
      "trail mix", "granola", "granola bar", "protein bar", "kind bar", "clif bar", "rxbar",
      "chocolate", "ferrero", "lindt", "ghirardelli", "m&m", "candy", "gummy", "gummies", "gum",
      "marshmallow", "jerky", "beef jerky", "pork jerky", "seaweed", "dried mango", "raisins",
      "dried fruit", "prunes", "dates", "fig", "applesauce", "pudding", "jello", "pocky"
    ],

    pharmacy: [
      "感冒药", "退烧药", "止痛药", "消炎药", "过敏药", "鼻炎药", "鼻喷", "止咳糖浆", "润喉糖",
      "胃药", "消化药", "止泻药", "晕车药", "眼药水", "滴眼液", "人工泪液", "创可贴", "绷带",
      "纱布", "碘伏", "酒精", "双氧水", "体温计", "血压计", "口罩", "暖宝宝", "药膏", "风油精",
      "复合维生素", "多种维生素", "维生素", "维他命", "维c", "维d", "维b", "鱼油", "深海鱼油",
      "磷虾油", "钙片", "液体钙", "镁片", "锌片", "铁片", "叶酸", "益生菌", "消化酶", "褪黑素",
      "辅酶", "q10", "叶黄素", "护眼", "护肝", "奶蓟草", "氨糖", "维骨力", "胶原蛋白", "玻尿酸",
      "葡萄籽", "蔓越莓胶囊", "蛋白粉", "乳清蛋白", "肌酸", "保健品", "营养品", "补剂", "药", "药房",
      "牙膏", "电动牙刷", "牙刷", "牙刷头", "牙线", "牙线棒", "水牙线", "漱口水",
      "洗发水", "洗发露", "护发素", "发膜", "生发", "沐浴露", "沐浴乳", "香皂", "洗手液",
      "洗面奶", "洁面", "卸妆水", "卸妆油", "化妆棉", "爽肤水", "精华", "面霜", "乳液", "眼霜",
      "面膜", "润肤露", "身体乳", "护手霜", "凡士林", "润唇膏", "唇膏", "防晒霜", "防晒喷雾", "芦荟胶",
      "剃须刀", "刀片", "剃须泡沫", "止汗露", "除臭剂", "香水", "卫生巾", "护垫", "卫生棉条",
      "避孕套", "隐形眼镜", "护理液", "棉签", "掏耳勺", "指甲剪", "梳子", "护肤", "洗漱", "个护", "个人护理",
      "pharmacy", "medicine", "meds", "tylenol", "advil", "ibuprofen", "motrin", "aleve", "aspirin",
      "allergy", "zyrtec", "claritin", "allegra", "flonase", "benadryl", "nyquil", "dayquil",
      "mucinex", "cough drops", "tums", "pepto", "band-aid", "bandaid", "bandage", "neosporin",
      "eyedrops", "eye drops", "systane", "contact lens", "saline", "mask", "thermometer",
      "vitamin", "vitamins", "multivitamin", "fish oil", "omega", "calcium", "magnesium", "zinc",
      "probiotic", "probiotics", "melatonin", "coq10", "lutein", "glucosamine", "move free",
      "collagen", "protein powder", "whey", "supplement", "supplements", "fiber", "metamucil",
      "toothpaste", "sensodyne", "crest", "colgate", "toothbrush", "oral-b", "sonicare", "floss",
      "mouthwash", "listerine", "shampoo", "conditioner", "body wash", "dove", "soap", "hand soap",
      "face wash", "cleanser", "lotion", "cetaphil", "cerave", "aveeno", "eucerin", "vaseline",
      "moisturizer", "cream", "sunscreen", "neutrogena", "lip balm", "chapstick", "deodorant",
      "razor", "gillette", "shaving cream", "pads", "tampons", "cotton swabs", "q-tips", "personal care"
    ]
  },

  // Sample Google Keep list for one-click preview
  sampleKeepList: `牛奶两瓶，猪肉两盒，水
蓝莓 2盒
牛油果
可颂面包
三文鱼
鸡蛋
卫生纸
大米 1袋
橄榄油
乐高
薯片、混合坚果
洗衣液
牙膏、鱼油
小孩袜子`
};
