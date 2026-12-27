import { assetUrl } from '../utils/assetUrl';

export const BRAND = {
  name: 'SubhaVindu',
  fullName: 'SubhaVindu Caterers',
  tagline: 'The Taste of Happy Beginnings.',
  teluguName: 'శుభ విందు',
  teluguGreeting: 'అతిథి దేవో భవ',
  phone: '+91 93981 83297',
  phoneClean: '919398183297',
  email: 'hello@subhavindu.in',
  hours: 'Every day · 8:00 AM – 10:00 PM',
  branch1: 'Branch - 1 Uppal, Chilkanagar, Hyderabad 500039, Telangana',
  branch2: 'Branch - 2 Kukatpally, Vivekananda Nagar, Hyderabad',
  branch1Short: 'Branch - 1 Uppal Hyderabad, Telangana',
  branch2Short: 'Branch - 2 Kukatpally Hyderabad',
  logo: assetUrl('/images/logo.jpeg'),
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${BRAND.phoneClean}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  image: string;
  caption: string;
}

export const VIDEOS = {
  heroBg: assetUrl('/videos/hero-feast-bg.mp4'),
  weddingBg: assetUrl('/videos/wedding-bg.mp4'),
  culinaryBg: assetUrl('/videos/culinary-craft-bg.mp4'),
};

export const HERO_SLIDES: HeroSlide[] = [
  { image: assetUrl('/images/hero-biryani.jpg'), caption: 'Hyderabadi dum biryani' },
  { image: assetUrl('/images/hero-thali.jpg'), caption: 'Pooja & festive feasts' },
  { image: assetUrl('/images/banana-leaf-feast.jpg'), caption: 'Traditional banana-leaf meal' },
  { image: assetUrl('/images/buffet-setup.jpg'), caption: 'Royal wedding buffet' },
  { image: assetUrl('/images/sweets-platter.jpg'), caption: 'Authentic Telugu sweets' },
];

export interface MenuCategory {
  title: string;
  rule: string;
  items: string[];
}

export interface CateringPackage {
  id: string;
  name: string;
  shortName: string;
  type: 'veg' | 'nonveg';
  price: number | null; // null => Price on request
  priceLabel: string;
  dishesCount: number;
  image: string;
  previewCategory: string;
  previewItems: string[];
  moreCount: number;
  categories: MenuCategory[];
}

