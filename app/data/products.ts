export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  discount?: number
  category: string
  categorySlug: string
  description: string
}

export const products: Product[] = [

  { id: 1, name: 'Гитара Fender Stratocaster', price: 89900, oldPrice: 109900, discount: 18, category: 'Гитары', categorySlug: 'guitars', description: 'Легендарная электрогитара с корпусом из ольхи и звукоснимателями SSS.' },
  { id: 2, name: 'Гитара Yamaha F310', price: 12900, category: 'Гитары', categorySlug: 'guitars', description: 'Акустическая гитара с грифом из нато. Классика для начинающих.' },
  { id: 3, name: 'Гитара Ibanez RG550', price: 74900, oldPrice: 84900, discount: 12, category: 'Гитары', categorySlug: 'guitars', description: 'Суперстрат с флойдом и активными звукоснимателями.' },
  { id: 4, name: 'Гитара Gibson Les Paul Standard', price: 249000, category: 'Гитары', categorySlug: 'guitars', description: 'Канонический Les Paul с корпусом из махагони и кленовым топом.' },
  { id: 5, name: 'Гитара Epiphone SG Special', price: 39900, oldPrice: 45900, discount: 13, category: 'Гитары', categorySlug: 'guitars', description: 'Доступная SG с двумя хамбакерами и тонким грифом.' },
  { id: 6, name: 'Гитара Squier Affinity Tele', price: 32900, category: 'Гитары', categorySlug: 'guitars', description: 'Бюджетный Telecaster для начинающих.' },
  { id: 7, name: 'Гитара Taylor 214ce', price: 99900, oldPrice: 119900, discount: 17, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с корпусом Grand Auditorium и встроенным преампом.' },
  { id: 8, name: 'Гитара Martin D-28', price: 329000, category: 'Гитары', categorySlug: 'guitars', description: 'Легендарная акустика с корпусом дредноут из массива ели.' },
  { id: 9, name: 'Гитара Guild D-140', price: 89900, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с массивом ели и корпусом дредноут.' },
  { id: 10, name: 'Гитара Crafter MD-60', price: 29900, oldPrice: 34900, discount: 14, category: 'Гитары', categorySlug: 'guitars', description: 'Корейская акустика с ярким звучанием.' },
  { id: 11, name: 'Гитара PRS SE Angelus', price: 84900, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с корпусом cutaway и пьезо-датчиком.' },
  { id: 12, name: 'Гитара Ovation Celebrity', price: 59900, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с композитным корпусом и характерным звуком.' },
  { id: 13, name: 'Гитара Takamine GD30', price: 45900, category: 'Гитары', categorySlug: 'guitars', description: 'Дредноут с массивом ели и махагониевыми обечайками.' },
  { id: 14, name: 'Гитара Alvarez AD60', price: 39900, oldPrice: 44900, discount: 11, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с корпусом дредноут и тёплым звуком.' },
  { id: 15, name: 'Гитара Seagull S6', price: 52900, category: 'Гитары', categorySlug: 'guitars', description: 'Канадская акустика с грифом из кедра.' },
  { id: 16, name: 'Гитара Breedlove Discovery', price: 44900, category: 'Гитары', categorySlug: 'guitars', description: 'Акустика с корпусом Concert и яркой серединой.' },


  { id: 17, name: 'Fender Telecaster Player', price: 99900, category: 'Электрогитары', categorySlug: 'electric', description: 'Простая и надёжная электрогитара с twang-звуком.' },
  { id: 18, name: 'Jackson Dinky JS22', price: 42900, oldPrice: 49900, discount: 14, category: 'Электрогитары', categorySlug: 'electric', description: 'Металлическая электрогитара с двумя хамбакерами.' },
  { id: 19, name: 'PRS SE Custom 24', price: 119900, category: 'Электрогитары', categorySlug: 'electric', description: 'Универсальная гитара с отсечкой катушек.' },
  { id: 20, name: 'Gibson SG Standard', price: 199000, oldPrice: 229000, discount: 13, category: 'Электрогитары', categorySlug: 'electric', description: 'Классическая SG с двумя хамбакерами.' },
  { id: 21, name: 'Fender Jazzmaster American Pro', price: 219000, category: 'Электрогитары', categorySlug: 'electric', description: 'Оффсет с двумя мыльными катушками.' },
  { id: 22, name: 'Ibanez AZ2204', price: 149000, category: 'Электрогитары', categorySlug: 'electric', description: 'Универсальная гитара с HSS и переключателем Alter.' },
  { id: 23, name: 'ESP LTD EC-1000', price: 89900, oldPrice: 99900, discount: 10, category: 'Электрогитары', categorySlug: 'electric', description: 'Single-cut с активными EMG.' },
  { id: 24, name: 'Schecter Omen Extreme-6', price: 59900, category: 'Электрогитары', categorySlug: 'electric', description: 'Металлическая гитара с флойдом.' },
  { id: 25, name: 'Charvel Pro-Mod DK24', price: 109900, category: 'Электрогитары', categorySlug: 'electric', description: 'Суперстрат с флойдом и хамбакером.' },
  { id: 26, name: 'Epiphone Les Paul Standard', price: 59900, oldPrice: 69900, discount: 14, category: 'Электрогитары', categorySlug: 'electric', description: 'Доступный Les Paul с двумя хамбакерами.' },
  { id: 27, name: 'Squier Classic Vibe 50s Strat', price: 49900, category: 'Электрогитары', categorySlug: 'electric', description: 'Винтажный Stratocaster с SSS.' },
  { id: 28, name: 'Gretsch G2622 Streamliner', price: 64900, category: 'Электрогитары', categorySlug: 'electric', description: 'Полуакустическая гитара с двумя хамбакерами.' },
  { id: 29, name: 'Fender Mustang American Performer', price: 139900, oldPrice: 159900, discount: 13, category: 'Электрогитары', categorySlug: 'electric', description: 'Короткомензурная гитара с двумя синглами.' },
  { id: 30, name: 'Gibson Explorer', price: 239000, category: 'Электрогитары', categorySlug: 'electric', description: 'Эксплорер с двумя хамбакерами.' },
  { id: 31, name: 'Jackson Soloist SL2', price: 189000, category: 'Электрогитары', categorySlug: 'electric', description: 'Neck-through суперстрат с флойдом.' },
  { id: 32, name: 'Ibanez JEM Jr', price: 69900, oldPrice: 79900, discount: 13, category: 'Электрогитары', categorySlug: 'electric', description: 'Подпись Стива Вая, бюджетная версия.' },
  { id: 33, name: 'PRS SE Mark Holcomb', price: 109900, category: 'Электрогитары', categorySlug: 'electric', description: 'Семиструнная гитара с хамбакерами.' },
  { id: 34, name: 'ESP Horizon NT-II', price: 259000, category: 'Электрогитары', categorySlug: 'electric', description: 'Neck-through суперстрат для металла.' },
  { id: 35, name: 'Charvel So-Cal Style 1', price: 129900, category: 'Электрогитары', categorySlug: 'electric', description: 'Суперстрат с хамбакером и двумя синглами.' },
  { id: 36, name: 'Fender American Ultra Strat', price: 249000, oldPrice: 289000, discount: 14, category: 'Электрогитары', categorySlug: 'electric', description: 'Топовый Stratocaster с Noiseless.' },
  { id: 37, name: 'Gibson Flying V', price: 219000, category: 'Электрогитары', categorySlug: 'electric', description: 'Легендарная Flying V с двумя хамбакерами.' },


  { id: 38, name: 'Усилитель Marshall DSL40', price: 74900, oldPrice: 89900, discount: 17, category: 'Усилители', categorySlug: 'amps', description: 'Ламповый комбо 40 Вт с двумя каналами.' },
  { id: 39, name: 'Fender Blues Junior IV', price: 89900, category: 'Усилители', categorySlug: 'amps', description: 'Ламповый комбо 15 Вт, чистый звук.' },
  { id: 40, name: 'Vox VX15-GT', price: 19900, oldPrice: 24900, discount: 20, category: 'Усилители', categorySlug: 'amps', description: 'Моделирующий усилитель с 11 пресетами.' },
  { id: 41, name: 'Blackstar HT-5R', price: 49900, category: 'Усилители', categorySlug: 'amps', description: 'Ламповый комбо 5 Вт с реверберацией.' },
  { id: 42, name: 'Orange Crush 35RT', price: 32900, oldPrice: 37900, discount: 13, category: 'Усилители', categorySlug: 'amps', description: 'Транзисторный комбо 35 Вт с ревербом.' },
  { id: 43, name: 'Marshall Code 50', price: 34900, category: 'Усилители', categorySlug: 'amps', description: 'Цифровой усилитель с 100 пресетами.' },
  { id: 44, name: 'Fender Champion 40', price: 27900, category: 'Усилители', categorySlug: 'amps', description: 'Транзисторный комбо 40 Вт с эффектами.' },
  { id: 45, name: 'Boss Katana 50 MkII', price: 32900, oldPrice: 37900, discount: 13, category: 'Усилители', categorySlug: 'amps', description: 'Моделирующий усилитель с 5 режимами.' },
  { id: 46, name: 'Peavey Vypyr X1', price: 22900, category: 'Усилители', categorySlug: 'amps', description: 'Моделирующий усилитель с эффектами.' },
  { id: 47, name: 'Line 6 Spider V 20', price: 18900, category: 'Усилители', categorySlug: 'amps', description: 'Компактный моделирующий усилитель.' },
  { id: 48, name: 'Hughes & Kettner Tubemeister 18', price: 79900, category: 'Усилители', categorySlug: 'amps', description: 'Ламповый комбо 18 Вт с аттенюатором.' },
  { id: 49, name: 'Mesa/Boogie Mark Five:25', price: 229000, oldPrice: 259000, discount: 12, category: 'Усилители', categorySlug: 'amps', description: 'Легендарный ламповый усилитель с двумя каналами.' },


  { id: 50, name: 'Behringer B112D', price: 32990, oldPrice: 39900, discount: 17, category: 'Акустика', categorySlug: 'acoustic-systems', description: 'Активная акустика 1000 Вт с 12" динамиком.' },
  { id: 51, name: 'JBL EON615', price: 55900, category: 'Акустика', categorySlug: 'acoustic-systems', description: 'Портативная активная акустика 1000 Вт.' },
  { id: 52, name: 'Electro-Voice ZLX-12P', price: 62900, oldPrice: 72900, discount: 14, category: 'Акустика', categorySlug: 'acoustic-systems', description: 'Активная акустика 1000 Вт с DSP.' },

  
  { id: 53, name: 'Цифровое пианино Yamaha P-125', price: 64900, oldPrice: 72900, discount: 11, category: 'Пианино', categorySlug: 'pianos', description: 'Компактное пианино с молоточковой механикой.' },


  { id: 54, name: 'Roland JD-Xi', price: 54900, oldPrice: 62900, discount: 13, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналогово-цифровой синтезатор с вокодером.' },
  { id: 55, name: 'Korg Minilogue XD', price: 74900, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналоговый полифонический синтезатор.' },
  { id: 56, name: 'Arturia MicroFreak', price: 34900, oldPrice: 39900, discount: 13, category: 'Синтезаторы', categorySlug: 'synths', description: 'Гибридный синтезатор с цифровыми осцилляторами.' },
  { id: 57, name: 'Moog Subsequent 37', price: 199000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналоговый монофонический синтезатор.' },
  { id: 58, name: 'Novation Bass Station II', price: 49900, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналоговый монофонический синтезатор.' },
  { id: 59, name: 'Dave Smith Prophet Rev2', price: 249000, oldPrice: 289000, discount: 14, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналоговый полифонический синтезатор.' },
  { id: 60, name: 'Roland Jupiter-Xm', price: 189000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Цифровой синтезатор с моделями классики.' },
  { id: 61, name: 'Korg Volca Sample 2', price: 17900, category: 'Синтезаторы', categorySlug: 'synths', description: 'Компактный сэмплер с секвенсором.' },
  { id: 62, name: 'Teenage Engineering OP-1', price: 349000, oldPrice: 399000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths', description: 'Портативная студия с синтезом и сэмплами.' },
  { id: 63, name: 'Elektron Digitone', price: 129000, category: 'Синтезаторы', categorySlug: 'synths', description: 'FM-синтезатор с секвенсором.' },
  { id: 64, name: 'Novation Peak', price: 169000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Гибридный полифонический синтезатор.' },
  { id: 65, name: 'Moog Mother-32', price: 89900, oldPrice: 99900, discount: 10, category: 'Синтезаторы', categorySlug: 'synths', description: 'Полумодульный аналоговый синтезатор.' },
  { id: 66, name: 'Behringer Neutron', price: 39900, category: 'Синтезаторы', categorySlug: 'synths', description: 'Полумодульный аналоговый синтезатор.' },
  { id: 67, name: 'Korg Wavestate', price: 119000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Цифровой синтезатор с wave sequencing.' },
  { id: 68, name: 'Roland Fantom-0', price: 219000, oldPrice: 249000, discount: 12, category: 'Синтезаторы', categorySlug: 'synths', description: 'Рабочая станция с синтезом и сэмплами.' },
  { id: 69, name: 'Yamaha MODX6', price: 159000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Синтезатор с FM-X и AWM2.' },
  { id: 70, name: 'Nord Stage 3', price: 449000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Сценическое пианино с синтезом.' },
  { id: 71, name: 'Access Virus TI2', price: 329000, oldPrice: 379000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths', description: 'Легендарный виртуально-аналоговый синтезатор.' },
  { id: 72, name: 'Waldorf Blofeld', price: 79900, category: 'Синтезаторы', categorySlug: 'synths', description: 'Цифровой синтезатор с wavetable.' },
  { id: 73, name: 'Clavia Nord Lead A1', price: 219000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Виртуально-аналоговый синтезатор.' },
  { id: 74, name: 'Sequential Take 5', price: 179000, category: 'Синтезаторы', categorySlug: 'synths', description: 'Аналоговый полифонический синтезатор.' },
  { id: 75, name: 'ASM Hydrasynth', price: 139000, oldPrice: 159000, discount: 13, category: 'Синтезаторы', categorySlug: 'synths', description: 'Цифровой синтезатор с wave morphing.' },


  { id: 76, name: 'Shure SM58', price: 12900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический вокальный микрофон, эталон сцены.' },
  { id: 77, name: 'Audio-Technica AT2020', price: 14900, oldPrice: 17900, discount: 17, category: 'Микрофоны', categorySlug: 'microphones', description: 'Конденсаторный студийный микрофон.' },
  { id: 78, name: 'Rode NT1-A', price: 28900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Студийный конденсаторный микрофон.' },
  { id: 79, name: 'Shure SM7B', price: 49900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический микрофон для подкастов.' },
  { id: 80, name: 'AKG C214', price: 39900, oldPrice: 44900, discount: 11, category: 'Микрофоны', categorySlug: 'microphones', description: 'Конденсаторный микрофон с большой диафрагмой.' },
  { id: 81, name: 'Neumann TLM 103', price: 139000, category: 'Микрофоны', categorySlug: 'microphones', description: 'Студийный конденсаторный микрофон премиум.' },
  { id: 82, name: 'Sennheiser MK4', price: 44900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Конденсаторный микрофон для студии.' },
  { id: 83, name: 'Rode PodMic', price: 12900, oldPrice: 14900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический микрофон для подкастов.' },
  { id: 84, name: 'Blue Yeti', price: 17900, category: 'Микрофоны', categorySlug: 'microphones', description: 'USB-микрофон для стримов и подкастов.' },
  { id: 85, name: 'Shure MV7', price: 29900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Гибридный USB/XLR микрофон.' },
  { id: 86, name: 'Rode NT-USB', price: 19900, oldPrice: 22900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones', description: 'USB-микрофон для студии.' },
  { id: 87, name: 'Audio-Technica AT2035', price: 19900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Конденсаторный микрофон с кардиоидой.' },
  { id: 88, name: 'AKG P120', price: 9900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Бюджетный конденсаторный микрофон.' },
  { id: 89, name: 'MXL 770', price: 8900, oldPrice: 10900, discount: 18, category: 'Микрофоны', categorySlug: 'microphones', description: 'Конденсаторный микрофон для записи вокала.' },
  { id: 90, name: 'Behringer SL 84C', price: 2900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Бюджетный динамический микрофон.' },
  { id: 91, name: 'Samson Q2U', price: 6900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический USB/XLR микрофон.' },
  { id: 92, name: 'HyperX QuadCast S', price: 17900, oldPrice: 19900, discount: 10, category: 'Микрофоны', categorySlug: 'microphones', description: 'USB-микрофон с RGB-подсветкой.' },
  { id: 93, name: 'Elgato Wave:3', price: 16900, category: 'Микрофоны', categorySlug: 'microphones', description: 'USB-микрофон для стримов.' },
  { id: 94, name: 'Rode Wireless GO II', price: 34900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Беспроводная микрофонная система.' },
  { id: 95, name: 'DJI Mic', price: 32900, oldPrice: 37900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones', description: 'Беспроводная система для съёмки.' },
  { id: 96, name: 'Sennheiser EW 100 G4', price: 79900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Профессиональная радиосистема.' },
  { id: 97, name: 'Shure Beta 58A', price: 22900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический вокальный микрофон с суперкардиоидой.' },
  { id: 98, name: 'Audix OM2', price: 12900, oldPrice: 14900, discount: 13, category: 'Микрофоны', categorySlug: 'microphones', description: 'Динамический вокальный микрофон.' },
  { id: 99, name: 'Electro-Voice RE20', price: 59900, category: 'Микрофоны', categorySlug: 'microphones', description: 'Легендарный динамический микрофон для вещания.' },


  { id: 100, name: 'Shure BLX24/SM58', price: 45900, oldPrice: 52900, discount: 13, category: 'Радиосистемы', categorySlug: 'radios', description: 'Вокальная радиосистема с ручным передатчиком SM58.' },
]