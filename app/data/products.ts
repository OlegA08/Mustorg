export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  discount?: number
  category: string
  categorySlug: string
  description: string
  image?: string
  seller?: string
  model?: string
  rating?: number
  sellerRating?: number
  specs?: Record<string, string>
}

export const products: Product[] = [
  {
    id: 1, name: 'Гитара Fender Stratocaster', model: 'Fender Stratocaster', seller: 'Музторг', price: 89900, oldPrice: 109900, discount: 18, category: 'Гитары', categorySlug: 'electric',
    description: 'Легендарная электрогитара с корпусом из ольхи и звукоснимателями SSS.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Стратокастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 2, name: 'Гитара Yamaha F310', model: 'Yamaha F310', seller: 'Музторг', price: 12900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустическая гитара с грифом из нато. Классика для начинающих.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Нато', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Ель', 'Гриф': 'Нато', 'Количество струн': '6' }
  },
  {
    id: 3, name: 'Гитара Ibanez RG550', model: 'Ibanez RG550', seller: 'Музторг', price: 74900, oldPrice: 84900, discount: 12, category: 'Гитары', categorySlug: 'electric',
    description: 'Суперстрат с флойдом и активными звукоснимателями.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Липа', 'Форма корпуса': 'Суперстрат', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 4, name: 'Гитара Gibson Les Paul Standard', model: 'Gibson Les Paul Standard', seller: 'Музторг', price: 249000, category: 'Гитары', categorySlug: 'electric',
    description: 'Канонический Les Paul с корпусом из махагони и кленовым топом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Les Paul', 'Верхняя дека': 'Клён', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 5, name: 'Гитара Epiphone SG Special', model: 'Epiphone SG Special', seller: 'Музторг', price: 39900, oldPrice: 45900, discount: 13, category: 'Гитары', categorySlug: 'electric',
    description: 'Доступная SG с двумя хамбакерами и тонким грифом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'SG', 'Верхняя дека': '—', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 6, name: 'Гитара Squier Affinity Tele', model: 'Squier Affinity Tele', seller: 'Музторг', price: 32900, category: 'Гитары', categorySlug: 'electric',
    description: 'Бюджетный Telecaster для начинающих.',
    image: '/images/electric_guitar.jpg',
    rating: 4.4, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Телекастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 7, name: 'Гитара Taylor 214ce', model: 'Taylor 214ce', seller: 'Музторг', price: 99900, oldPrice: 119900, discount: 17, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с корпусом Grand Auditorium и встроенным преампом.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Орех', 'Форма корпуса': 'Grand Auditorium', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 8, name: 'Гитара Martin D-28', model: 'Martin D-28', seller: 'Музторг', price: 329000, category: 'Гитары', categorySlug: 'guitars',
    description: 'Легендарная акустика с корпусом дредноут из массива ели.',
    image: '/images/acoustic_guitar.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Палисандр', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Массив ели', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 9, name: 'Гитара Guild D-140', model: 'Guild D-140', seller: 'Музторг', price: 89900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с массивом ели и корпусом дредноут.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Массив ели', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 10, name: 'Гитара Crafter MD-60', model: 'Crafter MD-60', seller: 'Музторг', price: 29900, oldPrice: 34900, discount: 14, category: 'Гитары', categorySlug: 'guitars',
    description: 'Корейская акустика с ярким звучанием.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 11, name: 'Гитара PRS SE Angelus', model: 'PRS SE Angelus', seller: 'Музторг', price: 84900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с корпусом cutaway и пьезо-датчиком.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Cutaway', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 12, name: 'Гитара Ovation Celebrity', model: 'Ovation Celebrity', seller: 'Музторг', price: 59900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с композитным корпусом и характерным звуком.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Композит', 'Форма корпуса': 'Cutaway', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 13, name: 'Гитара Takamine GD30', model: 'Takamine GD30', seller: 'Музторг', price: 45900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Дредноут с массивом ели и махагониевыми обечайками.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Массив ели', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 14, name: 'Гитара Alvarez AD60', model: 'Alvarez AD60', seller: 'Музторг', price: 39900, oldPrice: 44900, discount: 11, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с корпусом дредноут и тёплым звуком.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 15, name: 'Гитара Seagull S6', model: 'Seagull S6', seller: 'Музторг', price: 52900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Канадская акустика с грифом из кедра.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Вишня', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Кедр', 'Гриф': 'Кедр', 'Количество струн': '6' }
  },
  {
    id: 16, name: 'Гитара Breedlove Discovery', model: 'Breedlove Discovery', seller: 'Музторг', price: 44900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустика с корпусом Concert и яркой серединой.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.4, sellerRating: 4.9,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Concert', 'Верхняя дека': 'Ель', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 17, name: 'Fender Telecaster Player', model: 'Fender Telecaster Player', seller: 'Музторг', price: 99900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Простая и надёжная электрогитара с twang-звуком.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Телекастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 18, name: 'Jackson Dinky JS22', model: 'Jackson Dinky JS22', seller: 'Музторг', price: 42900, oldPrice: 49900, discount: 14, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Металлическая электрогитара с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Тополь', 'Форма корпуса': 'Dinky', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 19, name: 'PRS SE Custom 24', model: 'PRS SE Custom 24', seller: 'Музторг', price: 119900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Универсальная гитара с отсечкой катушек.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Custom 24', 'Верхняя дека': 'Клён', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 20, name: 'Gibson SG Standard', model: 'Gibson SG Standard', seller: 'Музторг', price: 199000, oldPrice: 229000, discount: 13, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Классическая SG с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'SG', 'Верхняя дека': '—', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 21, name: 'Fender Jazzmaster American Pro', model: 'Fender Jazzmaster American Pro', seller: 'Музторг', price: 219000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Оффсет с двумя мыльными катушками.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Jazzmaster', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 22, name: 'Ibanez AZ2204', model: 'Ibanez AZ2204', seller: 'Музторг', price: 149000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Универсальная гитара с HSS и переключателем Alter.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'AZ', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 23, name: 'ESP LTD EC-1000', model: 'ESP LTD EC-1000', seller: 'Музторг', price: 89900, oldPrice: 99900, discount: 10, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Single-cut с активными EMG.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Single-cut', 'Верхняя дека': '—', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 24, name: 'Schecter Omen Extreme-6', model: 'Schecter Omen Extreme-6', seller: 'Музторг', price: 59900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Металлическая гитара с флойдом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Superstrat', 'Верхняя дека': 'Клён', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 25, name: 'Charvel Pro-Mod DK24', model: 'Charvel Pro-Mod DK24', seller: 'Музторг', price: 109900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Суперстрат с флойдом и хамбакером.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Dinky', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 26, name: 'Epiphone Les Paul Standard', model: 'Epiphone Les Paul Standard', seller: 'Музторг', price: 59900, oldPrice: 69900, discount: 14, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Доступный Les Paul с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Les Paul', 'Верхняя дека': 'Клён', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 27, name: 'Squier Classic Vibe 50s Strat', model: 'Squier Classic Vibe 50s Strat', seller: 'Музторг', price: 49900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Винтажный Stratocaster с SSS.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Стратокастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 28, name: 'Gretsch G2622 Streamliner', model: 'Gretsch G2622 Streamliner', seller: 'Музторг', price: 64900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Полуакустическая гитара с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Полуакустика', 'Материал корпуса': 'Клён', 'Форма корпуса': 'Center Block', 'Верхняя дека': 'Клён', 'Гриф': 'Нато', 'Количество струн': '6' }
  },
  {
    id: 29, name: 'Fender Mustang American Performer', model: 'Fender Mustang American Performer', seller: 'Музторг', price: 139900, oldPrice: 159900, discount: 13, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Короткомензурная гитара с двумя синглами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Mustang', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 30, name: 'Gibson Explorer', model: 'Gibson Explorer', seller: 'Музторг', price: 239000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Эксплорер с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Explorer', 'Верхняя дека': '—', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 31, name: 'Jackson Soloist SL2', model: 'Jackson Soloist SL2', seller: 'Музторг', price: 189000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Neck-through суперстрат с флойдом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Soloist', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 32, name: 'Ibanez JEM Jr', model: 'Ibanez JEM Jr', seller: 'Музторг', price: 69900, oldPrice: 79900, discount: 13, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Подпись Стива Вая, бюджетная версия.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Липа', 'Форма корпуса': 'JEM', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 33, name: 'PRS SE Mark Holcomb', model: 'PRS SE Mark Holcomb', seller: 'Музторг', price: 109900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Семиструнная гитара с хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Custom 24', 'Верхняя дека': 'Клён', 'Гриф': 'Махагони', 'Количество струн': '7' }
  },
  {
    id: 34, name: 'ESP Horizon NT-II', model: 'ESP Horizon NT-II', seller: 'Музторг', price: 259000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Neck-through суперстрат для металла.',
    image: '/images/electric_guitar.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Horizon', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 35, name: 'Charvel So-Cal Style 1', model: 'Charvel So-Cal Style 1', seller: 'Музторг', price: 129900, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Суперстрат с хамбакером и двумя синглами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'So-Cal', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 36, name: 'Fender American Ultra Strat', model: 'Fender American Ultra Strat', seller: 'Музторг', price: 249000, oldPrice: 289000, discount: 14, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Топовый Stratocaster с Noiseless.',
    image: '/images/electric_guitar.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Стратокастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 37, name: 'Gibson Flying V', model: 'Gibson Flying V', seller: 'Музторг', price: 219000, category: 'Электрогитары', categorySlug: 'electric',
    description: 'Легендарная Flying V с двумя хамбакерами.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Махагони', 'Форма корпуса': 'Flying V', 'Верхняя дека': '—', 'Гриф': 'Махагони', 'Количество струн': '6' }
  },
  {
    id: 38, name: 'Усилитель Marshall DSL40', model: 'Marshall DSL40', seller: 'Музторг', price: 74900, oldPrice: 89900, discount: 17, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 40 Вт с двумя каналами.',
    image: '/images/amp.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Ламповый комбо', 'Мощность': '40 Вт', 'Динамики': '1x12"', 'Каналы': '2', 'Вес': '22 кг' }
  },
  {
    id: 39, name: 'Fender Blues Junior IV', model: 'Fender Blues Junior IV', seller: 'Музторг', price: 89900, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 15 Вт, чистый звук.',
    image: '/images/amp.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Ламповый комбо', 'Мощность': '15 Вт', 'Динамики': '1x12"', 'Каналы': '1', 'Вес': '14 кг' }
  },
  {
    id: 40, name: 'Vox VX15-GT', model: 'Vox VX15-GT', seller: 'Музторг', price: 19900, oldPrice: 24900, discount: 20, category: 'Усилители', categorySlug: 'amps',
    description: 'Моделирующий усилитель с 11 пресетами.',
    image: '/images/amp.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Моделирующий', 'Мощность': '15 Вт', 'Динамики': '1x8"', 'Каналы': '—', 'Вес': '5 кг' }
  },
  {
    id: 41, name: 'Blackstar HT-5R', model: 'Blackstar HT-5R', seller: 'Музторг', price: 49900, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 5 Вт с реверберацией.',
    image: '/images/amp.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Ламповый комбо', 'Мощность': '5 Вт', 'Динамики': '1x12"', 'Каналы': '2', 'Вес': '10 кг' }
  },
  {
    id: 42, name: 'Orange Crush 35RT', model: 'Orange Crush 35RT', seller: 'Музторг', price: 32900, oldPrice: 37900, discount: 13, category: 'Усилители', categorySlug: 'amps',
    description: 'Транзисторный комбо 35 Вт с ревербом.',
    image: '/images/amp.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Транзисторный', 'Мощность': '35 Вт', 'Динамики': '1x10"', 'Каналы': '2', 'Вес': '12 кг' }
  },
  {
    id: 43, name: 'Marshall Code 50', model: 'Marshall Code 50', seller: 'Музторг', price: 34900, category: 'Усилители', categorySlug: 'amps',
    description: 'Цифровой усилитель с 100 пресетами.',
    image: '/images/amp.jpg',
    rating: 4.4, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Мощность': '50 Вт', 'Динамики': '1x12"', 'Каналы': '—', 'Вес': '13 кг' }
  },
  {
    id: 44, name: 'Fender Champion 40', model: 'Fender Champion 40', seller: 'Музторг', price: 27900, category: 'Усилители', categorySlug: 'amps',
    description: 'Транзисторный комбо 40 Вт с эффектами.',
    image: '/images/amp.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Транзисторный', 'Мощность': '40 Вт', 'Динамики': '1x12"', 'Каналы': '2', 'Вес': '10 кг' }
  },
  {
    id: 45, name: 'Boss Katana 50 MkII', model: 'Boss Katana 50 MkII', seller: 'Музторг', price: 32900, oldPrice: 37900, discount: 13, category: 'Усилители', categorySlug: 'amps',
    description: 'Моделирующий усилитель с 5 режимами.',
    image: '/images/amp.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Моделирующий', 'Мощность': '50 Вт', 'Динамики': '1x12"', 'Каналы': '—', 'Вес': '11 кг' }
  },
  {
    id: 46, name: 'Peavey Vypyr X1', model: 'Peavey Vypyr X1', seller: 'Музторг', price: 22900, category: 'Усилители', categorySlug: 'amps',
    description: 'Моделирующий усилитель с эффектами.',
    image: '/images/amp.jpg',
    rating: 4.3, sellerRating: 4.9,
    specs: { 'Тип': 'Моделирующий', 'Мощность': '20 Вт', 'Динамики': '1x8"', 'Каналы': '—', 'Вес': '6 кг' }
  },
  {
    id: 47, name: 'Line 6 Spider V 20', model: 'Line 6 Spider V 20', seller: 'Музторг', price: 18900, category: 'Усилители', categorySlug: 'amps',
    description: 'Компактный моделирующий усилитель.',
    image: '/images/amp.jpg',
    rating: 4.4, sellerRating: 4.9,
    specs: { 'Тип': 'Моделирующий', 'Мощность': '20 Вт', 'Динамики': '1x8"', 'Каналы': '—', 'Вес': '5.5 кг' }
  },
  {
    id: 48, name: 'Hughes & Kettner Tubemeister 18', model: 'Hughes & Kettner Tubemeister 18', seller: 'Музторг', price: 79900, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 18 Вт с аттенюатором.',
    image: '/images/amp.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Ламповый', 'Мощность': '18 Вт', 'Динамики': '1x10"', 'Каналы': '2', 'Вес': '8 кг' }
  },
  {
    id: 49, name: 'Mesa/Boogie Mark Five:25', model: 'Mesa/Boogie Mark Five:25', seller: 'Музторг', price: 229000, oldPrice: 259000, discount: 12, category: 'Усилители', categorySlug: 'amps',
    description: 'Легендарный ламповый усилитель с двумя каналами.',
    image: '/images/amp.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Ламповый', 'Мощность': '25 Вт', 'Динамики': '1x10"', 'Каналы': '2', 'Вес': '16 кг' }
  },
  {
    id: 50, name: 'Behringer B112D', model: 'Behringer B112D', seller: 'Музторг', price: 32990, oldPrice: 39900, discount: 17, category: 'Акустика', categorySlug: 'acoustic-systems',
    description: 'Активная акустика 1000 Вт с 12" динамиком.',
    image: '/images/acoustic_systems.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Активная', 'Мощность': '1000 Вт', 'Динамик': '12"', 'Вес': '13 кг', 'Разъемы': 'XLR/Jack' }
  },
  {
    id: 51, name: 'JBL EON615', model: 'JBL EON615', seller: 'Музторг', price: 55900, category: 'Акустика', categorySlug: 'acoustic-systems',
    description: 'Портативная активная акустика 1000 Вт.',
    image: '/images/acoustic_systems.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Активная', 'Мощность': '1000 Вт', 'Динамик': '15"', 'Вес': '17 кг', 'Разъемы': 'XLR/Jack' }
  },
  {
    id: 52, name: 'Electro-Voice ZLX-12P', model: 'Electro-Voice ZLX-12P', seller: 'Музторг', price: 62900, oldPrice: 72900, discount: 14, category: 'Акустика', categorySlug: 'acoustic-systems',
    description: 'Активная акустика 1000 Вт с DSP.',
    image: '/images/acoustic_systems.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Активная', 'Мощность': '1000 Вт', 'Динамик': '12"', 'Вес': '15 кг', 'Разъемы': 'XLR/Jack' }
  },
  {
    id: 53, name: 'Цифровое пианино Yamaha P-125', model: 'Yamaha P-125', seller: 'Музторг', price: 64900, oldPrice: 72900, discount: 11, category: 'Пианино', categorySlug: 'pianos',
    description: 'Компактное пианино с молоточковой механикой.',
    image: '/images/keyboard.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровое', 'Клавиши': '88', 'Механика': 'Молоточковая', 'Вес': '11.8 кг', 'Полифония': '192' }
  },
  {
    id: 54, name: 'Roland JD-Xi', model: 'Roland JD-Xi', seller: 'Музторг', price: 54900, oldPrice: 62900, discount: 13, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналогово-цифровой синтезатор с вокодером.',
    image: '/images/synth.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Гибридный', 'Клавиши': '37', 'Полифония': '128', 'Вес': '4.9 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 55, name: 'Korg Minilogue XD', model: 'Korg Minilogue XD', seller: 'Музторг', price: 74900, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналоговый полифонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '37', 'Полифония': '4', 'Вес': '2.8 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 56, name: 'Arturia MicroFreak', model: 'Arturia MicroFreak', seller: 'Музторг', price: 34900, oldPrice: 39900, discount: 13, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Гибридный синтезатор с цифровыми осцилляторами.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Гибридный', 'Клавиши': '25', 'Полифония': '4', 'Вес': '1.3 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 57, name: 'Moog Subsequent 37', model: 'Moog Subsequent 37', seller: 'Музторг', price: 199000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналоговый монофонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '37', 'Полифония': '1', 'Вес': '10 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 58, name: 'Novation Bass Station II', model: 'Novation Bass Station II', seller: 'Музторг', price: 49900, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналоговый монофонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '25', 'Полифония': '1', 'Вес': '2.5 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 59, name: 'Dave Smith Prophet Rev2', model: 'Dave Smith Prophet Rev2', seller: 'Музторг', price: 249000, oldPrice: 289000, discount: 14, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналоговый полифонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '61', 'Полифония': '16', 'Вес': '14 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 60, name: 'Roland Jupiter-Xm', model: 'Roland Jupiter-Xm', seller: 'Музторг', price: 189000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Цифровой синтезатор с моделями классики.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Клавиши': '37', 'Полифония': '128', 'Вес': '4.4 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 61, name: 'Korg Volca Sample 2', model: 'Korg Volca Sample 2', seller: 'Музторг', price: 17900, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Компактный сэмплер с секвенсором.',
    image: '/images/synth.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Сэмплер', 'Клавиши': 'Нет', 'Полифония': '10', 'Вес': '0.37 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 62, name: 'Teenage Engineering OP-1', model: 'Teenage Engineering OP-1', seller: 'Музторг', price: 349000, oldPrice: 399000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Портативная студия с синтезом и сэмплами.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Синтезатор/Сэмплер', 'Клавиши': '24', 'Полифония': '6', 'Вес': '0.57 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 63, name: 'Elektron Digitone', model: 'Elektron Digitone', seller: 'Музторг', price: 129000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'FM-синтезатор с секвенсором.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'FM', 'Клавиши': 'Нет', 'Полифония': '8', 'Вес': '1.5 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 64, name: 'Novation Peak', model: 'Novation Peak', seller: 'Музторг', price: 169000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Гибридный полифонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Гибридный', 'Клавиши': 'Нет', 'Полифония': '8', 'Вес': '4.5 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 65, name: 'Moog Mother-32', model: 'Moog Mother-32', seller: 'Музторг', price: 89900, oldPrice: 99900, discount: 10, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Полумодульный аналоговый синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '32', 'Полифония': '1', 'Вес': '1.5 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 66, name: 'Behringer Neutron', model: 'Behringer Neutron', seller: 'Музторг', price: 39900, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Полумодульный аналоговый синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': 'Нет', 'Полифония': '1', 'Вес': '0.9 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 67, name: 'Korg Wavestate', model: 'Korg Wavestate', seller: 'Музторг', price: 119000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Цифровой синтезатор с wave sequencing.',
    image: '/images/synth.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Клавиши': '37', 'Полифония': '64', 'Вес': '2.9 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 68, name: 'Roland Fantom-0', model: 'Roland Fantom-0', seller: 'Музторг', price: 219000, oldPrice: 249000, discount: 12, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Рабочая станция с синтезом и сэмплами.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Рабочая станция', 'Клавиши': '61', 'Полифония': '256', 'Вес': '9.5 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 69, name: 'Yamaha MODX6', model: 'Yamaha MODX6', seller: 'Музторг', price: 159000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Синтезатор с FM-X и AWM2.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Клавиши': '61', 'Полифония': '128', 'Вес': '6.6 кг', 'Секвенсор': 'Да' }
  },
  {
    id: 70, name: 'Nord Stage 3', model: 'Nord Stage 3', seller: 'Музторг', price: 449000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Сценическое пианино с синтезом.',
    image: '/images/synth.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Сценическое пианино', 'Клавиши': '88', 'Полифония': '120', 'Вес': '18 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 71, name: 'Access Virus TI2', model: 'Access Virus TI2', seller: 'Музторг', price: 329000, oldPrice: 379000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Легендарный виртуально-аналоговый синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Виртуально-аналоговый', 'Клавиши': '61', 'Полифония': '80', 'Вес': '9.5 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 72, name: 'Waldorf Blofeld', model: 'Waldorf Blofeld', seller: 'Музторг', price: 79900, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Цифровой синтезатор с wavetable.',
    image: '/images/synth.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Клавиши': '49', 'Полифония': '25', 'Вес': '3.5 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 73, name: 'Clavia Nord Lead A1', model: 'Clavia Nord Lead A1', seller: 'Музторг', price: 219000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Виртуально-аналоговый синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Виртуально-аналоговый', 'Клавиши': '49', 'Полифония': '26', 'Вес': '5.5 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 74, name: 'Sequential Take 5', model: 'Sequential Take 5', seller: 'Музторг', price: 179000, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Аналоговый полифонический синтезатор.',
    image: '/images/synth.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Аналоговый', 'Клавиши': '44', 'Полифония': '5', 'Вес': '7.7 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 75, name: 'ASM Hydrasynth', model: 'ASM Hydrasynth', seller: 'Музторг', price: 139000, oldPrice: 159000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths',
    description: 'Цифровой синтезатор с wave morphing.',
    image: '/images/synth.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Цифровой', 'Клавиши': '49', 'Полифония': '8', 'Вес': '4.4 кг', 'Секвенсор': 'Нет' }
  },
  {
    id: 76, name: 'Shure SM58', model: 'Shure SM58', seller: 'Музторг', price: 12900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический вокальный микрофон, эталон сцены.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.298 кг', 'Разъем': 'XLR' }
  },
  {
    id: 77, name: 'Audio-Technica AT2020', model: 'Audio-Technica AT2020', seller: 'Музторг', price: 14900, oldPrice: 17900, discount: 17, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Конденсаторный студийный микрофон.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.345 кг', 'Разъем': 'XLR' }
  },
  {
    id: 78, name: 'Rode NT1-A', model: 'Rode NT1-A', seller: 'Музторг', price: 28900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Студийный конденсаторный микрофон.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.326 кг', 'Разъем': 'XLR' }
  },
  {
    id: 79, name: 'Shure SM7B', model: 'Shure SM7B', seller: 'Музторг', price: 49900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический микрофон для подкастов.',
    image: '/images/mic.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.764 кг', 'Разъем': 'XLR' }
  },
  {
    id: 80, name: 'AKG C214', model: 'AKG C214', seller: 'Музторг', price: 39900, oldPrice: 44900, discount: 11, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Конденсаторный микрофон с большой диафрагмой.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.280 кг', 'Разъем': 'XLR' }
  },
  {
    id: 81, name: 'Neumann TLM 103', model: 'Neumann TLM 103', seller: 'Музторг', price: 139000, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Студийный конденсаторный микрофон премиум.',
    image: '/images/mic.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.450 кг', 'Разъем': 'XLR' }
  },
  {
    id: 82, name: 'Sennheiser MK4', model: 'Sennheiser MK4', seller: 'Музторг', price: 44900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Конденсаторный микрофон для студии.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.400 кг', 'Разъем': 'XLR' }
  },
  {
    id: 83, name: 'Rode PodMic', model: 'Rode PodMic', seller: 'Музторг', price: 12900, oldPrice: 14900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический микрофон для подкастов.',
    image: '/images/mic.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.937 кг', 'Разъем': 'XLR' }
  },
  {
    id: 84, name: 'Blue Yeti', model: 'Blue Yeti', seller: 'Музторг', price: 17900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'USB-микрофон для стримов и подкастов.',
    image: '/images/mic.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Много', 'Вес': '0.550 кг', 'Разъем': 'USB' }
  },
  {
    id: 85, name: 'Shure MV7', model: 'Shure MV7', seller: 'Музторг', price: 29900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Гибридный USB/XLR микрофон.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.550 кг', 'Разъем': 'USB/XLR' }
  },
  {
    id: 86, name: 'Rode NT-USB', model: 'Rode NT-USB', seller: 'Музторг', price: 19900, oldPrice: 22900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'USB-микрофон для студии.',
    image: '/images/mic.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.520 кг', 'Разъем': 'USB' }
  },
  {
    id: 87, name: 'Audio-Technica AT2035', model: 'Audio-Technica AT2035', seller: 'Музторг', price: 19900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Конденсаторный микрофон с кардиоидой.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.350 кг', 'Разъем': 'XLR' }
  },
  {
    id: 88, name: 'AKG P120', model: 'AKG P120', seller: 'Музторг', price: 9900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Бюджетный конденсаторный микрофон.',
    image: '/images/mic.jpg',
    rating: 4.5, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.455 кг', 'Разъем': 'XLR' }
  },
  {
    id: 89, name: 'MXL 770', model: 'MXL 770', seller: 'Музторг', price: 8900, oldPrice: 10900, discount: 18, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Конденсаторный микрофон для записи вокала.',
    image: '/images/mic.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.450 кг', 'Разъем': 'XLR' }
  },
  {
    id: 90, name: 'Behringer SL 84C', model: 'Behringer SL 84C', seller: 'Музторг', price: 2900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Бюджетный динамический микрофон.',
    image: '/images/mic.jpg',
    rating: 4.3, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.250 кг', 'Разъем': 'XLR' }
  },
  {
    id: 91, name: 'Samson Q2U', model: 'Samson Q2U', seller: 'Музторг', price: 6900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический USB/XLR микрофон.',
    image: '/images/mic.jpg',
    rating: 4.6, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.320 кг', 'Разъем': 'USB/XLR' }
  },
  {
    id: 92, name: 'HyperX QuadCast S', model: 'HyperX QuadCast S', seller: 'Музторг', price: 17900, oldPrice: 19900, discount: 10, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'USB-микрофон с RGB-подсветкой.',
    image: '/images/mic.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Много', 'Вес': '0.255 кг', 'Разъем': 'USB' }
  },
  {
    id: 93, name: 'Elgato Wave:3', model: 'Elgato Wave:3', seller: 'Музторг', price: 16900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'USB-микрофон для стримов.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Конденсаторный', 'Направленность': 'Кардиоида', 'Вес': '0.280 кг', 'Разъем': 'USB' }
  },
  {
    id: 94, name: 'Rode Wireless GO II', model: 'Rode Wireless GO II', seller: 'Музторг', price: 34900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Беспроводная микрофонная система.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Беспроводной', 'Направленность': 'Всенаправленный', 'Вес': '0.032 кг', 'Разъем': 'USB-C/3.5mm' }
  },
  {
    id: 95, name: 'DJI Mic', model: 'DJI Mic', seller: 'Музторг', price: 32900, oldPrice: 37900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Беспроводная система для съёмки.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Беспроводной', 'Направленность': 'Всенаправленный', 'Вес': '0.030 кг', 'Разъем': 'USB-C/3.5mm' }
  },
  {
    id: 96, name: 'Sennheiser EW 100 G4', model: 'Sennheiser EW 100 G4', seller: 'Музторг', price: 79900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Профессиональная радиосистема.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Радиосистема', 'Направленность': 'Кардиоида', 'Вес': '0.450 кг', 'Разъем': 'XLR' }
  },
  {
    id: 97, name: 'Shure Beta 58A', model: 'Shure Beta 58A', seller: 'Музторг', price: 22900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический вокальный микрофон с суперкардиоидой.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Суперкардиоида', 'Вес': '0.278 кг', 'Разъем': 'XLR' }
  },
  {
    id: 98, name: 'Audix OM2', model: 'Audix OM2', seller: 'Музторг', price: 12900, oldPrice: 14900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический вокальный микрофон.',
    image: '/images/mic.jpg',
    rating: 4.7, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.280 кг', 'Разъем': 'XLR' }
  },
  {
    id: 99, name: 'Electro-Voice RE20', model: 'Electro-Voice RE20', seller: 'Музторг', price: 59900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Легендарный динамический микрофон для вещания.',
    image: '/images/mic.jpg',
    rating: 5.0, sellerRating: 4.9,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.737 кг', 'Разъем': 'XLR' }
  },
  {
    id: 100, name: 'Shure BLX24/SM58', model: 'Shure BLX24/SM58', seller: 'Музторг', price: 45900, oldPrice: 52900, discount: 13, category: 'Радиосистемы', categorySlug: 'radios',
    description: 'Вокальная радиосистема с ручным передатчиком SM58.',
    image: '/images/sound.jpg',
    rating: 4.8, sellerRating: 4.9,
    specs: { 'Тип': 'Радиосистема', 'Направленность': 'Кардиоида', 'Вес': '0.400 кг', 'Разъем': 'XLR' }
  },

  {
    id: 101, name: 'Гитара Fender Stratocaster', model: 'Fender Stratocaster', seller: 'Гитарный Дом', price: 84900, category: 'Гитары', categorySlug: 'electric',
    description: 'Легендарная электрогитара с корпусом из ольхи и звукоснимателями SSS. Продавец: Гитарный Дом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.7, sellerRating: 4.6,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Стратокастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 102, name: 'Гитара Fender Stratocaster', model: 'Fender Stratocaster', seller: 'Мьюзик Стор', price: 92900, category: 'Гитары', categorySlug: 'electric',
    description: 'Легендарная электрогитара с корпусом из ольхи и звукоснимателями SSS. Продавец: Мьюзик Стор.',
    image: '/images/electric_guitar.jpg',
    rating: 4.9, sellerRating: 4.8,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Ольха', 'Форма корпуса': 'Стратокастер', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 103, name: 'Гитара Yamaha F310', model: 'Yamaha F310', seller: 'Аккорд', price: 11900, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустическая гитара с грифом из нато. Классика для начинающих. Продавец: Аккорд.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.4, sellerRating: 4.5,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Нато', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Ель', 'Гриф': 'Нато', 'Количество струн': '6' }
  },
  {
    id: 104, name: 'Гитара Yamaha F310', model: 'Yamaha F310', seller: 'Мьюзик Стор', price: 13500, category: 'Гитары', categorySlug: 'guitars',
    description: 'Акустическая гитара с грифом из нато. Классика для начинающих. Продавец: Мьюзик Стор.',
    image: '/images/acoustic_guitar.jpg',
    rating: 4.6, sellerRating: 4.8,
    specs: { 'Тип': 'Акустическая', 'Материал корпуса': 'Нато', 'Форма корпуса': 'Дредноут', 'Верхняя дека': 'Ель', 'Гриф': 'Нато', 'Количество струн': '6' }
  },
  {
    id: 105, name: 'Гитара Ibanez RG550', model: 'Ibanez RG550', seller: 'Гитарный Дом', price: 71900, category: 'Гитары', categorySlug: 'electric',
    description: 'Суперстрат с флойдом и активными звукоснимателями. Продавец: Гитарный Дом.',
    image: '/images/electric_guitar.jpg',
    rating: 4.6, sellerRating: 4.6,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Липа', 'Форма корпуса': 'Суперстрат', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 106, name: 'Гитара Ibanez RG550', model: 'Ibanez RG550', seller: 'Рок-Шоп', price: 77900, category: 'Гитары', categorySlug: 'electric',
    description: 'Суперстрат с флойдом и активными звукоснимателями. Продавец: Рок-Шоп.',
    image: '/images/electric_guitar.jpg',
    rating: 4.8, sellerRating: 4.7,
    specs: { 'Тип': 'Электрогитара', 'Материал корпуса': 'Липа', 'Форма корпуса': 'Суперстрат', 'Верхняя дека': '—', 'Гриф': 'Клён', 'Количество струн': '6' }
  },
  {
    id: 107, name: 'Усилитель Marshall DSL40', model: 'Marshall DSL40', seller: 'Гитарный Дом', price: 69900, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 40 Вт с двумя каналами. Продавец: Гитарный Дом.',
    image: '/images/amp.jpg',
    rating: 4.7, sellerRating: 4.6,
    specs: { 'Тип': 'Ламповый комбо', 'Мощность': '40 Вт', 'Динамики': '1x12"', 'Каналы': '2', 'Вес': '22 кг' }
  },
  {
    id: 108, name: 'Усилитель Marshall DSL40', model: 'Marshall DSL40', seller: 'Аккорд', price: 77900, category: 'Усилители', categorySlug: 'amps',
    description: 'Ламповый комбо 40 Вт с двумя каналами. Продавец: Аккорд.',
    image: '/images/amp.jpg',
    rating: 4.8, sellerRating: 4.5,
    specs: { 'Тип': 'Ламповый комбо', 'Мощность': '40 Вт', 'Динамики': '1x12"', 'Каналы': '2', 'Вес': '22 кг' }
  },
  {
    id: 109, name: 'Shure SM58', model: 'Shure SM58', seller: 'Мьюзик Стор', price: 11900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический вокальный микрофон, эталон сцены. Продавец: Мьюзик Стор.',
    image: '/images/mic.jpg',
    rating: 4.8, sellerRating: 4.8,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.298 кг', 'Разъем': 'XLR' }
  },
  {
    id: 110, name: 'Shure SM58', model: 'Shure SM58', seller: 'Рок-Шоп', price: 13900, category: 'Микрофоны', categorySlug: 'microphones',
    description: 'Динамический вокальный микрофон, эталон сцены. Продавец: Рок-Шоп.',
    image: '/images/mic.jpg',
    rating: 4.9, sellerRating: 4.7,
    specs: { 'Тип': 'Динамический', 'Направленность': 'Кардиоида', 'Вес': '0.298 кг', 'Разъем': 'XLR' }
  },
]