export const VEG_PACKAGES: CateringPackage[] = [
  {
    id: 'veg-silver',
    name: 'Veg Silver Menu',
    shortName: 'Silver',
    type: 'veg',
    price: 240,
    priceLabel: '₹240',
    dishesCount: 36,
    image: assetUrl('/images/dish-paneer.jpg'),
    previewCategory: 'SWEET',
    previewItems: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha'],
    moreCount: 32,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Poornam', 'Rava Kesari', 'Payasam', 'Jilebi', 'Badusha'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Bajji', 'Minapa Garelu', 'Cut Mirchi', 'Masala Vada'],
      },
      {
        title: 'South Indian Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Aloo Kurma', 'Mixed Veg Kurma', 'Capsicum Masala', 'Mirchi Ka Salan', 'Aloo Mutter'],
      },
      {
        title: 'Special Rice / Biryani',
        rule: 'Choose any one',
        items: ['Veg Biryani', 'Bagara Rice', 'Pulihora', 'Jeera Rice'],
      },
      {
        title: 'Fry',
        rule: 'Choose any one',
        items: ['Bhindi Fry', 'Dondakaya Fry', 'Aloo Fry', 'Cabbage 65', 'Gobi 65'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Plain Rice', 'Dal', 'Sambar', 'Papad', 'Curd', 'Raitha', 'Chutney', 'Pickle', 'Mouth Freshener'],
      },
    ],
  },
  {
    id: 'veg-gold',
    name: 'Veg Gold Menu',
    shortName: 'Gold',
    type: 'veg',
    price: 270,
    priceLabel: '₹270',
    dishesCount: 42,
    image: assetUrl('/images/hero-biryani.jpg'),
    previewCategory: 'SWEET',
    previewItems: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha'],
    moreCount: 38,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Poornam', 'Rava Kesari', 'Semya Payasam', 'Rasmalai'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Bajji', 'Minapa Garelu', 'Cut Mirchi', 'Masala Vada'],
      },
      {
        title: 'Indian Bread',
        rule: 'Choose any one',
        items: ['Rumali Roti', 'Pulka', 'Poori'],
      },
      {
        title: 'North Indian Curry',
        rule: 'Choose any one',
        items: ['Paneer Masala', 'Chole Masala', 'Mixed Veg Kurma', 'Kadai Paneer'],
      },
      {
        title: 'South Indian Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Aloo Kurma', 'Mixed Veg Kurma', 'Capsicum Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Special Rice / Biryani',
        rule: 'Choose any one',
        items: ['Veg Biryani', 'Bagara Rice', 'Pulihora', 'Jeera Rice'],
      },
      {
        title: 'Fry',
        rule: 'Choose any one',
        items: ['Bhindi Fry', 'Dondakaya Fry', 'Aloo 65', 'Gobi 65'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Plain Rice', 'Dal', 'Sambar', 'Rasam', 'Papad', 'Curd', 'Raitha', 'Chutney', 'Mouth Freshener'],
      },
    ],
  },
  {
    id: 'veg-platinum',
    name: 'Veg Platinum Menu',
    shortName: 'Platinum',
    type: 'veg',
    price: 320,
    priceLabel: '₹320',
    dishesCount: 45,
    image: assetUrl('/images/dish-paneer.jpg'),
    previewCategory: 'SWEET',
    previewItems: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha'],
    moreCount: 41,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Poornam', 'Rava Kesari', 'Khubani Ka Meetha', 'Rasmalai'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Bajji', 'Minapa Garelu', 'Cut Mirchi', 'Masala Vada', 'Spring Roll'],
      },
      {
        title: 'Indian Bread',
        rule: 'Choose any one',
        items: ['Rumali Roti', 'Pulka', 'Poori', 'Butter Naan'],
      },
      {
        title: 'North Indian Curry',
        rule: 'Choose any one',
        items: ['Paneer Masala', 'Chole Masala', 'Mixed Veg Kurma', 'Kaju Paneer'],
      },
      {
        title: 'South Indian Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Aloo Kurma', 'Mixed Veg Kurma', 'Capsicum Masala', 'Drumstick Tomato'],
      },
      {
        title: 'Special Rice / Biryani',
        rule: 'Choose any one',
        items: ['Veg Biryani', 'Bagara Rice', 'Pulihora', 'Jeera Rice', 'Kaju Pulao'],
      },
      {
        title: 'Fry',
        rule: 'Choose any one',
        items: ['Dondakaya Kaju Fry', 'Bhindi Fry', 'Gobi 65', 'Baby Corn Fry'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Plain Rice', 'Pappu (Dal)', 'Sambar', 'Rasam', 'Papad', 'Curd', 'Raitha', '2 Chutneys', 'Ice Cream', 'Sweet Paan'],
      },
    ],
  },
  {
    id: 'veg-diamond',
    name: 'Veg Diamond Menu',
    shortName: 'Diamond',
    type: 'veg',
    price: 420,
    priceLabel: '₹420',
    dishesCount: 60,
    image: assetUrl('/images/hero-thali.jpg'),
    previewCategory: 'WELCOME DRINK',
    previewItems: ['Hot Badam Milk', 'Cold Badam Milk', 'Watermelon', 'Muskmelon'],
    moreCount: 56,
    categories: [
      {
        title: 'Welcome Drink',
        rule: 'Choose any one',
        items: ['Hot Badam Milk', 'Cold Badam Milk', 'Watermelon', 'Muskmelon', 'Fruit Punch', 'Rose Milk', 'Sweet Lassi'],
      },
      {
        title: 'Veg Starter',
        rule: 'Choose any one',
        items: ['Veg Manchurian', 'Spring Roll', 'Hara Bhara Kabab', 'Veg Nuggets', 'Cheese Balls', 'Paneer Tikka', 'Crispy Corn'],
      },
      {
        title: 'Sweet',
        rule: 'Choose any two',
        items: ['Bobbatlu', 'Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Poornam', 'Rava Kesari', 'Rasmalai', 'Gajar Halwa'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Bajji', 'Minapa Garelu', 'Cut Mirchi', 'Masala Vada'],
      },
      {
        title: 'Indian Bread',
        rule: 'Choose any one',
        items: ['Rumali Roti', 'Pulka', 'Poori', 'Butter Naan'],
      },
      {
        title: 'North Indian Curry',
        rule: 'Choose any one',
        items: ['Paneer Masala', 'Kadai Paneer', 'Chole Masala', 'Mixed Veg Kurma', 'Malai Kofta'],
      },
      {
        title: 'South Indian Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Aloo Kurma', 'Capsicum Masala', 'Gongura Chana'],
      },
      {
        title: 'Special Rice / Biryani',
        rule: 'Choose any two',
        items: ['Hyderabadi Veg Dum Biryani', 'Bagara Rice', 'Pulihora', 'Jeera Rice', 'Kaju Ghee Rice'],
      },
      {
        title: 'Fry',
        rule: 'Choose any one',
        items: ['Dondakaya Kaju Fry', 'Bhindi Peanut Fry', 'Gobi 65', 'Aloo 65'],
      },
      {
        title: 'Common Items & Desserts',
        rule: 'All included',
        items: ['Plain Rice', 'Dal', 'Sambar', 'Rasam', 'Curd', 'Raitha', 'Papad', '2 Chutneys', 'Pickle', 'Vanilla/Butterscotch Ice Cream', 'Sweet Paan'],
      },
    ],
  },
];

