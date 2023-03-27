// Images
import SOFA_GREY from '~public/images/bg-hero.png'
import SOFA_GREEN from '~public/images/sofa-green.jpg'
import CHAIR_YELLOW from '~public/images/chair-yellow.jpg'

export const PRODUCTS = [
  {
    id: 1,
    name: 'Green Slepper Sofa',
    category: 'Sofa',
    images: {
      image: SOFA_GREEN,
      listImage: [SOFA_GREEN, SOFA_GREEN, SOFA_GREEN, SOFA_GREEN],
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillows',
    description: 'Modern home in city center in the heart of historic Los Angele',
    details: [
      { id: 1, content: 'High Quality Leathers' },
      { id: 2, content: 'High Quality Paints' },
      { id: 3, content: 'High Quality Woods' },
      { id: 4, content: 'Cheaps Price' },
    ],
    color: 'green',
    price: 120,
    discount: 0,
    sellCount: 400,
    rating: 5,
  },
  {
    id: 2,
    name: 'Yellow Chair X Banana Kitty',
    category: 'Chair',
    images: {
      image: CHAIR_YELLOW,
      listImage: [SOFA_GREEN, SOFA_GREEN, SOFA_GREEN, SOFA_GREEN],
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillow',
    description: 'Modern home in city center in the heart of historic Los Angeles',
    details: [
      { id: 1, content: 'High Quality Leathers2' },
      { id: 2, content: 'High Quality Paints2' },
      { id: 3, content: 'High Quality Woods2' },
      { id: 4, content: 'Cheaps Price2' },
    ],
    color: 'yellow',
    price: 699,
    discount: 41,
    sellCount: 400,
    rating: 5,
  },
  {
    id: 3,
    name: 'Fullset Grey Sofa With Pillow',
    category: 'Sofa',
    images: {
      image: SOFA_GREY,
      listImage: [SOFA_GREEN, SOFA_GREEN, SOFA_GREEN, SOFA_GREEN],
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillow',
    description: 'Modern home in city center in the heart of historic Los Angeles',
    details: [
      { id: 1, content: 'High Quality Leathers3' },
      { id: 2, content: 'High Quality Paints3' },
      { id: 3, content: 'High Quality Woods3' },
      { id: 4, content: 'Cheaps Price3' },
    ],
    color: 'grey',
    price: 820,
    discount: 3,
    sellCount: 400,
    rating: 5,
  },
  {
    id: 4,
    name: 'Fullset Grey Sofa',
    category: 'Sofa',
    images: {
      image: SOFA_GREY,
      listImage: [SOFA_GREEN, SOFA_GREEN, SOFA_GREEN, SOFA_GREEN],
    },
    imageAlt: 'Picture of Full set Grey Sofa',
    description: 'Modern home in city center',
    details: [
      { id: 1, content: 'High Quality Leathers4' },
      { id: 2, content: 'High Quality Paints4' },
      { id: 3, content: 'High Quality Woods4' },
      { id: 4, content: 'Cheaps Price4' },
    ],
    color: 'grey',
    price: 820,
    discount: 3,
    sellCount: 400,
    rating: 5,
  },
]
