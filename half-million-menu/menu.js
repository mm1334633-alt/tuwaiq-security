/* بيانات المنيو: عدّل الأسعار والأصناف من هنا فقط.
   sizes: [اسم الحجم, السعر بالريال, السعرات أو null]. السعر null يظهر "السعر في الفرع".
   layers: مكوّنات الكوب [الاسم, اللون, النسبة]، نسب تقريبية توضيحية.
   الصورة والمقطع: assets/p/<id>.jpg و assets/p/<id>.mp4
   half: معرّف الصنف المقترح "نصّه الثاني". */
const ESP = '#3b1d10', MILK = '#f3e4cf', FOAM = '#fffaf0', COF = '#4a2413', WATER = '#6b3a1e';

const SECTIONS = [
  { id: 'hot', tab: 'حارة', title: 'القهوة الحارة', text: 'الكلاسيكيات اللي تعرفها، من شوت مركّز إلى كوب يمشي معك المشوار.', bg: '#d4b38b', ink: '#2b170c', video: 'assets/pour.mp4', img: 'assets/pour.jpg' },
  { id: 'drip', tab: 'مقطّرة', title: 'القهوة المقطّرة', text: 'محاصيل مختصة إثيوبية وبرازيلية من محمصة هاف مليون. بنفس السعر، ثابت ما تغيّر.', bg: '#7d181e', ink: '#fff3e4', img: 'assets/hot.jpg' },
  { id: 'iced', tab: 'باردة', title: 'القهوة الباردة', text: 'نفس الشوت، بس على ثلج.', bg: '#2f62a3', ink: '#ffffff', img: 'assets/iced.jpg' },
  { id: 'fresh', tab: 'ماتشا وآيس تي', title: 'ماتشا وآيس تي', text: 'بدون قهوة: ماتشا وفواكه وشاي مثلّج.', bg: '#f4bf50', ink: '#3a1d08', img: 'assets/fresh.jpg' },
  { id: 'sweets', tab: 'الحلا', title: 'الحلا', text: 'النص الثاني لأي كوب.', bg: '#38253b', ink: '#fdeee6', img: 'assets/sweets.jpg' },
  { id: 'ice', tab: 'آيسكريم', title: 'الآيسكريم', text: 'فانيلا أصيلة، وورد من الطائف.', bg: '#99c7ba', ink: '#15302a', img: 'assets/ice.jpg' },
  { id: 'share', tab: 'للمشاركة', title: 'بوكسات المشاركة', text: 'الجمعة عليك؟ بوكس واحد يكفي الكل، وبعدها اقسموا الحساب.', bg: '#0f1626', ink: '#e9f4ff', img: 'assets/share.jpg' },
];