export const NONVEG_PACKAGES: CateringPackage[] = [
  {
    id: 'nonveg-gold',
    name: 'Non-Veg Gold Menu',
    shortName: 'Gold',
    type: 'nonveg',
    price: null,
    priceLabel: 'Price on request',
    dishesCount: 30,
    image: assetUrl('/images/dish-mirchi-bajji.jpg'),
    previewCategory: 'SWEET',
    previewItems: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi'],
    moreCount: 26,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi', 'Badusha', 'Bobbatlu'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Mirchi Bajji', 'Veg Manchurian', 'Cut Mirchi', 'Bajji'],
      },
      {
        title: 'Indian Bread',
        rule: 'Included',
        items: ['Rumali Roti'],
      },
      {
        title: 'Spl Masala Curry',
        rule: 'Choose any one',
        items: ['Paneer Butter Masala', 'Kadai Paneer'],
      },
      {
        title: 'Non-Veg Flavour Rice',
        rule: 'Choose any one',
        items: ['Chicken Biryani', 'Mutton Biryani', 'Chicken Pulao'],
      },
      {
        title: 'Common Masala Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Non-Veg Curry',
        rule: 'Choose any one',
        items: ['Hyderabadi Chicken Curry', 'Telangana Mutton Curry', 'Butter Chicken'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Bagara Rice', 'Dal', 'Sambar', 'Chutney', 'Curd Raitha', 'Plain Rice', 'Mouth Freshener'],
      },
    ],
  },
  {
    id: 'nonveg-silver',
    name: 'Non-Veg Silver Menu',
    shortName: 'Silver',
    type: 'nonveg',
    price: 320,
    priceLabel: '₹320',
    dishesCount: 24,
    image: assetUrl('/images/hero-biryani.jpg'),
    previewCategory: 'NON-VEG RICE',
    previewItems: ['Chicken Biryani', 'Chicken Pulao', 'Chicken Curry', 'Rumali Roti'],
    moreCount: 20,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi', 'Badusha'],
      },
      {
        title: 'Indian Bread',
        rule: 'Included',
        items: ['Rumali Roti'],
      },
      {
        title: 'Spl Masala Curry',
        rule: 'Choose any one',
        items: ['Paneer Butter Masala', 'Kadai Paneer'],
      },
      {
        title: 'Non-Veg Flavour Rice',
        rule: 'Choose any one',
        items: ['Chicken Biryani', 'Chicken Pulao', 'Chicken Curry'],
      },
      {
        title: 'Common Masala Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Bagara Rice', 'Dal', 'Sambar', 'Chutney', 'Curd Raitha', 'Plain Rice', 'Mouth Freshener'],
      },
    ],
  },
  {
    id: 'nonveg-platinum',
    name: 'Non-Veg Platinum Menu',
    shortName: 'Platinum',
    type: 'nonveg',
    price: 500,
    priceLabel: '₹500',
    dishesCount: 35,
    image: assetUrl('/images/sweets-platter.jpg'),
    previewCategory: 'SWEET',
    previewItems: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Badusha'],
    moreCount: 31,
    categories: [
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi', 'Badusha', 'Khubani Ka Meetha'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Spring Roll', 'Veg Manchurian', 'Gobi 65', 'Cut Mirchi', 'Corn Samosa'],
      },
      {
        title: 'Indian Bread',
        rule: 'Included',
        items: ['Rumali Roti'],
      },
      {
        title: 'Spl Masala Curry',
        rule: 'Choose any one',
        items: ['Paneer Butter Masala', 'Kadai Paneer'],
      },
      {
        title: 'Non-Veg Flavour Rice',
        rule: 'Choose any one',
        items: ['Chicken Biryani', 'Mutton Biryani', 'Chicken Pulao'],
      },
      {
        title: 'Common Masala Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Non-Veg Curry & Fry',
        rule: 'Choose any one',
        items: ['Dum Ka Chicken', 'Mutton Rogan Josh', 'Telangana Chicken Fry', 'Gongura Mutton'],
      },
      {
        title: 'Common Items',
        rule: 'All included',
        items: ['Bagara Rice', 'Plain Rice', 'Dal', 'Sambar', 'Curd Raitha', 'Green Salad', 'Ice Cream', 'Sweet Paan'],
      },
    ],
  },
  {
    id: 'nonveg-diamond',
    name: 'Non-Veg Diamond Menu',
    shortName: 'Diamond',
    type: 'nonveg',
    price: 580,
    priceLabel: '₹580',
    dishesCount: 43,
    image: assetUrl('/images/dish-starters.jpg'),
    previewCategory: 'WELCOME DRINK',
    previewItems: ['Fruit Punch', 'Seasonal Fruit Juice', 'Rose Milk', 'Chicken 65'],
    moreCount: 39,
    categories: [
      {
        title: 'Welcome Drink',
        rule: 'Choose any one',
        items: ['Fruit Punch', 'Seasonal Fruit Juice', 'Rose Milk'],
      },
      {
        title: 'Sweet',
        rule: 'Choose any one',
        items: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi', 'Badusha', 'Rasmalai'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Spring Roll', 'Veg Manchurian', 'Gobi 65', 'Cut Mirchi', 'Corn Samosa'],
      },
      {
        title: 'Non-Veg Snacks',
        rule: 'Choose any one',
        items: ['Chicken 65', 'Chilli Chicken', 'Pepper Chicken', 'Chicken Manchurian', 'Apollo Fish'],
      },
      {
        title: 'Indian Bread',
        rule: 'Included',
        items: ['Rumali Roti', 'Butter Naan'],
      },
      {
        title: 'Spl Masala Curry',
        rule: 'Choose any one',
        items: ['Paneer Butter Masala', 'Kadai Paneer'],
      },
      {
        title: 'Non-Veg Flavour Rice',
        rule: 'Choose any one',
        items: ['Hyderabadi Chicken Dum Biryani', 'Mutton Dum Biryani', 'Chicken Fry Piece Biryani'],
      },
      {
        title: 'Non-Veg Curries',
        rule: 'Choose any two',
        items: ['Mutton Curry', 'Butter Chicken', 'Gongura Chicken', 'Prawns Masala'],
      },
      {
        title: 'Common Masala Curry',
        rule: 'Choose any one',
        items: ['Gutti Vankaya Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Common Items & Desserts',
        rule: 'All included',
        items: ['Bagara Rice', 'Plain Rice', 'Dal', 'Sambar', 'Curd Raitha', 'Salad', 'Ice Cream', 'Sweet Paan'],
      },
    ],
  },
  {
    id: 'nonveg-premium',
    name: 'Non-Veg Premium Menu',
    shortName: 'Premium',
    type: 'nonveg',
    price: 650,
    priceLabel: '₹650',
    dishesCount: 52,
    image: assetUrl('/images/hero-thali.jpg'),
    previewCategory: 'WELCOME DRINK',
    previewItems: ['Fruit Punch', 'Badam Milk', 'Seasonal Fruit Juice', 'Mojito'],
    moreCount: 48,
    categories: [
      {
        title: 'Welcome Drink',
        rule: 'Choose any one',
        items: ['Fruit Punch', 'Badam Milk', 'Seasonal Fruit Juice', 'Mojito'],
      },
      {
        title: 'Non-Veg Starter',
        rule: 'Choose any two',
        items: ['Chicken 65', 'Chilli Chicken', 'Pepper Chicken', 'Chicken Pakoda', 'Apollo Fish', 'Loose Prawns', 'Mutton Seekh Kebab'],
      },
      {
        title: 'Veg Starter',
        rule: 'Choose any one',
        items: ['Spring Roll', 'Veg Manchurian', 'Veg Nuggets', 'Veg Cheese Balls', 'Paneer Tikka'],
      },
      {
        title: 'Sweet',
        rule: 'Choose any two',
        items: ['Gulab Jamun', 'Kala Jamun', 'Double Ka Meetha', 'Jilebi', 'Badusha', 'Khubani Ka Meetha', 'Rasmalai'],
      },
      {
        title: 'Hot',
        rule: 'Choose any one',
        items: ['Spring Roll', 'Veg Manchurian', 'Gobi 65', 'Cut Mirchi', 'Corn Samosa'],
      },
      {
        title: 'Non-Veg Snacks',
        rule: 'Choose any one',
        items: ['Chicken 65', 'Chilli Chicken', 'Pepper Chicken', 'Chicken Manchurian'],
      },
      {
        title: 'Indian Bread',
        rule: 'Choose any two',
        items: ['Rumali Roti', 'Butter Naan', 'Garlic Naan', 'Pulka'],
      },
      {
        title: 'Veg Curries',
        rule: 'Choose any two',
        items: ['Paneer Butter Masala', 'Kadai Paneer', 'Gutti Vankaya Masala', 'Mirchi Ka Salan'],
      },
      {
        title: 'Non-Veg Biryanis & Pulao',
        rule: 'Choose any two',
        items: ['Hyderabadi Mutton Dum Biryani', 'Hyderabadi Chicken Dum Biryani', 'Bagara Rice'],
      },
      {
        title: 'Non-Veg Royal Curries',
        rule: 'Choose any two',
        items: ['Telangana Mutton Curry', 'Dum Ka Murgh', 'Natukodi Pulusu', 'Royyala Iguru'],
      },
      {
        title: 'Live Counters & Desserts',
        rule: 'Included',
        items: ['Live Jalebi / Chaat', 'Choice of 2 Ice Creams', 'Fresh Fruit Salad', 'Sweet Paan', 'Plain Rice, Dal, Sambar, Raitha'],
      },
    ],
  },
];

