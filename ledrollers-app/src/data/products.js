import whiteShoes from "../assets/white_shoes.png";
import pinkShoes from "../assets/pink_shoes.png";
import blackShoes from "../assets/black_shoes.png";
import blackShoes4 from  "../assets/blackShoes4.png";
import blackShoesSide from "../assets/blackShoesSide.png";
import pinkShoes4 from "../assets/pink_shoes4.jpeg";
import blueShoes4 from "../assets/blue_shoes4.jpeg";
import pinkShoes4Front from "../assets/pinkShoes4Front.png";
import pinkShoes4Wheels from "../assets/pinkShoes4Wheels.png";
import pinkShoes4New from "../assets/pinkShoes4New.png";
import whiteShoes4Front from "../assets/whiteShoes4Front.png";
import whiteShoes4Wheels from "../assets/whiteShoes4Wheels.png";
import pinkShoes60 from "../assets/pinkShoes60.jpeg";
import pinkShoes602 from "../assets/pinkShoes602.jpeg";
import blueShoes60 from "../assets/blueShoes60.jpeg";
import newPinkNike from "../assets/newPinkModel.png";
import newBlackNike from "../assets/newBlackModel.png";
import newPinkFourWheels1 from "../assets/New_model_pink1.png";
import newPinkFourWheelsBack from "../assets/New_model_pink_back.png";
import newPinkFourWheelsDown from "../assets/New_model_pink_down.png";
import newPinkFourWheelsFront from "../assets/New_model_pink_front.png";
import newBlueFourWheels1 from "../assets/New_model_blue1.png";
import newBlueFourWheelsBack from "../assets/New_model_blue_back.png";
import newBlueFourWheelsDown from "../assets/New_model_blue_down.png";
import newBlueFourWheelsFront from "../assets/New_model_blue_front.png";
import lightGirlShoes1 from "../assets/LedShoesWithoutRollers/lightGirlShoes1.png";
import lightGirlShoes2 from "../assets/LedShoesWithoutRollers/lightGirlShoes2.jpeg";
import lightGirlShoes3 from "../assets/LedShoesWithoutRollers/lightGirlShoes3.jpeg";
import lightShoesBoy1 from "../assets/LedShoesWithoutRollers/lightShoesBoy1.jpeg";
import lightShoesBoy2 from "../assets/LedShoesWithoutRollers/lightShoesBoy2.jpeg";
import lightShoesBoy3 from "../assets/LedShoesWithoutRollers/lightShoesBoy3.jpeg";
import lightShoesBoy4 from "../assets/LedShoesWithoutRollers/lightShoesBoy4.jpeg";
import skates from "../assets/rollerSkates/skates.png";
import skates1 from "../assets/rollerSkates/skates1.png";
import lightSkates from "../assets/rollerSkates/lightSkatess.png";

export const products = [
  {
    id: 11,
    name: "Розови светещи ролери с 4 колелца",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [newPinkFourWheels1, newPinkFourWheelsBack, newPinkFourWheelsDown, newPinkFourWheelsFront],
    sizes: [28,29,30,31,32,33,34,35,36,37,38,39,40],
    sizeChart: { "28": "18", "29": "18.5", "30": "19", "31": "19.5", "32": "20", "33": "20.5", "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25", "40": "25.5" },
    category: "girl",
    isNew: true,
    badge: "Най-продаван",
  },
  {
    id: 12,
    name: "Сини светещи ролери с 4 колелца",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [newBlueFourWheels1, newBlueFourWheelsBack, newBlueFourWheelsDown, newBlueFourWheelsFront],
    sizes: [28,29,30,31,32,33,34,35,36,37,38,39,40],
    sizeChart: { "28": "18", "29": "18.5", "30": "19", "31": "19.5", "32": "20", "33": "20.5", "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25", "40": "25.5" },
    category: "boy",
    isNew: true,
    badge: "Най-продаван",
  },
  {
    id: 10,
    name: "Светещи ролкови кънки",
    price: "35.00 €",
    oldPrice: "55.00 €",
    images: [lightSkates,skates, skates1],
    sizes: [34, 35, 36, 37, 38],
    category: "unisex",
    description: "Ролкови кънки Soy Luna светещи при движение на колелцата.",
    isNew: true,
  },
  {
    id: 1,
    name: "Светещи бели ролери",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [whiteShoes4Front,whiteShoes4Wheels,whiteShoes],
    sizes: [33, 36, 37, 38],
    sizeChart: { "33": "20.5", "36": "22", "37": "23", "38": "24" },
    category: "girl",
  },
  {
    id: 2,
    name: "Черни светещи ролери",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [blackShoes4,blackShoesSide,blackShoes],
    sizes: [30,31,32,33,34,35,36,37,38,39,40],
    sizeChart: { "30": "19", "31": "19.5", "32": "20", "33": "20.5", "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25", "40": "26" },
    isNew: false,
    category: "boy",
  },
  {
    id: 3,
    name: "Светещи розови ролери с 4 колелца",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [pinkShoes4Front,pinkShoes4Wheels,pinkShoes],
    sizes: [34,35,36,37,38,39,40],
    sizeChart: { "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25", "40": "26" },
    category: "girl",
  },
  {
    id: 4,
    name: "Светещи розови ролери",
    price: "60.00 €",
    oldPrice: "80.00 €",
    images: [pinkShoes4,pinkShoes60,pinkShoes602,pinkShoes4New],
    sizes: [34, 35, 36, 38, 39, 40],
    sizeChart: { "34": "21", "35": "21.5", "36": "22", "38": "24", "39": "25", "40": "26" },
    isNew: false,
    category: "girl",
  },
  {
    id: 5,
    name: "Светещи сини ролери",
    price: "60.00 €",
    oldPrice: "80.00 €",
    images: [blueShoes4,blueShoes60],
    sizes: [34, 35, 36, 37, 38, 39, 40],
    sizeChart: { "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25", "40": "26" },
    isNew: false,
    category: "boy",
  },
  {
    id: 6,
    name: "Светещи ролери с 4 колелца",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [newPinkNike],
    sizes: [29,30,31,32,33,34,35,36,37,38,39],
    sizeChart: { "29": "18.5", "30": "19", "31": "19.5", "32": "20", "33": "20.5", "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25" },
    category: "girl",
    isNew: true,
  },
  {
    id: 7,
    name: "Светещи черни ролери с 4 колелца",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [newBlackNike],
    sizes: [29,30,31,32,33,34,35,36,37,38,39],
    sizeChart: { "29": "18.5", "30": "19", "31": "19.5", "32": "20", "33": "20.5", "34": "21", "35": "21.5", "36": "22", "37": "23", "38": "24", "39": "25" },
    category: "boy",
    isNew: true,
  },
  {
    id: 8,
    name: "Светещи маратонки за момичета",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [lightGirlShoes1,lightGirlShoes2,lightGirlShoes3],
    category: "girl",
    isNew: true,
    hasRollers: false,
  },
  
  {
    id: 9,
    name: "Светещи маратонки за момчета",
    price: "39.00 €",
    oldPrice: "55.00 €",
    images: [lightShoesBoy1,lightShoesBoy2,lightShoesBoy3,lightShoesBoy4],
    category: "boy",
    isNew: true,
    hasRollers: false,
  }
];