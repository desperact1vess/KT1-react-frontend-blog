import dash from './assets/dashboard.svg'
import portraits from './assets/portraits.svg'
import letters from './assets/type.svg'
import blocks from './assets/components.svg'

export type Work = {
  id: number
  title: string
  tags: string[]
  text: string
  image: string
  featured: boolean
}

const text = 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'

export const works: Work[] = [
  {
    id: 1,
    title: 'Designing Dashboards',
    tags: ['2020', 'Dashboard'],
    text,
    image: dash,
    featured: true
  },
  {
    id: 2,
    title: 'Vibrant Portraits of 2020',
    tags: ['2018', 'Illustration'],
    text,
    image: portraits,
    featured: true
  },
  {
    id: 3,
    title: '36 Days of Malayalam type',
    tags: ['2018', 'Typography'],
    text,
    image: letters,
    featured: true
  },
  {
    id: 4,
    title: 'Components',
    tags: ['2018', 'Components, Design'],
    text,
    image: blocks,
    featured: false
  }
]