export const BREAKFAST_PACKAGES = [
  {
    id: 'breakfast-basic',
    name: 'Basic Package',
    description: 'Simple breakfast menu with 8 delicious items for every morning',
    price: 180,
    featured: false,
    items: ['Idli', 'Wada', 'Bonda', 'Pongal', 'Sambar', 'Podi', 'Allam Chutney', 'Chutney'],
  },
  {
    id: 'breakfast-premium',
    name: 'Premium Package',
    description: 'Delicious premium menu with 10+ items for grand occasions.',
    price: 250,
    featured: true,
    items: [
      'Idli',
      'Wada',
      'Bonda',
      'Pongal',
      'Sambar',
      'Podi',
      'Allam Chutney',
      'Chutney',
      'Pineapple kesar',
      'Juice',
    ],
  },
];

export const SERVICE_OCCASIONS = [
  {
    title: 'Party',
    occasion: 'Wedding',
    subtitle: 'Wedding Catering',
    description: 'Our Hyderabad wedding caterers deliver grand catering spreads with authentic flavors and warm hospitality.',
    image: assetUrl('/images/event-wedding-hall.jpg'),
  },
  {
    title: 'Event',
    occasion: 'Corporate',
    subtitle: 'Corporate Catering',
    description: 'Our Hyderabad corporate caterers provide professional catering with punctual buffet setups and fresh menus.',
    image: assetUrl('/images/buffet-setup.jpg'),
  },
  {
    title: 'Party',
    occasion: 'Birthday',
    subtitle: 'Birthday Catering',
    description: 'Our Hyderabad birthday party caterers craft delicious menus with welcome drinks, live counters and desserts.',
    image: assetUrl('/images/event-corporate.jpg'),
  },
  {
    title: 'Event',
    occasion: 'House function',
    subtitle: 'Housewarming & Pooja',
    description: 'Our Hyderabad housewarming caterers serve homely banana-leaf feasts with traditional Satvik purity.',
    image: assetUrl('/images/banana-leaf-feast.jpg'),
  },
  {
    title: 'Event',
    occasion: 'Pooja',
    subtitle: 'Festive & Satvik Feasts',
    description: 'Traditional pure vegetarian pooja spreads cooked fresh on the day with pure ghee and temple-style taste.',
    image: assetUrl('/images/hero-thali.jpg'),
  },
];