const oz = (a, b) => [`${a} أونصة`, ...b];
const ITEMS = [
  { id: 'signature', s: 'hot', n: 'هاف مليون سيغنتشر', d: 'الكوب اللي يحمل اسم المحل.', sizes: [oz(9, [15, null]), oz(12, [18, null])], layers: [['إسبريسو', ESP, .24], ['خلطة السيغنتشر', '#d9ad78', .58], ['رغوة', FOAM, .18]], mood: ['milky', 'sweet'], half: 'cookies' },
  { id: 'latte', s: 'hot', n: 'لاتيه', d: 'شوت إسبريسو وحليب كثير ورغوة خفيفة.', sizes: [oz(9, [13, 105]), oz(12, [16, 140])], layers: [['إسبريسو', ESP, .22], ['حليب', MILK, .62], ['رغوة', FOAM, .16]], mood: ['milky', 'light'], half: 'caramelbites' },
  { id: 'cappuccino', s: 'hot', n: 'كابتشينو', d: 'رغوة أكثر، وحليب أقل.', sizes: [oz(9, [13, 105]), oz(12, [15, 140])], layers: [['إسبريسو', ESP, .28], ['حليب', MILK, .36], ['رغوة', FOAM, .36]], mood: ['milky', 'light'], half: 'brownies' },
  { id: 'flatwhite', s: 'hot', n: 'فلات وايت', d: 'قوام مخملي، وطعم القهوة قدّام.', sizes: [['حجم واحد', 13, 100]], layers: [['إسبريسو', ESP, .36], ['حليب', MILK, .5], ['رغوة', FOAM, .14]], mood: ['milky', 'strong', 'light'], half: 'tiramisu' },
  { id: 'cortado', s: 'hot', n: 'كورتادو', d: 'قهوة وحليب، نص ونص.', sizes: [['حجم واحد', 13, 30]], layers: [['إسبريسو', ESP, .5], ['حليب', MILK, .5]], mood: ['strong', 'light'], half: 'cookies' },
  { id: 'piccolo', s: 'hot', n: 'بيكولو', d: 'لاتيه صغير بنكهة مركّزة.', sizes: [['حجم واحد', 13, 35]], layers: [['إسبريسو', ESP, .4], ['حليب', MILK, .44], ['رغوة', FOAM, .16]], mood: ['strong', 'light'], half: 'caramelbites' },
  { id: 'espresso', s: 'hot', n: 'إسبريسو', d: 'القهوة على حقيقتها.', sizes: [['شوت', 11, null]], layers: [['إسبريسو', ESP, .82], ['كريما', '#c98a4b', .18]], mood: ['strong'], half: 'brownies' },
  { id: 'americano', s: 'hot', n: 'أمريكانو', d: 'إسبريسو وماء حار، بلا حليب.', sizes: [oz(9, [13, null]), oz(12, [15, null])], layers: [['ماء حار', WATER, .68], ['إسبريسو', ESP, .32]], mood: ['strong'], half: 'datepudding' },
  { id: 'hotchoc', s: 'hot', n: 'هوت شوكلت', d: 'لمن مزاجه حلا أكثر من قهوة.', sizes: [oz(9, [19, null]), oz(12, [22, null])], layers: [['شوكولاتة', '#4b2415', .42], ['حليب', '#b98563', .42], ['رغوة', FOAM, .16]], mood: ['sweet', 'milky'], half: 'hotcookie' },

  { id: 'dripbr', s: 'drip', n: 'مقطّرة برازيلية', d: 'محصول برازيلي مختص، حارة.', sizes: [oz(12, [10, null]), oz(16, [13, null])], layers: [['قهوة برازيلية مقطّرة', COF, 1]], mood: ['strong'], half: 'cookies' },
  { id: 'dripet', s: 'drip', n: 'مقطّرة إثيوبية', d: 'محصول إثيوبي مختص، حارة.', sizes: [oz(12, [12, null]), oz(16, [15, null])], layers: [['قهوة إثيوبية مقطّرة', '#5c2a16', 1]], mood: ['strong'], half: 'cheesecake' },
  { id: 'coldbr', s: 'drip', n: 'مقطّرة برازيلية باردة', d: 'نفس المحصول على ثلج.', sizes: [oz(12, [10, null]), oz(16, [13, null])], layers: [['قهوة برازيلية وثلج', '#54270f', 1]], mood: ['strong', 'fresh'], half: 'brownies' },
  { id: 'coldet', s: 'drip', n: 'مقطّرة إثيوبية باردة', d: 'محصول إثيوبي مختص على ثلج.', sizes: [oz(12, [12, null]), oz(16, [15, null])], layers: [['قهوة إثيوبية وثلج', '#73351a', 1]], mood: ['strong', 'fresh'], half: 'cheesecake' },
  { id: 'coldbrew', s: 'drip', n: 'كولد برو', d: 'قارورة جاهزة تاخذها معك.', sizes: [['قارورة', 17, null]], mood: ['strong', 'fresh'], half: 'datepudding' },

  { id: 'isignature', s: 'iced', n: 'آيس سيغنتشر', d: 'سيغنتشر هاف مليون على ثلج.', sizes: [oz(12, [17, 135]), oz(16, [21, 180])], layers: [['خلطة السيغنتشر', '#e3bd8d', .62], ['إسبريسو', ESP, .38]], mood: ['milky', 'sweet', 'fresh'], half: 'cookies' },
  { id: 'cereal', s: 'iced', n: 'سيريال لاتيه', d: 'طعم حليب السيريال، ومعه قهوتك.', sizes: [oz(12, [19, 217]), oz(16, [23, 290])], layers: [['حليب بالسيريال', '#f1d6a6', .66], ['إسبريسو', ESP, .34]], mood: ['milky', 'sweet', 'fresh'], half: 'brownies' },
  { id: 'ilatte', s: 'iced', n: 'آيس لاتيه', d: 'حليب بارد وثلج وشوت فوقه.', sizes: [oz(12, [15, 105]), oz(16, [19, 140])], layers: [['حليب بارد', MILK, .64], ['إسبريسو', ESP, .36]], mood: ['milky', 'fresh', 'light'], half: 'caramelbites' },
  { id: 'iamericano', s: 'iced', n: 'آيس أمريكانو', d: 'إسبريسو وماء بارد وثلج.', sizes: [oz(12, [15, null]), oz(16, [19, null])], layers: [['ماء بارد', '#9a5427', .55], ['إسبريسو', ESP, .45]], mood: ['strong', 'fresh'], half: 'tiramisu' },
  { id: 'fredo', s: 'iced', n: 'إسبريسو فريدو', d: 'إسبريسو بارد من محصول إثيوبي مختص.', sizes: [oz(12, [15, null])], layers: [['إسبريسو وثلج', ESP, .72], ['رغوة القهوة', '#c99258', .28]], mood: ['strong', 'fresh'], half: 'cookies' },

  { id: 'strawberry', s: 'fresh', n: 'ماتشا فراولة', d: 'ماتشا غنية وفراولة منعشة في مزيج متوازن.', sizes: [oz(12, [19, null]), oz(16, [23, null])], mood: ['sweet', 'milky', 'fresh'], half: 'cheesecake' },
  { id: 'imatcha', s: 'fresh', n: 'آيس ماتشا لاتيه', d: 'ماتشا وحليب بارد وثلج.', sizes: [oz(12, [19, null]), oz(16, [23, null])], layers: [['حليب بارد', '#f4efdc', .56], ['ماتشا', '#8fae3c', .44]], mood: ['milky', 'fresh'], half: 'cookies' },
  { id: 'passion', s: 'fresh', n: 'آيس تي باشن فروت', d: 'باشن فروت مع شاي أخضر بالنعناع.', sizes: [oz(9, [17, null]), oz(12, [21, null])], mood: ['fresh', 'sweet'], half: 'cheesecake' },
  { id: 'hibiscus', s: 'fresh', n: 'آيس كركديه', d: 'كركديه مثلّج بلونه الأحمر.', sizes: [oz(9, [17, null]), oz(12, [21, null])], layers: [['كركديه وثلج', '#b3163a', 1]], mood: ['fresh'], half: 'datepudding' },
  { id: 'loomi', s: 'fresh', n: 'آيسد تي لومي', d: 'أُطلق في فروع الشرقية لموسم اللومي الحساوي.', sizes: [['موسمي', null, null]], layers: [['شاي مثلّج باللومي', '#c9a53a', 1]], mood: ['fresh'], half: 'caramelbites' },

  { id: 'cheesecake', s: 'sweets', n: 'تشيز كيك بلوبيري', d: 'توت أزرق وتشيز وبسكويت، كلٌّ في جهته.', sizes: [['قطعة', 22, 443]], mood: ['sweet'], half: 'dripet' },
  { id: 'hotcookie', s: 'sweets', n: 'هوت كوكيز مع آيسكريم', d: 'حار من تحت، وبارد من فوق.', sizes: [['طبق', 21, null]], mood: ['sweet'], half: 'americano' },
  { id: 'tiramisu', s: 'sweets', n: 'تيراميسو بيكان', d: 'تيراميسو بلمسة بيكان.', sizes: [['كوب', 17, 480]], mood: ['sweet'], half: 'flatwhite' },
  { id: 'datepudding', s: 'sweets', n: 'بودينق التمر', d: 'من موسم التمور في القصيم.', sizes: [['كوب', 19, 480]], mood: ['sweet'], half: 'dripbr' },
  { id: 'chocpudding', s: 'sweets', n: 'بودينق الشوكولاتة', d: 'شوكولاتة بالملعقة.', sizes: [['كوب', 17, null]], mood: ['sweet'], half: 'latte' },
  { id: 'brownies', s: 'sweets', n: 'براونيز', d: 'مربّع شوكولاتة كثيف.', sizes: [['قطعة', 15, 313]], mood: ['sweet'], half: 'espresso' },
  { id: 'caramelbites', s: 'sweets', n: 'كراميل بايتس', d: 'لقمات كراميل صغيرة.', sizes: [['حصّة', 15, 260]], mood: ['sweet'], half: 'cortado' },
  { id: 'cookies', s: 'sweets', n: 'كوكيز', d: 'تنقسم بالنص بدون زعل.', sizes: [['حبّة', 13, 230]], mood: ['sweet'], half: 'signature' },

  { id: 'vanilla', s: 'ice', n: 'فانيلا كوكيز', d: 'فانيلا أصيلة مع قطع الكوكيز، في كل الفروع.', sizes: [['كوب', null, null]], mood: ['sweet', 'fresh'], half: 'espresso' },
  { id: 'taif', s: 'ice', n: 'الورد الطائفي', d: 'نكهة الورد الطائفي في آيسكريم كريمي.', sizes: [['كوب', null, null]], mood: ['sweet', 'fresh'], half: 'dripet' },

  { id: 'bmix', s: 'share', n: 'بوكس القهوة المشكّل', d: 'لجمعة كل واحد فيها له ذوق.', sizes: [['بوكس', 145, null]], mood: [], half: 'cookies' },
  { id: 'bmatcha', s: 'share', n: 'بوكس ماتشا لاتيه', d: 'للي ما يشربون قهوة.', sizes: [['بوكس', 125, null]], mood: ['milky', 'fresh'], half: 'cheesecake' },
  { id: 'bchoc', s: 'share', n: 'بوكس هوت شوكلت', d: 'دفا الكشتة والبر.', sizes: [['1.4 لتر', 95, null]], mood: ['sweet', 'milky'], half: 'hotcookie' },
  { id: 'bcold', s: 'share', n: 'بوكس كولد برو', d: 'كولد برو يكفي المجلس.', sizes: [['بوكس', 95, null]], mood: ['strong', 'fresh'], half: 'brownies' },
  { id: 'bcet', s: 'share', n: 'مقطّرة إثيوبية باردة', d: 'بوكس محصول إثيوبي بارد.', sizes: [['6 أكواب', 59, null]], mood: ['strong', 'fresh'], half: 'cheesecake' },
  { id: 'bcbr', s: 'share', n: 'مقطّرة برازيلية باردة', d: 'بوكس محصول برازيلي بارد.', sizes: [['6 أكواب', 55, null]], mood: ['strong', 'fresh'], half: 'caramelbites' },
  { id: 'bhet', s: 'share', n: 'مقطّرة إثيوبية حارة', d: 'بوكس محصول إثيوبي حار.', sizes: [['بوكس', 49, null]], mood: ['strong'], half: 'datepudding' },
  { id: 'bhbr', s: 'share', n: 'مقطّرة برازيلية حارة', d: 'بوكس محصول برازيلي حار.', sizes: [['بوكس', 45, null]], mood: ['strong'], half: 'cookies' },
];

const MOODS = [
  ['strong', 'أبيها مركّزة'], ['milky', 'ناعمة بالحليب'], ['fresh', 'شي منعش'], ['sweet', 'مزاجي حلا'], ['light', 'خفيفة السعرات'],
];
