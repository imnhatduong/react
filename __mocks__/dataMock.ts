import { v4 as uuidv4 } from 'uuid'

import furniture1 from '@public/images/furniture-1.jpg'
import furniture2 from '@public/images/furniture-2.jpg'
import furniture3 from '@public/images/furniture-3.jpg'
import furniture4 from '@public/images/furniture-4.jpg'

export const SLIDE_DATA = [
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

export const USERS = [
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