export const SIGNATURE_DISHES = [
  {
    tag: 'NON-VEG',
    title: 'Dum biryani',
    image: assetUrl('/images/hero-biryani.jpg'),
    ctaLabel: 'Non-veg menu',
    ctaTo: '/non-veg-menu',
  },
  {
    tag: 'VEG',
    title: 'Banana-leaf meal',
    image: assetUrl('/images/banana-leaf-feast.jpg'),
    ctaLabel: 'Veg menu',
    ctaTo: '/veg-menu',
  },
  {
    tag: 'SWEETS',
    title: 'Jalebi',
    image: assetUrl('/images/dish-jalebi.jpg'),
    ctaLabel: 'Veg menu',
    ctaTo: '/veg-menu',
  },
  {
    tag: 'LIVE COUNTER',
    title: 'Starters',
    image: assetUrl('/images/dish-starters.jpg'),
    ctaLabel: 'Non-veg menu',
    ctaTo: '/non-veg-menu',
  },
  {
    tag: 'VEG',
    title: 'Andhra meal',
    image: assetUrl('/images/hero-thali.jpg'),
    ctaLabel: 'Veg menu',
    ctaTo: '/veg-menu',
  },
  {
    tag: 'SWEETS',
    title: 'Sweets platter',
    image: assetUrl('/images/sweets-platter.jpg'),
    ctaLabel: 'Veg menu',
    ctaTo: '/veg-menu',
  },
  {
    tag: 'BREAKFAST',
    title: 'Dosa',
    image: assetUrl('/images/dish-dosa.jpg'),
    ctaLabel: 'Breakfast menu',
    ctaTo: '/breakfast',
  },
  {
    tag: 'BUFFET',
    title: 'Wedding spread',
    image: assetUrl('/images/buffet-setup.jpg'),
    ctaLabel: 'Weddings',
    ctaTo: '/weddings',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Tell us the event',
    description: 'Date, guests, area and veg or non-veg — directly on WhatsApp or a quick call.',
    theme: 'dark' as const,
  },
  {
    num: '02',
    title: 'Pick & change your menu',
    description: 'Start from a package and swap any dish. Free tasting for weddings.',
    theme: 'mid' as const,
  },
  {
    num: '03',
    title: 'Confirm with a small advance',
    description: 'Your date is booked only after you confirm the written quote and pay 25% advance.',
    theme: 'cream' as const,
  },
  {
    num: '04',
    title: 'We cook, serve & clean',
    description: 'Fresh food on the day, uniformed service boys, and we clean up after.',
    theme: 'gold' as const,
  },
];

export const REVIEWS = [
  {
    quote:
      'The banana-leaf lunch felt exactly like home. Every elder at the wedding asked who the caterer was.',
    author: 'Lakshmi R.',
    meta: 'Wedding · 450 guests',
  },
  {
    quote:
      'Satvik food, served on time and with so much respect. The pulihora and kesari were perfect.',
    author: 'Praveen K.',
    meta: 'Gruhapravesam · 120 guests',
  },
  {
    quote:
      'The dum biryani was the talk of the night, and the live dosa counter never had a queue.',
    author: 'Ayesha S.',
    meta: 'Reception · 600 guests',
  },
  {
    quote:
      'Ordered the Veg Diamond package for our daughter’s engagement in Kukatpally. Hot bobbatlu and gutti vankaya were unforgettable.',
    author: 'Srinivas Rao',
    meta: 'Engagement · 280 guests',
  },
  {
    quote:
      'Super clean corporate buffet setup for our Madhapur office townhall. Uniformed staff and zero wastage.',
    author: 'Meghana V.',
    meta: 'Corporate Lunch · 220 guests',
  },
  {
    quote:
      'From tasting to event day, SubhaVindu handled everything transparently with zero hidden charges.',
    author: 'Karthik Reddy',
    meta: 'Wedding & Sangeet · 800 guests',
  },
];

