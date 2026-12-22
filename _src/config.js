/* ============================================================
   ⚙️  CONFIG — عدّل البيانات هنا فقط (بدون برمجة)
   ============================================================
   - الصور: حط رابط الصورة (https://...) أو مسار ملف بجانب index.html مثل "images/kitchen-1.jpg"
   - أي صورة فاضية "" بيظهر مكانها خلفية خشب مؤقتة
   ============================================================ */
const CONFIG = {
  contact: {
    whatsapp: "201111262632",          // دولي بدون + أو أصفار
    phone: "+201111262632",
    second_phone_display: "01103355875",
    second_phone_tel: "+201103355875",
    second_phone_whatsapp: "201103355875",
    email: "abdelrahman.furniture.eg@gmail.com",
    instagram: "https://www.instagram.com/a.bakr.furniture/",
    facebook: "https://www.facebook.com/people/Abdelrahman-Bakr-Furniture/61572238992202/",
    tiktok: "",                       // ضيف لينك التيك توك هنا — فاضي = مش بيظهر
    // مقر الشركة
    address_ar: "المقطم، شارع 9 بجوار الركن الرياضي، المول الجديد رقم 7971",
    address_en: "Mokattam, Street 9 next to Al-Rokn Al-Riyadi, New Mall No. 7971, Cairo",
    maps_url: "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%85%D9%82%D8%B7%D9%85%20%D8%B4%D8%A7%D8%B1%D8%B9%209%20%D8%A8%D8%AC%D9%88%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B1%D9%83%D9%86%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D9%8A%20%D8%A7%D9%84%D9%85%D9%88%D9%84%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%207971%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9",
    // المصنع
    factory_address_ar: "القناطر الخيرية، طريق أشمون – المنوفية",
    factory_address_en: "El Qanater El Khayreya, Ashmoun Road – Menoufia",
    factory_maps_url: "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%82%D9%86%D8%A7%D8%B7%D8%B1%20%D8%A7%D9%84%D8%AE%D9%8A%D8%B1%D9%8A%D8%A9%20%D8%B7%D8%B1%D9%8A%D9%82%20%D8%A3%D8%B4%D9%85%D9%88%D9%86%20%D8%A7%D9%84%D9%85%D9%86%D9%88%D9%81%D9%8A%D8%A9",
    hours_ar: "السبت – الخميس، 10 ص – 8 م",
    hours_en: "Sat – Thu, 10 AM – 8 PM",
  },

  logo: "",          // مسار اللوجو الرسمي للخلفيات الفاتحة مثل "images/logo.svg" — فاضي = اسم مكتوب
  logoLight: "",     // نسخة اللوجو للخلفيات الغامقة
  heroMedia: "images/master-wave-headboard-1-403ab9fca7.webp",
  // صور الواجهة المتغيرة (بتتبدل كل 5 ثواني) — لو فاضية هيستخدم heroMedia
  // قبل وبعد — نفس الزاوية: { before: "images/..", after: "images/..", title_ar: "", title_en: "" } — السكشن بيظهر أول ما تضيف صور
  beforeAfter: [],
  heroSlides: ["images/reception-arch-wall-1-52d6b67a79.webp", "images/kitchen-green-walnut-1-e1b9a2fc58.webp", "images/master-wave-headboard-1-403ab9fca7.webp", "images/dining-glass-walnut-1-d5038aa678.webp", "images/kitchen-white-fluted-2-f8147ff73a.webp", "images/kids-triple-beds-1-5084746e07.webp", "images/reception-curved-1-d004ea8841.webp"],     // صورة أو فيديو MP4 للواجهة الرئيسية
  aboutImage: "images/reception-l-sofa-1-c21bd2c4e1.webp",

  /* الفيديوهات — مسار الفيديو (mp4) + صورة الغلاف + عنوان ووصف قصير. لو فاضي، السكشن مش بيظهر */
  videos: [],

  /* فيديو المصنع — بيظهر في صفحة المصنع بس. لو فاضي، السكشن مش بيظهر */
  factoryVideo: { src: "videos/factory-tour-1080.mp4", poster: "videos/factory-tour-poster.webp" }, // مؤقتًا: السكشن بيظهر أول ما ملف الفيديو يتحط في videos/

  // ترتيب التصنيفات حسب الأهمية (أول 3 بيظهروا في الواجهة الرئيسية)
  categoryOrder: ["kitchens", "dressing-rooms", "master-bedrooms", "dining-rooms", "living-rooms", "sofas", "kids-bedrooms", "tv-units", "offices", "custom-furniture"],

  // صور تصنيفات الأثاث (حسب الـ slug)
  categoryCovers: {
    "master-bedrooms": "images/master-wave-headboard-2-8b565aa4f6.webp", "kids-bedrooms": "images/kids-contour-wall-1-b5a67db772.webp", "living-rooms": "images/reception-curved-1-d004ea8841.webp", "sofas": "images/sofa-curved-boucle-1-24fd2ef53a.webp", "dining-rooms": "images/dining-boucle-walnut-1-99bd948253.webp",
    "kitchens": "images/kitchen-green-walnut-1-e1b9a2fc58.webp", "dressing-rooms": "images/dressing-smoked-glass-1-dfadc29c8f.webp", "tv-units": "images/tv-unit-rotating-walnut-1-5f105072ed.webp", "home-offices": "", "offices": "images/projects/administrative-company-hq-425e9df5d5.webp", "custom-furniture": "images/bathroom-wood-units-1-5646b62063.webp", "complete-home": "",
  },
  factoryPhotos: ["", "", "", "", "images/sofa-curved-boucle-1-24fd2ef53a.webp", "", "", "", ""], // 9 مراحل المصنع بالترتيب (مرحلة التنجيد مؤقتًا بصورة الكنب المنحني لحد ما توصل صور المصنع)

  /* المشروعات — انسخ أي مشروع وعدّله. sample: true = بيظهر عليه "مشروع توضيحي" */
  projects: [
    {"slug": "grey-kitchen-veined-island", "category": "kitchens", "title_ar": "مطبخ رمادي بجزيرة بسطح رخامي الشكل", "title_en": "Grey Kitchen with a Veined Island", "summary_ar": "وحدات بدرجات رمادي، وجزيرة بسطح فاتح بعروق واضحة، وإضاءة معلقة.", "summary_en": "Grey cabinetry, a light veined island and pendant lighting.", "style": "modern", "cover": "images/projects/grey-kitchen-veined-island-35dd75ccc1.webp", "images": ["images/projects/grey-kitchen-veined-island-2db7005ea5.webp", "images/projects/grey-kitchen-veined-island-7d603e0d3d.webp", "images/projects/grey-kitchen-veined-island-91fc9f21b7.webp", "images/projects/grey-kitchen-veined-island-624a6a5765.webp", "images/projects/grey-kitchen-veined-island-79b418d7c7.webp", "images/projects/grey-kitchen-veined-island-a6c6447fe3.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "green-walnut-kitchen", category: "kitchens", style: "modern", featured: true,
      title_ar: "مطبخ أخضر مط مع خشب الجوز", title_en: "Matte Green & Walnut Kitchen",
      summary_ar: "مطبخ على شكل U بضلف خضراء مط بدون مقابض ظاهرة، ووحدات علوية بخشب الجوز، وإضاءة LED مدمجة تحت الوحدات، وعمود أجهزة للفرن والميكروويف، ووحدة عرض زجاج بإضاءة.",
      summary_en: "A U-shaped kitchen with handle-less matte green fronts, walnut upper units, integrated under-cabinet LED, a built-in oven tower and a lit glass display unit.",
      finishes_ar: "أخضر مط · خشب جوز · سطح أبيض · إضاءة LED دافئة", finishes_en: "Matte green · walnut · white worktop · warm LED",
      cover: "images/kitchen-green-walnut-1-e1b9a2fc58.webp", images: ["images/kitchen-green-walnut-2-3d16ec6b22.webp", "images/kitchen-green-walnut-3-c94396bef8.webp", "images/kitchen-green-walnut-4-5acbe13eac.webp", "images/projects/green-walnut-kitchen-4add341d76.webp", "images/projects/green-walnut-kitchen-8678a0982e.webp", "images/projects/green-walnut-kitchen-a665689ca4.webp", "images/projects/green-walnut-kitchen-780f97ef4d.webp", "images/projects/green-walnut-kitchen-8ad8fe209d.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "curved-reception", category: "living-rooms", style: "contemporary", featured: true,
      title_ar: "ريسبشن بكنب منحني وإضاءة مخفية", title_en: "Reception with Curved Seating",
      summary_ar: "ريسبشن بركنة منحنية بوكليه، وترابيزة جوز، وركنة L مودرن في منطقة المعيشة، متناسقة مع الستاير والإضاءة والأرضيات.",
      summary_en: "A reception with a curved bouclé sofa, walnut tables and a modern L-shaped sofa in the living area, matched to curtains, lighting and floors.",
      finishes_ar: "بوكليه أوف وايت · خشب جوز · أخضر غامق", finishes_en: "Off-white bouclé · walnut · deep green",
      cover: "images/reception-curved-1-d004ea8841.webp", images: ["images/reception-l-sofa-1-c21bd2c4e1.webp", "images/projects/curved-reception-1fa26dfc42.webp", "images/projects/curved-reception-fc53a4092e.webp", "images/projects/curved-reception-dddad1c2bb.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "walnut-media-wall-reception", "category": "living-rooms", "title_ar": "ريسبشن بوحدة شاشة خشب وكنب فاتح", "title_en": "Reception with a Timber Media Wall", "summary_ar": "وحدة شاشة بعرض الحائط مع كنب فاتح وإضاءة سقف دائرية.", "summary_en": "Wall-wide media cabinetry with light seating and circular ceiling lighting.", "style": "contemporary", "cover": "images/projects/walnut-media-wall-reception-66d6102b20.webp", "images": ["images/projects/walnut-media-wall-reception-217cac0b35.webp", "images/projects/walnut-media-wall-reception-a0011b209d.webp", "images/projects/walnut-media-wall-reception-da40924e25.webp", "images/projects/walnut-media-wall-reception-a601c409be.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "boucle-walnut-dining", category: "dining-rooms", style: "contemporary",
      title_ar: "سفرة جوز بكراسي بوكليه", title_en: "Walnut Dining with Bouclé Chairs",
      summary_ar: "ترابيزة سفرة بحواف دائرية وسطح خشب جوز، مع كراسي بتصميم منحني منجدة بوكليه أوف وايت وأخضر.",
      summary_en: "A rounded walnut dining table with sculptural chairs upholstered in off-white and green bouclé.",
      finishes_ar: "خشب جوز · بوكليه أوف وايت وأخضر", finishes_en: "Walnut · off-white & green bouclé",
      cover: "images/dining-boucle-walnut-1-99bd948253.webp", images: [], details: [], drawings: [], video: "",
    },
    {
      slug: "glass-dining-walnut-cladding", category: "dining-rooms", style: "contemporary",
      title_ar: "سفرة زجاج مع تجاليد جوز", title_en: "Glass Dining with Walnut Cladding",
      summary_ar: "ترابيزة سفرة بسطح زجاج، وكراسي بيج وأخضر برجل ذهبي، وبوفيه أبيض لامع برجل جوز، وتجاليد حوائط خشب جوز بخطوط ذهبي.",
      summary_en: "A glass-top dining table, beige and green chairs on gold legs, a white gloss buffet on walnut legs and walnut wall cladding with gold inlays.",
      finishes_ar: "زجاج · بيج وأخضر · ذهبي · أبيض لامع · خشب جوز", finishes_en: "Glass · beige & green · gold · white gloss · walnut",
      cover: "images/dining-glass-walnut-1-d5038aa678.webp", images: ["images/dining-glass-walnut-2-5a62937187.webp", "images/dining-glass-walnut-3-738e714f42.webp", "images/buffet-white-gloss-1-3dfd7aae7a.webp", "images/projects/glass-dining-walnut-cladding-6a996d7963.webp", "images/projects/glass-dining-walnut-cladding-1307eb84fb.webp", "images/projects/glass-dining-walnut-cladding-7b77f4515b.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "white-fluted-kitchen", category: "kitchens", style: "contemporary",
      title_ar: "مطبخ أبيض بضلف مخددة وزجاج بإضاءة", title_en: "White Fluted Kitchen with Lit Glass Units",
      summary_ar: "مطبخ بوحدات علوية مخددة بيضاء، ووحدات زجاج بإطار أسود وإضاءة داخلية، ووحدة عرض طولية زجاج، وسطح وباك سبلاش رخام أبيض.",
      summary_en: "A kitchen with white fluted uppers, black-framed lit glass units, a tall glass display cabinet and a white marble-look worktop and splashback.",
      finishes_ar: "أبيض مخدد · زجاج بإطار أسود · رخام أبيض · LED", finishes_en: "White fluted · black-framed glass · white marble · LED",
      cover: "images/kitchen-white-fluted-2-f8147ff73a.webp", images: ["images/kitchen-white-fluted-1-63c796127d.webp", "images/projects/white-fluted-kitchen-77f69132da.webp", "images/projects/white-fluted-kitchen-b650c2530b.webp", "images/projects/white-fluted-kitchen-ed89205714.webp", "images/projects/white-fluted-kitchen-7f4a3c5f8d.webp", "images/projects/white-fluted-kitchen-3f9f5dbe60.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "wave-headboard-master-bedroom", category: "master-bedrooms", style: "minimal", featured: true,
      title_ar: "غرفة نوم رئيسية بظهر سرير موجي مضاء", title_en: "Master Bedroom with Lit Wave Headboard",
      summary_ar: "ظهر سرير بتصميم موجي بإضاءة مخفية، وكومودينو خشب جوز، ومرايات جانبية بإطار خشب، وسرير منجد.",
      summary_en: "A wave-shaped headboard with concealed lighting, walnut bedside units, wood-framed side mirrors and an upholstered bed.",
      finishes_ar: "أوف وايت · خشب جوز · تنجيد بيج · إضاءة مخفية", finishes_en: "Off-white · walnut · beige upholstery · concealed lighting",
      cover: "images/master-wave-headboard-1-403ab9fca7.webp", images: ["images/master-wave-headboard-2-8b565aa4f6.webp", "images/master-wave-headboard-3-3b722e95f7.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "smoked-glass-dressing-room", category: "dressing-rooms", style: "contemporary", featured: true,
      title_ar: "غرفة ملابس بضلف زجاج فاميه", title_en: "Smoked-Glass Dressing Room",
      summary_ar: "دريسنج بضلف زجاج فاميه بإطار أسود رفيع، وداخلية خشب بإضاءة رأسية، ووحدة أدراج، على امتداد الحائط بالكامل.",
      summary_en: "A full-wall dressing room with slim black-framed smoked-glass doors, a wood interior with vertical lighting and a drawer unit.",
      finishes_ar: "زجاج فاميه · إطار أسود · خشب جوز · إضاءة مدمجة", finishes_en: "Smoked glass · black frames · walnut · integrated lighting",
      cover: "images/dressing-smoked-glass-1-dfadc29c8f.webp", images: ["images/projects/smoked-glass-dressing-room-55caf3636c.webp", "images/projects/smoked-glass-dressing-room-8c9fb14b34.webp", "images/projects/smoked-glass-dressing-room-59df141440.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "charcoal-stone-kitchen", "category": "kitchens", "title_ar": "مطبخ فحمي برُخامة فاتحة", "title_en": "Charcoal Kitchen with a Light Stone Counter", "summary_ar": "وحدات رمادي فحمي مع سطح فاتح ووحدة وسطية وخلفية بإضاءة مدمجة.", "summary_en": "Charcoal cabinetry with light worktops, a central table and an illuminated backsplash.", "style": "modern", "cover": "images/projects/charcoal-stone-kitchen-31099c2f92.webp", "images": ["images/projects/charcoal-stone-kitchen-72cf9a126e.webp", "images/projects/charcoal-stone-kitchen-3178bcc41a.webp", "images/projects/charcoal-stone-kitchen-003d7400eb.webp", "images/projects/charcoal-stone-kitchen-ee087d629e.webp", "images/projects/charcoal-stone-kitchen-95eb168097.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "amber-glass-dressing", "category": "dressing-rooms", "title_ar": "دريسنج بضلف زجاج وإضاءة دافئة", "title_en": "Dressing Room with Warm-Lit Glass Doors", "summary_ar": "دولاب كامل الارتفاع بضلف زجاج بإطار أسود وإضاءة داخلية دافئة.", "summary_en": "Full-height black-framed glass doors with warm wardrobe lighting.", "style": "modern", "cover": "images/projects/amber-glass-dressing-dfd600441a.webp", "images": ["images/projects/amber-glass-dressing-2ceeb6e761.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "floating-timber-tv-console", "category": "tv-units", "title_ar": "وحدة شاشة معلقة بدرجات الخشب", "title_en": "Floating Timber Media Console", "summary_ar": "وحدة شاشة منخفضة ومعلقة أمام حائط فاتح بإضاءة محيطية.", "summary_en": "A low floating media console on a light wall with perimeter lighting.", "style": "modern", "cover": "images/projects/floating-timber-tv-console-169ceeb2d5.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "ivory-blue-reception", "category": "living-rooms", "title_ar": "ريسبشن أوف وايت بدرجات أزرق", "title_en": "Ivory and Blue Reception", "summary_ar": "جلسة بدرجات أوف وايت وأزرق مع ترابيزة وسط وكونسول.", "summary_en": "Ivory and blue seating with a coffee table and an entry console.", "style": "neo-classic", "cover": "images/projects/ivory-blue-reception-cf80d3c0d7.webp", "images": ["images/projects/ivory-blue-reception-2636f625fe.webp", "images/projects/ivory-blue-reception-74749bb466.webp", "images/projects/ivory-blue-reception-60e53ad49d.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "rounded-ivory-dining", "category": "dining-rooms", "title_ar": "سفرة بكراسي منجدة ونيش زجاج", "title_en": "Dining Room with Upholstered Chairs and Glass Cabinets", "summary_ar": "سفرة بدرجات فاتحة مع كراسي منجدة ووحدات عرض زجاج.", "summary_en": "A light-toned dining set with upholstered chairs and glass display cabinets.", "style": "neo-classic", "cover": "images/projects/rounded-ivory-dining-159fb303ee.webp", "images": ["images/projects/rounded-ivory-dining-70f27a1d0b.webp", "images/projects/rounded-ivory-dining-666724f6b0.webp", "images/projects/rounded-ivory-dining-6e1114a3dd.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "arch-wall-reception", category: "living-rooms", style: "contemporary",
      title_ar: "ريسبشن بحائط أقواس وكنب منحني", title_en: "Reception with Arched Feature Wall",
      summary_ar: "ريسبشن بكنب منحني بوكليه قدام حائط أقواس بملمس بارز وإضاءة مخفية، وركنة L مع كرسيين رمادي، ووحدة شاشة خشب جوز منحنية فاصلة بين المساحات، وترابيزات جوز.",
      summary_en: "A reception with a curved bouclé sofa before a textured arched wall with hidden lighting, an L-sofa with two grey armchairs, a curved walnut TV partition and walnut tables.",
      finishes_ar: "بوكليه أوف وايت · خشب جوز · رمادي · إضاءة مخفية", finishes_en: "Off-white bouclé · walnut · grey · hidden lighting",
      cover: "images/reception-arch-wall-1-52d6b67a79.webp", images: ["images/reception-arch-wall-2-79eebadf3a.webp", "images/reception-arch-wall-3-8770d0b314.webp", "images/sofa-l-grey-chairs-1-85cb9ef4d0.webp", "images/sofa-l-grey-chairs-2-a91f5e2605.webp", "images/tv-unit-rotating-walnut-1-5f105072ed.webp", "images/projects/arch-wall-reception-a2101791b5.webp", "images/projects/arch-wall-reception-7ecf7772a8.webp", "images/projects/arch-wall-reception-44b3900be0.webp", "images/projects/arch-wall-reception-90d2fac970.webp", "images/projects/arch-wall-reception-88468857af.webp", "images/projects/arch-wall-reception-d5dbd89aba.webp", "images/projects/arch-wall-reception-104bb95386.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "villa-classic-reception", category: "living-rooms", style: "neo-classic",
      title_ar: "ريسبشن نيو كلاسيك بيج ورمادي", title_en: "Neo-Classic Beige & Grey Reception",
      summary_ar: "ريسبشن بكنبتين بيج بقنوات رأسية، وكرسيين رمادي، وترابيزة رخام بقاعدة ذهبية، وفاصل ذهبي، ونيشة حائط بإضاءة مخفية.",
      summary_en: "A reception with two channel-tufted beige sofas, grey armchairs, a marble table on a gold base, a gold screen partition and a lit wall niche.",
      finishes_ar: "بيج · رمادي · رخام · ذهبي", finishes_en: "Beige · grey · marble · gold",
      cover: "images/reception-villa-classic-1-d770fa5a47.webp", images: ["images/projects/villa-classic-reception-b622556580.webp", "images/projects/villa-classic-reception-39052c8c5a.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "villa-oval-dining", category: "dining-rooms", style: "neo-classic",
      title_ar: "سفرة بيضاوية تحت السلم", title_en: "Oval Dining Under the Stairs",
      summary_ar: "ترابيزة سفرة بيضاوية بسطح زجاج بني لامع وإطار ذهبي، وكراسي منجدة رمادي، وبوفيه أبيض بضلف مخددة، ونيش زجاج.",
      summary_en: "An oval dining table with a glossy bronze glass top and gold frame, grey upholstered chairs, a white fluted buffet and a glass display cabinet.",
      finishes_ar: "زجاج برونز · ذهبي · أبيض مخدد · رمادي", finishes_en: "Bronze glass · gold · white fluted · grey",
      cover: "images/dining-villa-oval-1-09a480f180.webp", images: ["images/dining-villa-oval-2-6f931006f1.webp", "images/projects/villa-oval-dining-856b1458e2.webp", "images/projects/villa-oval-dining-2df5627910.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "blue-grey-bedroom-round-mirror", "category": "master-bedrooms", "title_ar": "غرفة نوم رمادي أزرق بمراية دائرية", "title_en": "Blue-Grey Bedroom with a Round Mirror", "summary_ar": "سرير منجد بدرجات رمادي أزرق ومراية دائرية بإضاءة محيطية.", "summary_en": "Blue-grey upholstery and a round illuminated mirror.", "style": "contemporary", "cover": "images/projects/blue-grey-bedroom-round-mirror-7e9bc74da9.webp", "images": ["images/projects/blue-grey-bedroom-round-mirror-2d1a9c96bd.webp", "images/projects/blue-grey-bedroom-round-mirror-14203eacae.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "bronze-glass-round-mirror-bedroom", "category": "master-bedrooms", "title_ar": "غرفة نوم بمراية دائرية ودولاب زجاج", "title_en": "Bedroom with Round Mirror and Glass Wardrobe", "summary_ar": "تسريحة بمراية دائرية ودولاب بزجاج دافئ الإضاءة إلى جوار السرير.", "summary_en": "A round vanity mirror and a warmly lit glass wardrobe beside the bed.", "style": "contemporary", "cover": "images/projects/bronze-glass-round-mirror-bedroom-530a05ea1d.webp", "images": ["images/projects/bronze-glass-round-mirror-bedroom-e188dea676.webp", "images/projects/bronze-glass-round-mirror-bedroom-cfe4be05a4.webp", "images/projects/bronze-glass-round-mirror-bedroom-70c389aa4f.webp", "images/projects/bronze-glass-round-mirror-bedroom-2d50db8d08.webp", "images/projects/bronze-glass-round-mirror-bedroom-a2816b3292.webp", "images/projects/bronze-glass-round-mirror-bedroom-3c084f01b0.webp", "images/projects/bronze-glass-round-mirror-bedroom-26e79e4e03.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "bedroom-timber-arches", "category": "master-bedrooms", "title_ar": "غرفة نوم بجوز ومراية مقوسة", "title_en": "Bedroom with Timber Accents and an Arched Mirror", "summary_ar": "سرير بظهر أفقي ووحدة تسريحة بمراية مقوسة مع إضاءة محيطية.", "summary_en": "A horizontally detailed headboard and an arched vanity mirror with warm perimeter lighting.", "style": "contemporary", "cover": "images/projects/bedroom-timber-arches-7ca0dae485.webp", "images": ["images/projects/bedroom-timber-arches-89e2d5a65a.webp", "images/projects/bedroom-timber-arches-8f9992c846.webp", "images/projects/bedroom-timber-arches-b394e92179.webp", "images/projects/bedroom-timber-arches-56a9e1433d.webp", "images/projects/bedroom-timber-arches-14a882de51.webp", "images/projects/bedroom-timber-arches-9930fcde10.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "illuminated-headboard-media-bedroom", "category": "master-bedrooms", "title_ar": "غرفة نوم بظهر سرير مضاء ووحدة شاشة", "title_en": "Bedroom with Lit Headboard and Media Unit", "summary_ar": "ظهر سرير مضاء ووحدة شاشة معلقة وتسريحة بمراية دائرية.", "summary_en": "A backlit headboard, floating media unit and vanity with a round mirror.", "style": "contemporary", "cover": "images/projects/illuminated-headboard-media-bedroom-e1bb14b2f0.webp", "images": ["images/projects/illuminated-headboard-media-bedroom-cb5e5d97bc.webp", "images/projects/illuminated-headboard-media-bedroom-795d903378.webp", "images/projects/illuminated-headboard-media-bedroom-d27a58b38f.webp", "images/projects/illuminated-headboard-media-bedroom-849acdc3e1.webp", "images/projects/illuminated-headboard-media-bedroom-d768f19c1a.webp", "images/projects/illuminated-headboard-media-bedroom-7cdec8149c.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "timber-shelving-living-room", "category": "living-rooms", "title_ar": "معيشة بوحدة شاشة ورفوف خشبية", "title_en": "Living Room with Timber Media Shelving", "summary_ar": "جلسة بدرجات رمادي مع شاشة ورفوف خشبية مضاءة.", "summary_en": "Grey-toned seating with a TV wall and lit timber shelving.", "style": "contemporary", "cover": "images/projects/timber-shelving-living-room-a89287cd5d.webp", "images": ["images/projects/timber-shelving-living-room-b108ee19c8.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "curved-boucle-sofa", category: "sofas", style: "modern",
      title_ar: "ركنة منحنية بوكليه", title_en: "Curved Bouclé Sofa",
      summary_ar: "ركنة بتصميم منحني ومسند ظهر متموج، منجدة بقماش بوكليه أوف وايت، مع ترابيزة جوز بمستويين.",
      summary_en: "A curved sofa with a flowing back, upholstered in off-white bouclé, with a two-level walnut coffee table.",
      finishes_ar: "بوكليه أوف وايت · خشب جوز", finishes_en: "Off-white bouclé · walnut",
      cover: "images/sofa-curved-boucle-1-24fd2ef53a.webp", images: [], details: [], drawings: [], video: "",
    },
    {
      slug: "white-gloss-black-glass-kitchen", category: "kitchens", style: "modern",
      title_ar: "مطبخ أبيض لامع بوحدات زجاج أسود", title_en: "White Gloss Kitchen with Black Glass Uppers",
      summary_ar: "مطبخ L بضلف أبيض لامع، وصف وحدات علوية زجاج أسود بإطار ألومنيوم لحد السقف، وسطح وباك سبلاش أسود، وعمود أجهزة.",
      summary_en: "An L-shaped kitchen with white high-gloss fronts, a ceiling-height row of black-glass aluminium-framed uppers, a black worktop and splashback, and an appliance tower.",
      finishes_ar: "أبيض لامع · زجاج أسود · سطح أسود", finishes_en: "White gloss · black glass · black worktop",
      cover: "images/kitchen-white-black-glass-2-8f3e88cb8e.webp", images: ["images/kitchen-white-black-glass-1-13855b2698.webp", "images/projects/white-gloss-black-glass-kitchen-a97ad9812d.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "marble-entry-console", "category": "custom-furniture", "title_ar": "كونسول مدخل ومراية مقوسة", "title_en": "Entry Console and Arched Mirror", "summary_ar": "كونسول مدخل مع مراية مقوسة مضاءة وتجاليد بعروق واضحة.", "summary_en": "An entry console with a lit arched mirror and strongly veined wall cladding.", "style": "contemporary", "cover": "images/projects/marble-entry-console-9822b25195.webp", "images": ["images/projects/marble-entry-console-2265e6a351.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "contour-wall-kids-room", category: "kids-bedrooms", style: "modern",
      title_ar: "غرفة أطفال بحائط خطوط كنتور", title_en: "Kids Room with Contour Wall",
      summary_ar: "غرفة لسريرين منجدين مع مكتب معلق مخدد وكرسيين خشب، وحائط بخطوط كنتور، ورفوف جانبية، ودولاب مخدد بأبواب مقوسة وتسريحة في المنتصف.",
      summary_en: "A twin room with upholstered beds, a floating fluted desk with two wood chairs, a contour-line feature wall, side shelves and a fluted wardrobe with arched doors and a central vanity.",
      finishes_ar: "أبيض مخدد · بيج · خشب طبيعي · بوكليه", finishes_en: "Fluted white · beige · natural wood · bouclé",
      cover: "images/kids-contour-wall-1-b5a67db772.webp", images: ["images/kids-contour-wall-2-305ba5b912.webp", "images/wardrobe-fluted-arch-1-648bfc2bc1.webp", "images/wardrobe-fluted-arch-2-970942299b.webp", "images/projects/contour-wall-kids-room-cb99fe88d0.webp", "images/projects/contour-wall-kids-room-454dbb333f.webp", "images/projects/contour-wall-kids-room-16e29331eb.webp", "images/projects/contour-wall-kids-room-3653fdfa40.webp", "images/projects/contour-wall-kids-room-b7d6b83ff5.webp", "images/projects/contour-wall-kids-room-ddce1221e1.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "linear-light-twin-bedroom", "category": "kids-bedrooms", "title_ar": "غرفة بسريرين وإضاءة خطية", "title_en": "Twin Bedroom with Linear Lighting", "summary_ar": "سريران بدرجات رمادي وأبيض ووحدات تخزين ممتدة على الحائط.", "summary_en": "Two beds in grey and white with storage along the wall.", "style": "modern", "cover": "images/projects/linear-light-twin-bedroom-9dd7f6662f.webp", "images": ["images/projects/linear-light-twin-bedroom-4c9c76204b.webp", "images/projects/linear-light-twin-bedroom-c7268e0309.webp", "images/projects/linear-light-twin-bedroom-6a3bd2b694.webp", "images/projects/linear-light-twin-bedroom-634606f1c6.webp", "images/projects/linear-light-twin-bedroom-f5ad1ac1ba.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "twin-bedroom-blue-wall-panel", "category": "kids-bedrooms", "title_ar": "غرفة بسريرين ووحدات علوية", "title_en": "Twin Bedroom with Overhead Storage", "summary_ar": "سريران مع وحدات تخزين علوية ولوح حائط أزرق ووحدة شاشة.", "summary_en": "Two beds with overhead units, a blue wall panel and a media console.", "style": "contemporary", "cover": "images/projects/twin-bedroom-blue-wall-panel-60202198f0.webp", "images": ["images/projects/twin-bedroom-blue-wall-panel-f819d7317e.webp", "images/projects/twin-bedroom-blue-wall-panel-d8505f1b33.webp", "images/projects/twin-bedroom-blue-wall-panel-f5fc70da3b.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "curved-walnut-tv-partition", category: "tv-units", style: "modern",
      title_ar: "وحدة شاشة جوز منحنية فاصلة", title_en: "Curved Walnut TV Partition",
      summary_ar: "وحدة شاشة خشب جوز بحواف منحنية، شغالة كفاصل بين الريسبشن والمعيشة، وفيها إطار للشاشة ووحدة سفلية.",
      summary_en: "A curved-edge walnut TV unit that doubles as a partition between reception and living, with a framed screen recess and a low base.",
      finishes_ar: "خشب جوز · إضاءة مخفية", finishes_en: "Walnut · hidden lighting",
      cover: "images/tv-unit-rotating-walnut-1-5f105072ed.webp", images: ["images/reception-arch-wall-3-8770d0b314.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "walnut-bathroom-units", category: "custom-furniture", style: "modern",
      title_ar: "وحدات حمام خشب بإضاءة مدمجة", title_en: "Walnut Bathroom Units with Integrated Lighting",
      summary_ar: "وحدات تخزين علوية بخشب الجوز، ونيشات رفوف بإضاءة LED، ورف خشب ممتد فوق الحائط، متناسقة مع السيراميك الرمادي.",
      summary_en: "Walnut upper storage, LED-lit shelving niches and a continuous wood ledge, matched to grey stone-look tiles.",
      finishes_ar: "خشب جوز · إضاءة LED دافئة", finishes_en: "Walnut · warm LED",
      cover: "images/bathroom-wood-units-1-5646b62063.webp", images: ["images/projects/walnut-bathroom-units-b18cce92ee.webp", "images/projects/walnut-bathroom-units-5b064d07d9.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "grey-sofa-media-lounge", "category": "living-rooms", "title_ar": "معيشة بكنبة رمادي وحائط شاشة خشبي", "title_en": "Grey-Sofa Lounge with a Timber Media Wall", "summary_ar": "كنبة رمادي أمام حائط شاشة خشبي مع طاولات جانبية ولمسات دافئة.", "summary_en": "A grey sofa facing a timber media wall, with side tables and warm accents.", "style": "contemporary", "cover": "images/projects/grey-sofa-media-lounge-fa83dea3f1.webp", "images": ["images/projects/grey-sofa-media-lounge-27fa94c575.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "olive-upholstered-bed", "category": "master-bedrooms", "title_ar": "سرير زيتوني ودولاب بمرايات", "title_en": "Olive Upholstered Bed and Mirrored Wardrobe", "summary_ar": "سرير وبنش بتنجيد زيتوني، وكومودينو دائري، ودولاب بضلف مراية.", "summary_en": "An olive upholstered bed and bench, round bedside cabinets and mirrored wardrobe doors.", "style": "contemporary", "cover": "images/projects/olive-upholstered-bed-304e81bc7b.webp", "images": ["images/projects/olive-upholstered-bed-480866f998.webp", "images/projects/olive-upholstered-bed-bab4766cb0.webp", "images/projects/olive-upholstered-bed-7250ed2952.webp", "images/projects/olive-upholstered-bed-99ddd30b27.webp", "images/projects/olive-upholstered-bed-f0a8447dd9.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "tan-chairs-cream-corner-sofa", "category": "living-rooms", "title_ar": "ركنة أوف وايت وكراسي جملي", "title_en": "Cream Corner Sofa and Tan Chairs", "summary_ar": "ركنة فاتحة وكراسي جملي مع طاولات دائرية بدرجات الخشب.", "summary_en": "A cream corner sofa and tan chairs around circular timber-toned tables.", "style": "contemporary", "cover": "images/projects/tan-chairs-cream-corner-sofa-d98c7d1a8c.webp", "images": ["images/projects/tan-chairs-cream-corner-sofa-a9bb9f3149.webp", "images/projects/tan-chairs-cream-corner-sofa-22c243b49e.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "bedroom-channel-headboard", "category": "master-bedrooms", "title_ar": "غرفة نوم بظهر سرير منجد وسقف عائم", "title_en": "Upholstered Bedroom with a Floating Ceiling", "summary_ar": "سرير منجد أمام خلفية بخطوط رأسية تحت سقف داكن بإضاءة محيطية.", "summary_en": "An upholstered bed against a vertically detailed backdrop beneath a dark, perimeter-lit ceiling.", "style": "contemporary", "cover": "images/projects/bedroom-channel-headboard-0627d3fe22.webp", "images": ["images/projects/bedroom-channel-headboard-4bb3e87ec3.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "black-white-galley-kitchen", "category": "kitchens", "title_ar": "مطبخ طولي بضلف أبيض وأسود", "title_en": "Black-and-White Galley Kitchen", "summary_ar": "مطبخ طولي بوحدات بيضاء وإطارات سوداء وإضاءة خطية.", "summary_en": "A galley layout with white cabinetry, black frames and linear ceiling lights.", "style": "modern", "cover": "images/projects/black-white-galley-kitchen-9a0f1307d1.webp", "images": ["images/projects/black-white-galley-kitchen-d0d0690448.webp", "images/projects/black-white-galley-kitchen-fb1411cf4c.webp", "images/projects/black-white-galley-kitchen-d611b6a64f.webp", "images/projects/black-white-galley-kitchen-b182f1d464.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "triple-beds-kids-room", category: "kids-bedrooms", style: "modern",
      title_ar: "غرفة أطفال بـ 3 سراير منجدة", title_en: "Kids Room with Three Upholstered Beds",
      summary_ar: "3 سراير منجدة بوكليه بظهر واحد ممتد بقنوات رأسية، وتجليد حائط بخشب الجوز بإضاءة مخفية، ووحدات تخزين علوية، ودولاب بضلف زجاج فاميه ومكتب معلق.",
      summary_en: "Three bouclé beds sharing one continuous channel-tufted headboard, a walnut wall panel with hidden lighting, upper storage units, a smoked-glass wardrobe and a floating desk.",
      finishes_ar: "بوكليه أوف وايت · خشب جوز · أبيض مط · زجاج فاميه", finishes_en: "Off-white bouclé · walnut · matte white · smoked glass",
      cover: "images/kids-triple-beds-1-5084746e07.webp", images: ["images/kids-triple-beds-wardrobe-2-760bac2c14.webp", "images/projects/triple-beds-kids-room-550573e51e.webp", "images/projects/triple-beds-kids-room-2c52abcced.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "l-sofa-grey-armchairs", category: "sofas", style: "modern",
      title_ar: "ركنة L بيج مع كرسيين رمادي", title_en: "Beige L-Sofa with Grey Armchairs",
      summary_ar: "ركنة L بيج بمساند دائرية، وكرسيين بوكليه رمادي بتصميم منحني، وترابيزات جوز بقواعد منجدة.",
      summary_en: "A beige L-shaped sofa with rounded arms, two sculptural grey bouclé armchairs and walnut tables on upholstered bases.",
      finishes_ar: "بيج · بوكليه رمادي · خشب جوز", finishes_en: "Beige · grey bouclé · walnut",
      cover: "images/sofa-l-grey-chairs-1-85cb9ef4d0.webp", images: ["images/sofa-l-grey-chairs-2-a91f5e2605.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "bedroom-oval-mirrors-pink", "category": "master-bedrooms", "title_ar": "غرفة نوم بمرايات طولية وتفاصيل وردية", "title_en": "Bedroom with Tall Mirrors and Pink Accents", "summary_ar": "مرايات طولية وإضاءة حائط دافئة حول السرير وتسريحة بجانبه.", "summary_en": "Tall mirrors and warm bedside lights frame the bed, with a vanity alongside.", "style": "contemporary", "cover": "images/projects/bedroom-oval-mirrors-pink-a471f774f9.webp", "images": ["images/projects/bedroom-oval-mirrors-pink-970c759878.webp", "images/projects/bedroom-oval-mirrors-pink-07c5bb560f.webp", "images/projects/bedroom-oval-mirrors-pink-d71f7f8118.webp", "images/projects/bedroom-oval-mirrors-pink-af01221611.webp", "images/projects/bedroom-oval-mirrors-pink-1a9bc089fd.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "gold-table-blue-ceiling", "category": "dining-rooms", "title_ar": "سفرة بطاولة ذهبية وسقف بإضاءة زرقاء", "title_en": "Gold-Tone Dining Table under Blue Lighting", "summary_ar": "سفرة بطاولة مستديرة وكراسي منحنية مع إضاءة سقف زرقاء.", "summary_en": "A circular dining table and curved chairs under blue ceiling lighting.", "style": "contemporary", "cover": "images/projects/gold-table-blue-ceiling-d506d1e680.webp", "images": ["images/projects/gold-table-blue-ceiling-f83718a932.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "space-theme-kids-room", category: "kids-bedrooms", style: "modern",
      title_ar: "غرفة أطفال بطابع الفضاء", title_en: "Space-Themed Kids Room",
      summary_ar: "غرفة لسريرين بظهر منجد رمادي، وحائط بطابع الفضاء بإضاءة خلفية، ودولاب بضلف زجاج وإطار أسود بإضاءة داخلية، ومكتب ووحدة رفوف.",
      summary_en: "A twin room with grey upholstered headboards, a back-lit space-themed wall, a black-framed glass wardrobe with interior lighting, a desk and shelving.",
      finishes_ar: "رمادي غامق · زجاج بإطار أسود · إضاءة مدمجة", finishes_en: "Dark grey · black-framed glass · integrated lighting",
      cover: "images/kids-space-1-4e21fa5fe2.webp", images: ["images/kids-space-2-ef7bb59073.webp", "images/projects/space-theme-kids-room-7aacc5b348.webp", "images/projects/space-theme-kids-room-43aac1a953.webp", "images/projects/space-theme-kids-room-5bab3d2601.webp"], details: [], drawings: [], video: "",
    },
    {
      slug: "floral-headboard-girls-room", category: "kids-bedrooms", style: "neo-classic",
      title_ar: "غرفة بنات بظهر سرير بزهور بارزة", title_en: "Girls Room with Floral Relief Headboard",
      summary_ar: "ظهر سرير بنقوش زهور بارزة داخل قوس مضاء، ودولاب بضلف مقوسة لامعة وأدراج، ووحدة رفوف مضاءة.",
      summary_en: "A headboard with raised floral relief inside a lit arch, a wardrobe with glossy arched doors and drawers, and a lit shelving niche.",
      finishes_ar: "أبيض لامع · بيج · إضاءة مخفية", finishes_en: "Gloss white · beige · concealed lighting",
      cover: "images/girls-floral-headboard-1-833129d096.webp", images: [], details: [], drawings: [], video: "",
    },
    {"slug": "blue-wardrobe-desk-bedroom", "category": "master-bedrooms", "title_ar": "غرفة نوم بدولاب أزرق ومكتب", "title_en": "Bedroom with Blue Wardrobe and Desk", "summary_ar": "دولاب أزرق فاتح مع مكتب مدمج ووحدة تسريحة.", "summary_en": "A pale blue wardrobe with a built-in desk and vanity.", "style": "modern", "cover": "images/projects/blue-wardrobe-desk-bedroom-1520eff9e4.webp", "images": ["images/projects/blue-wardrobe-desk-bedroom-a47cc50e8b.webp", "images/projects/blue-wardrobe-desk-bedroom-5d1f246b7a.webp", "images/projects/blue-wardrobe-desk-bedroom-4aa3fcdb5a.webp", "images/projects/blue-wardrobe-desk-bedroom-94beb8d980.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "glass-corner-wardrobe-bedroom", "category": "master-bedrooms", "title_ar": "غرفة نوم بدولاب زجاج في الركن", "title_en": "Bedroom with Corner Glass Wardrobe", "summary_ar": "دولاب زجاج مضاء مع بنش تحت الشباك وإضاءة سقف دائرية.", "summary_en": "A lit corner wardrobe and window bench beneath circular ceiling lighting.", "style": "contemporary", "cover": "images/projects/glass-corner-wardrobe-bedroom-cacce80c48.webp", "images": ["images/projects/glass-corner-wardrobe-bedroom-b4c3d3542c.webp", "images/projects/glass-corner-wardrobe-bedroom-a1166d94c4.webp", "images/projects/glass-corner-wardrobe-bedroom-9dd6cc4aa0.webp", "images/projects/glass-corner-wardrobe-bedroom-4d356831cd.webp", "images/projects/glass-corner-wardrobe-bedroom-ab9bc2ea64.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "twin-bedroom-window-desk", "category": "kids-bedrooms", "title_ar": "غرفة بسريرين ومكتب تحت الشباك", "title_en": "Twin Bedroom with Window Desk", "summary_ar": "سريران وتخزين بجوار الشباك مع سطح مكتب مدمج.", "summary_en": "Two beds and window-side storage with a built-in worktop.", "style": "modern", "cover": "images/projects/twin-bedroom-window-desk-a8311989f8.webp", "images": ["images/projects/twin-bedroom-window-desk-c26c9d46cd.webp", "images/projects/twin-bedroom-window-desk-8c1f8a58bb.webp", "images/projects/twin-bedroom-window-desk-4289de897e.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "round-dining-gold-light", "category": "dining-rooms", "title_ar": "سفرة مستديرة بإضاءة ذهبية", "title_en": "Round Dining Set under Gold-Tone Lighting", "summary_ar": "سفرة مستديرة بكراسي منجدة تحت وحدة إضاءة ذهبية.", "summary_en": "A round table with upholstered seating beneath a gold-tone light.", "style": "contemporary", "cover": "images/projects/round-dining-gold-light-9ecf96a18d.webp", "images": ["images/projects/round-dining-gold-light-3545ca5317.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "cream-seating-dark-timber", "category": "living-rooms", "title_ar": "معيشة بجلوس أوف وايت وتفاصيل خشب", "title_en": "Cream Seating with Timber Details", "summary_ar": "جلسة بدرجات فاتحة مع ترابيزات وسط وتفاصيل خشب داكن.", "summary_en": "Light-toned seating with coffee tables and dark timber details.", "style": "contemporary", "cover": "images/projects/cream-seating-dark-timber-3c14f95166.webp", "images": ["images/projects/cream-seating-dark-timber-22ac2be728.webp", "images/projects/cream-seating-dark-timber-cfa452b908.webp", "images/projects/cream-seating-dark-timber-2f5c393c93.webp", "images/projects/cream-seating-dark-timber-7f1736cffb.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "ivory-gold-handle-bedroom", "category": "master-bedrooms", "title_ar": "غرفة نوم بدولاب فاتح ومقابض ذهبية", "title_en": "Bedroom with Ivory Wardrobe and Gold-Tone Handles", "summary_ar": "دولاب فاتح بمقابض طولية ووحدة شاشة إلى جوار السرير.", "summary_en": "A light wardrobe with long gold-tone handles and a bedroom media unit.", "style": "modern", "cover": "images/projects/ivory-gold-handle-bedroom-da259b0bd0.webp", "images": ["images/projects/ivory-gold-handle-bedroom-dea05c507e.webp", "images/projects/ivory-gold-handle-bedroom-683bbae4de.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "administrative-company-hq", "category": "offices", "title_ar": "مقر شركة إداري", "title_en": "Administrative Company HQ", "summary_ar": "المقر الإداري لإحدى الشركات: استقبال ومكاتب إدارية ومكاتب تنفيذية وقاعة اجتماعات، بتصميم وتصنيع وفرش كامل من فريقنا.", "summary_en": "An administrative company's headquarters, manufactured and furnished by us: reception, open-plan workstations, executive offices and a meeting room.", "style": "contemporary", "cover": "images/projects/administrative-company-hq-425e9df5d5.webp", "images": ["images/projects/administrative-company-hq-b5b9376b8f.webp", "images/projects/administrative-company-hq-56785e7a6c.webp", "images/projects/administrative-company-hq-d907d557b3.webp", "images/projects/administrative-company-hq-169ad14dba.webp", "images/projects/administrative-company-hq-938fa64fda.webp", "images/projects/administrative-company-hq-2a556612e7.webp", "images/projects/administrative-company-hq-1a42c7d77c.webp", "images/projects/administrative-company-hq-22ddb82d8d.webp", "images/projects/administrative-company-hq-252a4a6467.webp", "images/projects/administrative-company-hq-fe753f5742.webp", "images/projects/administrative-company-hq-d36894b02c.webp", "images/projects/administrative-company-hq-f48caf2917.webp", "images/projects/administrative-company-hq-2a1fdcb22f.webp", "images/projects/administrative-company-hq-a1d70f6361.webp", "images/projects/administrative-company-hq-192671ccb1.webp", "images/projects/administrative-company-hq-dc4bfa0531.webp", "images/projects/administrative-company-hq-4e4d38930f.webp", "images/projects/administrative-company-hq-0f8252578b.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "coffee-corner-walnut", category: "custom-furniture", style: "modern",
      title_ar: "ركن قهوة جوز برفوف حديد", title_en: "Walnut Coffee Corner with Steel Shelving",
      summary_ar: "وحدات أرضية خشب جوز بنيشات مفتوحة، وسطح كوارتز بيج بحوض مدمج، ورفوف خشب معلقة على إطار حديد أسود.",
      summary_en: "Walnut base units with open niches, a beige quartz top with an integrated sink and wood shelves hung on a black steel frame.",
      finishes_ar: "خشب جوز · كوارتز بيج · حديد أسود", finishes_en: "Walnut · beige quartz · black steel",
      cover: "images/coffee-corner-walnut-1-95903b8f03.webp", images: ["images/projects/coffee-corner-walnut-2480a11e6d.webp", "images/projects/coffee-corner-walnut-c58b0659af.webp", "images/projects/coffee-corner-walnut-99ebcc4d63.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "white-glass-display-buffet", "category": "custom-furniture", "title_ar": "نيش زجاج وبوفيه أبيض", "title_en": "White Glass Display Cabinet and Buffet", "summary_ar": "وحدة عرض بيضاء بضلف زجاج وبوفيه أبيض منخفض.", "summary_en": "A white glass-front display cabinet and a low white buffet.", "style": "neo-classic", "cover": "images/projects/white-glass-display-buffet-31f6c5cecd.webp", "images": ["images/projects/white-glass-display-buffet-f4d5a1c97c.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "wall-panel-media-cabinet", "category": "tv-units", "title_ar": "وحدة شاشة داخل تجاليد كلاسيكية", "title_en": "Media Unit in Classic Wall Panelling", "summary_ar": "شاشة مدمجة في تجاليد حائط فاتحة بتفاصيل كلاسيكية.", "summary_en": "An inset TV framed by light, traditionally detailed wall panelling.", "style": "neo-classic", "cover": "images/projects/wall-panel-media-cabinet-9b7ad42c63.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "lift-up-storage-bed", "category": "master-bedrooms", "title_ar": "سرير منجد بتخزين سفلي", "title_en": "Upholstered Lift-Up Storage Bed", "summary_ar": "سرير منجد بقاعدة تترفع للوصول لمساحة التخزين تحت المرتبة.", "summary_en": "An upholstered bed with a lift-up base for access to under-bed storage.", "style": "contemporary", "cover": "images/projects/lift-up-storage-bed-a1442e5119.webp", "images": ["images/projects/lift-up-storage-bed-f8795be0fa.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "white-gloss-buffet", category: "custom-furniture", style: "contemporary",
      title_ar: "بوفيه أبيض لامع برجل جوز", title_en: "White Gloss Buffet on Walnut Legs",
      summary_ar: "بوفيه أبيض لامع بأطراف دائرية، وسطح زجاج، وقاعدة ورجل خشب جوز.",
      summary_en: "A white high-gloss buffet with rounded ends, a glass top and a walnut base and legs.",
      finishes_ar: "أبيض لامع · خشب جوز · زجاج", finishes_en: "White gloss · walnut · glass",
      cover: "images/buffet-white-gloss-1-3dfd7aae7a.webp", images: ["images/dining-glass-walnut-1-d5038aa678.webp"], details: [], drawings: [], video: "",
    },
    {"slug": "oval-mirror-bathroom", "category": "custom-furniture", "title_ar": "وحدة حمام بمراية بيضاوية", "title_en": "Bathroom Vanity with Oval Mirror", "summary_ar": "حوض فوق وحدة تخزين فاتحة ومراية بيضاوية بإضاءة محيطية.", "summary_en": "A vessel basin above light storage with a backlit oval mirror.", "style": "contemporary", "cover": "images/projects/oval-mirror-bathroom-15eee0bb5b.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "linear-light-bathroom-vanity", "category": "custom-furniture", "title_ar": "وحدة حمام داكنة بإضاءة خطية", "title_en": "Dark Vanity with Linear Lighting", "summary_ar": "وحدة حمام داكنة ومراية بإضاءة خطية دافئة.", "summary_en": "A dark bathroom vanity with warm linear mirror lighting.", "style": "modern", "cover": "images/projects/linear-light-bathroom-vanity-25e1c36542.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "mirrored-dark-bathroom", "category": "custom-furniture", "title_ar": "وحدة حمام داكنة بمراية مضاءة", "title_en": "Dark Bathroom Vanity with Illuminated Mirror", "summary_ar": "وحدة حمام داكنة مع سطح فاتح ومراية طولية بإضاءة خطية.", "summary_en": "A dark vanity with a light counter and tall mirror with linear lighting.", "style": "modern", "cover": "images/projects/mirrored-dark-bathroom-a22644bb81.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "vanity-arched-mirror-timber", "category": "custom-furniture", "title_ar": "وحدة حمام خشب بمراية مضاءة", "title_en": "Timber Vanity with a Lit Mirror", "summary_ar": "وحدة حوض بدرجات خشبية، ومراية بإضاءة محيطية ورفوف جانبية.", "summary_en": "A timber-toned vanity with a backlit mirror and side shelves.", "style": "contemporary", "cover": "images/projects/vanity-arched-mirror-timber-9b997f022f.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "marble-bathroom-floating-vanity", "category": "custom-furniture", "title_ar": "وحدة حمام معلقة بدرجات رمادي", "title_en": "Floating Grey Bathroom Vanity", "summary_ar": "وحدة حوض معلقة مع حائط رخامي الشكل ومراية بإضاءة دافئة.", "summary_en": "A floating vanity against a marble-patterned wall, with a warmly lit mirror.", "style": "modern", "cover": "images/projects/marble-bathroom-floating-vanity-2e2fe18236.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "blue-upholstery-seating-details", "category": "sofas", "title_ar": "تفاصيل كرسي بتنجيد أزرق", "title_en": "Blue Upholstered Chair Detail", "summary_ar": "كرسي بتنجيد أزرق مع ترابيزة جانبية بسطح خشبي.", "summary_en": "A blue upholstered chair next to a timber-topped side table.", "style": "contemporary", "cover": "images/projects/blue-upholstery-seating-details-ccbd659e29.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "two-tone-wardrobe-ribbon", "category": "dressing-rooms", "title_ar": "دولاب بلونين ورفوف داخلية", "title_en": "Two-Tone Wardrobe with Interior Shelves", "summary_ar": "ضلف فاتحة مع أجزاء بدرجات خشب ورفوف داخلية مفتوحة.", "summary_en": "Light doors with timber-toned panels and open interior shelving.", "style": "modern", "cover": "images/projects/two-tone-wardrobe-ribbon-d64fd1d1f9.webp", "images": ["images/projects/two-tone-wardrobe-ribbon-4cfac9bf38.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "timber-wardrobe-with-desk", "category": "dressing-rooms", "title_ar": "دولاب بتقسيمات مفتوحة ومكتب مدمج", "title_en": "Open-Shelf Wardrobe with Built-In Desk", "summary_ar": "دولاب بدرجات خشبية برفوف ومساحات تعليق ومكتب جانبي مدمج.", "summary_en": "Timber-toned wardrobe with shelving, hanging space and an integrated side desk.", "style": "modern", "cover": "images/projects/timber-wardrobe-with-desk-759412a544.webp", "images": ["images/projects/timber-wardrobe-with-desk-88a449a2bb.webp", "images/projects/timber-wardrobe-with-desk-e768145324.webp"], "details": [], "drawings": [], "video": ""},
    {
      slug: "smoked-glass-wardrobe-desk", category: "dressing-rooms", style: "contemporary",
      title_ar: "دولاب زجاج فاميه بمكتب معلق", title_en: "Smoked-Glass Wardrobe with Floating Desk",
      summary_ar: "دولاب خشب جوز بضلف زجاج فاميه بإطار أسود وإضاءة داخلية، ووحدة رفوف وأدراج في النص، ومتصل بمكتب معلق ورفوف مفتوحة.",
      summary_en: "A walnut wardrobe with black-framed smoked-glass doors and interior lighting, a central shelf-and-drawer unit, joined to a floating desk and open shelves.",
      finishes_ar: "خشب جوز · زجاج فاميه · إطار أسود · إضاءة داخلية", finishes_en: "Walnut · smoked glass · black frames · interior lighting",
      cover: "images/kids-triple-beds-wardrobe-2-760bac2c14.webp", images: [], details: [], drawings: [], video: "",
    },
    {"slug": "dark-wood-interior-doors", "category": "custom-furniture", "title_ar": "أبواب داخلية بدرجات خشب داكن", "title_en": "Dark Timber-Toned Interior Doors", "summary_ar": "أبواب داخلية داكنة بخطوط بسيطة وإضاءة محيطية عند السقف.", "summary_en": "Simple dark interior doors beneath ceiling perimeter lighting.", "style": "modern", "cover": "images/projects/dark-wood-interior-doors-e950fbb47b.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "round-wood-dining-soft-chairs", "category": "dining-rooms", "title_ar": "سفرة خشب مستديرة بكراسي منجدة", "title_en": "Round Timber Dining Set with Upholstered Chairs", "summary_ar": "ترابيزة مستديرة وكراسي منجدة بألوان دافئة.", "summary_en": "A round table paired with warm-toned upholstered chairs.", "style": "contemporary", "cover": "images/projects/round-wood-dining-soft-chairs-3094f22e82.webp", "images": [], "details": [], "drawings": [], "video": ""},
    {"slug": "upholstered-bed-sage-bench", "category": "master-bedrooms", "title_ar": "غرفة نوم بسرير منجد وبنش أخضر", "title_en": "Upholstered Bedroom with Sage Bench", "summary_ar": "سرير منجد بدرجات فاتحة مع بنش أخضر وإضاءة محيطية دافئة.", "summary_en": "A light upholstered bed and sage bench with warm perimeter lighting.", "style": "contemporary", "cover": "images/projects/upholstered-bed-sage-bench-f014e293f4.webp", "images": ["images/projects/upholstered-bed-sage-bench-d7255691bf.webp", "images/projects/upholstered-bed-sage-bench-695870b688.webp"], "details": [], "drawings": [], "video": ""},
    {"slug": "previous-kitchen-work-01", "category": "kitchens", "title_ar": "مطبخ من الأعمال السابقة", "title_en": "Previous Kitchen Project", "summary_ar": "من الأعمال السابقة للمطابخ.", "summary_en": "One of our previous kitchen projects.", "style": "modern", "cover": "images/projects/previous-kitchen-work-01.webp", "images": ["images/projects/previous-kitchen-work-02.webp", "images/projects/previous-kitchen-work-03.webp", "images/projects/previous-kitchen-work-04.webp", "images/projects/previous-kitchen-work-05.webp"], "details": [], "drawings": [], "video": ""},
  ],


  /* آراء العملاء الحقيقية فقط (بموافقة العميل) — القسم ظاهر دايمًا، والآراء بتظهر أول ما تضيفها
     الحقول: name (اسم العميل) · quote_ar / quote_en (الرأي) · rating (1-5) · location_ar / location_en
             video (رابط YouTube/Shorts أو ملف MP4 — فيديو رأي العميل) · photo (صورة الأثاث في بيته) · project (slug المشروع) */
  testimonials: [
    { name: "رأي عميل", name_en: "Client review", rating: 0, quote_ar: "", quote_en: "",
      video: "https://www.facebook.com/share/v/14wp1dCkZun/", photo: "", project: "" },
    { name: "رأي عميل", name_en: "Client review", rating: 0, quote_ar: "", quote_en: "",
      video: "https://www.facebook.com/share/r/1AhN28ibfA/", photo: "", project: "" },
    { name: "رأي عميل", name_en: "Client review", rating: 0, quote_ar: "", quote_en: "",
      video: "https://www.facebook.com/share/r/1ADCJ1DjRq/", photo: "", project: "" },
    // { name: "أ/ أحمد محمود", location_ar: "التجمع الخامس", location_en: "New Cairo", rating: 5,
    //   quote_ar: "...", quote_en: "...", video: "https://youtube.com/shorts/XXXX", photo: "", project: "sample-walnut-kitchen" },
  ],

  /* تتبع (اختياري) — بيشتغل بعد موافقة الزائر على الكوكيز */
  gtmId: "", metaPixelId: "", tiktokPixelId: "",
};
