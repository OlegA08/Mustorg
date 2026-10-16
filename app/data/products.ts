export interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Гитара Fender Stratocaster',
    price: 89900,
    category: 'Гитары',
    description:
      'Легендарная электрогитара с корпусом из ольхи, кленовой шеей и звукоснимателями SSS. Универсальный звук для рока, блюза и поп-музыки.',
  },
  {
    id: 2,
    name: 'Синтезатор Roland JD-Xi',
    price: 54900,
    category: 'Синтезаторы',
    description:
      'Компактный синтезатор с аналоговым и цифровым движками, встроенным вокодером и секвенсором на 4 дорожки. Идеален для живых выступлений.',
  },
  {
    id: 3,
    name: 'Микрофон Shure SM58',
    price: 12900,
    category: 'Микрофоны',
    description:
      'Динамический вокальный микрофон с кардиоидной направленностью. Эталон сцены: устойчив к фидбеку, ударам и влаге.',
  },
  {
    id: 4,
    name: 'Наушники Audio-Technica M50x',
    price: 17900,
    category: 'Наушники',
    description:
      'Закрытые мониторные наушники с глубоким басом и детальной серединой. Съёмный кабель, складная конструкция.',
  },
]