export const EVENT_MARQUEE_ROW1 = [
  { image: assetUrl('/images/buffet-setup.jpg'), caption: 'Wedding buffet setup' },
  { image: assetUrl('/images/event-wedding-hall.jpg'), caption: 'Brass chafing buffet' },
  { image: assetUrl('/images/event-corporate.jpg'), caption: 'Corporate banana-leaf lunch' },
  { image: assetUrl('/images/banana-leaf-feast.jpg'), caption: 'Banana-leaf service' },
  { image: assetUrl('/images/hero-thali.jpg'), caption: 'Festive pooja spread' },
];

export const EVENT_MARQUEE_ROW2 = [
  { image: assetUrl('/images/dish-starters.jpg'), caption: 'Live serving counter' },
  { image: assetUrl('/images/platter-box.jpg'), caption: 'Office sadya lunch' },
  { image: assetUrl('/images/hero-biryani.jpg'), caption: 'House function buffet' },
  { image: assetUrl('/images/sweets-platter.jpg'), caption: 'Premium sweets counter' },
  { image: assetUrl('/images/dish-dosa.jpg'), caption: 'Live breakfast counter' },
];

export const REELS_DATA = [
  {
    title: 'Wedding Catering',
    subtitle: 'Grand 700-guest brass buffet & banana leaf spread in Jubilee Hills',
    image: assetUrl('/images/event-wedding-hall.jpg'),
    video: assetUrl('/videos/reel-wedding.mp4'),
    duration: '0:42',
  },
  {
    title: 'Corporate Catering',
    subtitle: 'Seamless executive buffet setup in HITEC City & Madhapur',
    image: assetUrl('/images/event-corporate.jpg'),
    video: assetUrl('/videos/reel-corporate.mp4'),
    duration: '0:35',
  },
  {
    title: 'Birthday Event',
    subtitle: 'Live chaat, starters, biryani & sweet counter for family celebrations',
    image: assetUrl('/images/buffet-setup.jpg'),
    video: assetUrl('/videos/reel-birthday.mp4'),
    duration: '0:28',
  },
  {
    title: "Home Party's",
    subtitle: 'Freshly cooked Telugu delicacies served hot for housewarmings',
    image: assetUrl('/images/banana-leaf-feast.jpg'),
    video: assetUrl('/videos/reel-homeparty.mp4'),
    duration: '0:38',
  },
];

export const BLOG_POSTS = [
  {
    id: 'reception-nizampet',
    area: 'NIZAMPET',
    date: '18 DECEMBER 2026',
    title: 'Reception Catering in Nizampet: Menu & Planning Guide',
    excerpt:
      'Planning the perfect wedding reception in Nizampet requires delicious food and seamless service. Discover traditional...',
    image: assetUrl('/images/event-wedding-hall.jpg'),
    content: [
      'Hosting a grand wedding reception in Nizampet means delighting 300 to 1,000+ guests with piping hot starters, authentic Hyderabadi Dum Biryani, rich paneer gravies, and freshly prepared sweets like Double Ka Meetha and Bobbatlu.',
      'We recommend balancing 2 welcome drinks, 2–3 live starters, a dedicated South & North Indian main course line, and a traditional dessert bar. Always plan plate counts at 85% of your invite list with a 10% fresh buffer.',
      'SubhaVindu provides end-to-end brass chafing dish setups, uniformed servers, disposable or melamine dining ware, and complete post-event cleanup across Nizampet, Pragathi Nagar, and Kukatpally.',
    ],
  },
  {
    id: 'small-party-dilsukhnagar',
    area: 'DILSUKHNAGAR',
    date: '16 DECEMBER 2026',
    title: 'Small Party Catering in Dilsukhnagar | Menus & Planning Guide',
    excerpt:
      'Planning a family gathering or intimate celebration in Dilsukhnagar? Discover how to choose the perfect menu and manage...',
    image: assetUrl('/images/platter-box.jpg'),
    content: [
      'For birthdays, Satyanarayana Vratham poojas, cradle ceremonies, and housewarmings of 20 to 60 guests in Dilsukhnagar and LB Nagar, simplicity and authentic home-style taste matter most.',
      'Our Veg Silver (₹240/plate) and Gold (₹270/plate) packages deliver 36 to 42 thoughtfully balanced Telugu dishes—including Pulihora, Gutti Vankaya, Bobbatlu, Mirchi Bajji, and hot Sambar—without stretching your budget.',
      'For under 30 guests, our ready-to-serve hot Platter Boxes arrive neatly packed in insulated trays requiring zero staff or extra setup.',
    ],
  },
  {
    id: 'biryani-kukatpally',
    area: 'KUKATPALLY',
    date: '17 DECEMBER 2026',
    title: 'Biryani Catering in Kukatpally: Menu & Planning Guide',
    excerpt:
      'Hosting an event in Kukatpally and want to treat your guests to authentic Hyderabadi biryani? Here is your complete planning...',
    image: assetUrl('/images/hero-biryani.jpg'),
    content: [
      'Authentic Hyderabadi Kachchi Dum Biryani cooked slowly over charcoal with aged basmati rice, saffron milk, fried onions, and hand-ground garam masala is the showstopper of any Kukatpally celebration.',
      'Pair Chicken or Mutton Dum Biryani with tangy Mirchi Ka Salan, cooling Burani Raita, crispy Chicken 65 starters, and warm Double Ka Meetha topped with roasted cashews.',
      'With our Kukatpally Vivekananda Nagar kitchen branch right around the corner, SubhaVindu guarantees steaming hot degs delivered straight to your venue.',
    ],
  },
];

