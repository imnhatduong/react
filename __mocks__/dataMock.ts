import { v4 as uuidv4 } from 'uuid'

import furniture1 from '@public/images/furniture-1.jpg'
import furniture2 from '@public/images/furniture-2.jpg'
import furniture3 from '@public/images/furniture-3.jpg'
import furniture4 from '@public/images/furniture-4.jpg'
import SOFA_GREY from '@public/images/bg-hero.png'
import CHAIR_YELLOW from '@public/images/chair-yellow.jpg'

export const SlideMock = [
  {
    id: uuidv4(),
    image: furniture1,
    imageAlt: 'Picture of furniture chair leather',
    content: {
      title: 'Japanese Cupboard',
      description:
        'The combination of vintage, minimalist and classic makes this Japanese design cupboard the right choice. This cabinet was chosen by millennials to complement their housing',
    },
  },
  {
    id: uuidv4(),
    image: furniture2,
    imageAlt: 'Picture of furniture dest office',
    content: {
      title: 'Japanese Cupboard1',
      description:
        'The combination of vintage, minimalist and classic makes this Japanese design cupboard the right choice. This cabinet was chosen by millennials to complement their housing1',
    },
  },
  {
    id: uuidv4(),
    image: furniture3,
    imageAlt: 'Picture of furniture sofa leather',
    content: {
      title: 'Japanese Cupboard2',
      description:
        'The combination of vintage, minimalist and classic makes this Japanese design cupboard the right choice. This cabinet was chosen by millennials to complement their housing2',
    },
  },
  {
    id: uuidv4(),
    image: furniture4,
    imageAlt: 'Picture of furniture chair office',
    content: {
      title: 'Japanese Cupboard3',
      description:
        'The combination of vintage, minimalist and classic makes this Japanese design cupboard the right choice. This cabinet was chosen by millennials to complement their housing3',
    },
  },
]

export const UserMock = [
  {
    id: uuidv4(),
    username: 'kfcdcn',
    password: '123456789',
  },
]

export const CommunityLinks = [
  {
    id: 1,
    name: 'Job Board',
  },
  {
    id: 2,
    name: 'Career Advice',
  },
  {
    id: 3,
    name: 'Pricing',
  },
  {
    id: 4,
    name: 'Assessments',
  },
  {
    id: 5,
    name: 'Powered',
  },
]

export const AboutUsLinks = [
  {
    id: 1,
    name: 'Career',
  },
  {
    id: 2,
    name: 'Internship',
  },
  {
    id: 3,
    name: 'Press',
  },
  {
    id: 4,
    name: 'Blog',
  },
  {
    id: 5,
    name: 'Contact',
  },
]

export const HelpAndSupportLinks = [
  {
    id: 1,
    name: 'Job Search',
  },
  {
    id: 2,
    name: 'Hello',
  },
  {
    id: 3,
    name: 'Hiring',
  },
  {
    id: 4,
    name: 'Talent Guide',
  },
  {
    id: 5,
    name: 'Online Test',
  },
]

export const ContactUsLinks = [
  {
    id: 1,
    name: 'Hello@shopbag.com',
  },
  {
    id: 2,
    name: '081437650889',
  },
]

export const CategoriesMock = {
  CHAIR: {
    ALL: {
      NAME: 'Chair',
      BG_IMAGE: CHAIR_YELLOW,
      IMAGE_ALT: 'Picture of furniture chair category',
    },
    OFFICE: {
      NAME: 'Office Chair',
      BG_IMAGE: CHAIR_YELLOW,
      IMAGE_ALT: 'Picture of furniture office chair category',
    },
    FAMILY: {
      NAME: 'Family Chair',
      BG_IMAGE: CHAIR_YELLOW,
      IMAGE_ALT: 'Picture of furniture family chair category',
    },
    READING: {
      NAME: 'Reading Chair',
      BG_IMAGE: CHAIR_YELLOW,
      IMAGE_ALT: 'Picture of furniture reading chair category',
    },
  },
  DEST: {
    ALL: {
      NAME: 'Dest',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture dest category',
    },
    OFFICE: {
      NAME: 'Office dest',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture office dest category',
    },
  },
  BEST: {
    ALL: {
      NAME: 'Best',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture best category',
    },
    SPRING: {
      NAME: 'Springbed',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture spring best category',
    },
  },
  CARPET: {
    ALL: {
      NAME: 'Carpet',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture carpet category',
    },
  },
  SOFA: {
    ALL: {
      NAME: 'Sofa',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture sofa category',
    },
  },
  CUPBOARD: {
    ALL: {
      NAME: 'Cupboard',
      BG_IMAGE: SOFA_GREY,
      IMAGE_ALT: 'Picture of furniture cupboard category',
    },
  },
}