export const FAQS = [
  {
    q: 'Who are the best caterers in Hyderabad?',
    a: 'SubhaVindu is rated 4.8★ on Google from 470+ reviews, serving weddings, house functions, poojas and corporate events in Hyderabad and across Telangana with authentic recipes and transparent per-plate pricing.',
  },
  {
    q: 'Do you do both veg and non-veg catering?',
    a: 'Yes! We run completely separate cooking vessels, utensils, and kitchen sections for Pure Vegetarian (including Satvik no-onion/no-garlic pooja meals) and Non-Vegetarian feasts.',
  },
  {
    q: 'What is included in your catering?',
    a: 'Every catering package includes freshly cooked food on the event day, disposable plates & glasses, tissues, uniformed service boys, serving chafing trays, and transportation across Hyderabad. Tables, tablecloths, dustbins, and handwash are arranged by the host.',
  },
  {
    q: 'How much does catering cost per plate?',
    a: 'Breakfast packages start from ₹180/plate, Pure Veg catering packages start from ₹240/plate (Silver) up to ₹420/plate (Diamond), and Non-Veg packages start from ₹320/plate (Silver) up to ₹650/plate (Premium). Every dish can be swapped to suit your taste.',
  },
  {
    q: 'What is the minimum order?',
    a: 'Our standard buffet catering terms apply for a minimum of 55 guests. For 30 guests or below, we offer a fixed all-inclusive package of ₹16,000, or ready-to-serve hot platter boxes delivered directly to your door.',
  },
  {
    q: 'How do I confirm a booking?',
    a: 'Share your event date, guest count, and preferred menu directly on WhatsApp or via a quick phone call. We share a clear written quote within 30 minutes, and your date is confirmed once you approve the menu and pay a 25% advance.',
  },
];

export const HYDERABAD_AREAS = [
  'Ameerpet',
  'Banjara Hills',
  'Begumpet',
  'Dilsukhnagar',
  'Jubilee Hills',
  'Koti',
  'Kukatpally',
  'Lb Nagar Almasguda Badangpet',
  'Madhapur',
  'Mehdipatnam',
  'Pragathi Nagar',
  'Punjagutta',
  'Secunderabad',
  'Uppal',
];

export const TERMS_AND_CONDITIONS = [
  {
    num: '01',
    text: 'Additional manpower will be provided at an extra cost if the venue is on the first floor or above, for carrying the food items. This should be informed in advance.',
  },
  { num: '02', text: 'Transportation included.' },
  { num: '03', text: 'The total package includes disposables, cutlery, serving boys.' },
  {
    num: '04',
    text: 'Live Preparation Will Be Charged Extra Depending On Items (For Example: Rumali Roti, Puri, Butter Naan, Mirchi Bajji, Bobbatlu, Boorelu, etc.)',
  },
  {
    num: '05',
    text: 'We deliberately provide extra food at 10%. In case it exceeds the allocated amount, an additional charge per person will apply.',
  },
  {
    num: '06',
    text: 'Orders will be confirmed after providing the event date, number of guests, meal preference (lunch/breakfast/dinner), and complete address with landmarks.',
  },
  {
    num: '07',
    text: "The contact person's primary number, along with an alternative number, should be provided in advance.",
  },
  { num: '08', text: 'The host is responsible for arranging tables, tablecloths, dustbins, etc.' },
  {
    num: '09',
    text: 'There is no additional cost for buffet service. However, for Aritaku Bhojanam, additional charges will apply.',
  },
  {
    num: '10',
    text: 'At least 25% advance payment is required out of the total agreed amount at the time of confirmation. The remaining balance will be paid after the event.',
  },
  {
    num: '11',
    text: 'The above package and terms and conditions apply for a minimum guest size of 55 (not less than 55).',
  },
  {
    num: '12',
    text: 'Guest Size 30 or Below fixed charge of Rs. 16000 (Inclusive of All) – No Bargain',
  },
  { num: '13', text: 'Guest Size 40 – 50 fixed charge of Rs. 450 per person' },
];

export const GALLERY_ITEMS = [
  { image: assetUrl('/images/event-wedding-hall.jpg'), title: 'Grand Wedding Reception Hall', category: 'Weddings' },
  { image: assetUrl('/images/buffet-setup.jpg'), title: 'Brass Chafing Buffet Counter', category: 'Buffets' },
  { image: assetUrl('/images/banana-leaf-feast.jpg'), title: 'Authentic Aritaku Bhojanam', category: 'Banana Leaf' },
  { image: assetUrl('/images/hero-biryani.jpg'), title: 'Hyderabadi Dum Biryani Handi', category: 'Biryani & Curries' },
  { image: assetUrl('/images/sweets-platter.jpg'), title: 'Royal Telugu Sweets Platter', category: 'Sweets' },
  { image: assetUrl('/images/event-corporate.jpg'), title: 'Corporate Office Executive Buffet', category: 'Buffets' },
  { image: assetUrl('/images/platter-box.jpg'), title: 'Premium Meal Platter Boxes', category: 'Banana Leaf' },
  { image: assetUrl('/images/dish-starters.jpg'), title: 'Live Kebab & Starters Counter', category: 'Live Counters' },
  { image: assetUrl('/images/hero-thali.jpg'), title: 'Brass Thali Pooja & Festive Feast', category: 'Banana Leaf' },
  { image: assetUrl('/images/dish-jalebi.jpg'), title: 'Live Saffron Jalebi Station', category: 'Sweets' },
  { image: assetUrl('/images/dish-dosa.jpg'), title: 'Crispy Live Dosa & Tiffins', category: 'Live Counters' },
  { image: assetUrl('/images/dish-paneer.jpg'), title: 'Paneer Butter Masala & Rumali Roti', category: 'Biryani & Curries' },
  { image: assetUrl('/images/dish-mirchi-bajji.jpg'), title: 'Andhra Stuffed Mirchi Bajji', category: 'Live Counters' },
  { image: assetUrl('/images/dish-double-ka-meetha.jpg'), title: 'Hyderabadi Double Ka Meetha', category: 'Sweets' },
  { image: assetUrl('/images/wedding-venue.jpg'), title: 'Royal Heritage Palace Banquet', category: 'Weddings' },
  { image: assetUrl('/images/about-chef.jpg'), title: 'Our Master Chefs & Kitchen Craft', category: 'Weddings' },
];

export const WEDDING_FUNCTIONS_CATALOG = [
  { id: 'haldi', name: 'Haldi / Pelli Koothuru', defaultMeal: 'Lunch', defaultGuests: 150 },
  { id: 'sangeet', name: 'Sangeet & Cocktail Night', defaultMeal: 'Dinner', defaultGuests: 300 },
  { id: 'muhurtham', name: 'Muhurtham Wedding Feast', defaultMeal: 'Lunch', defaultGuests: 600 },
  { id: 'reception', name: 'Grand Evening Reception', defaultMeal: 'Dinner', defaultGuests: 800 },
  { id: 'breakfast', name: 'Wedding Morning Tiffin', defaultMeal: 'Breakfast', defaultGuests: 350 },
];

export const WEDDING_MENU_CATALOG: Record<string, { veg: string[]; nonveg: string[] }> = {
  'Welcome Drinks': {
    veg: ['Hot Badam Milk', 'Cold Badam Milk', 'Watermelon Mint Cooler', 'Fresh Fruit Punch', 'Rose Milk', 'Virgin Mojito'],
    nonveg: ['Hot Badam Milk', 'Fresh Fruit Punch', 'Virgin Mojito', 'Seasonal Fruit Juice'],
  },
  'Starters & Live Counters': {
    veg: ['Paneer Tikka', 'Hara Bhara Kabab', 'Crispy Corn', 'Spring Rolls', 'Veg Manchurian', 'Live Chaat Counter', 'Live Mirchi Bajji'],
    nonveg: ['Chicken 65', 'Chilli Chicken', 'Apollo Fish', 'Loose Prawns', 'Mutton Seekh Kebab', 'Pepper Chicken', 'Paneer Tikka'],
  },
  'Sweets & Desserts': {
    veg: ['Live Bobbatlu (Puran Poli)', 'Double Ka Meetha', 'Gulab Jamun', 'Kala Jamun', 'Live Saffron Jalebi', 'Angoori Rasmalai', 'Khubani Ka Meetha', 'Poornam Boorelu'],
    nonveg: ['Double Ka Meetha', 'Khubani Ka Meetha with Ice Cream', 'Gulab Jamun', 'Live Jalebi', 'Shahi Tukda', 'Rasmalai'],
  },
  'Rice & Biryanis': {
    veg: ['Hyderabadi Veg Dum Biryani', 'Temple Pulihora', 'Bagara Rice', 'Kaju Ghee Pulao', 'Jeera Rice', 'Curd Rice with Pomegranate'],
    nonveg: ['Hyderabadi Mutton Dum Biryani', 'Hyderabadi Chicken Dum Biryani', 'Bagara Rice', 'Veg Dum Biryani', 'Curd Rice'],
  },
  'Curries & Breads': {
    veg: ['Gutti Vankaya Masala', 'Paneer Butter Masala', 'Kadai Paneer', 'Malai Kofta', 'Mudda Pappu & Avakaya', 'Rumali Roti', 'Butter Naan', 'Poori'],
    nonveg: ['Telangana Mutton Curry', 'Dum Ka Chicken', 'Butter Chicken', 'Gongura Mutton', 'Paneer Butter Masala', 'Mirchi Ka Salan', 'Rumali Roti', 'Butter Naan'],
  },
  'Traditional Accompaniments': {
    veg: ['Sambar', 'Tomato Rasam', 'Dondakaya Kaju Fry', 'Curd Raitha', 'Appadam & Vadiyalu', 'Gongura Chutney', 'Sweet Paan'],
    nonveg: ['Mirchi Ka Salan', 'Burani Raitha', 'Green Salad', 'Dalcha', 'Plain Rice & Sambar', 'Sweet Paan'],
  },
};
