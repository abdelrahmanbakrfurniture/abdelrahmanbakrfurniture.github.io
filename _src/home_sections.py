import html as H
from seo import AREAS_AR, AREAS_EN

GROUPS_AR = [
 ("مطابخ خشب تفصيل","/collections/kitchens/","مطابخ مودرن وكلاسيك بتتصنع في مصنعنا على مقاس مطبخك: هاي جلوس وأكريليك وHPL وخشب طبيعي، بأسطح كوارتز أو رخام وإضاءة داخلية."),
 ("غرف نوم رئيسية","/collections/master-bedrooms/","سرير منجد بظهر مصمم وإضاءة مخفية، مع دواليب وتسريحات بالمقاس، وتشوف أوضتك 3D قبل التصنيع."),
 ("دريسنج روم وغرف ملابس","/collections/dressing-rooms/","دريسنج بضلف زجاج فاميه وإضاءة LED داخلية وتقسيم أدراج وشماعات ورفوف على مقاس الأوضة بالظبط."),
 ("ركنات وكنب","/collections/sofas/","ركنة L وكنب منحني بوكليه وفوتيهات، بنجّدها في مصنعنا بالمقاس والقماش واللون اللي تختاره."),
 ("غرف أطفال","/collections/kids-bedrooms/","سراير منجدة لطفل أو أكتر، مكاتب مذاكرة، ودواليب ووحدات تخزين بخامات آمنة وسهلة التنظيف."),
 ("سفرة وبوفيه","/collections/dining-rooms/","ترابيزات سفرة زجاج وخشب بأشكال بيضاوية ومستطيلة، كراسي منجدة، وبوفيهات بالمقاس."),
 ("مكاتب ووحدات شاشة","/collections/offices/","أثاث مكاتب إدارية ومنزلية، وحدات شاشة وتجاليد خشب بإضاءة مخفية، ووحدات فاصلة بين المساحات."),
 ("فرش شقة كامل","/collections/complete-home/","المطبخ والدريسنج وغرف النوم والسفرة والريسبشن بتصميم واحد متناسق، من مصنع واحد ومسؤول واحد."),
]
GROUPS_EN = [
 ("Custom Wood Kitchens","/collections/kitchens/","Modern and classic kitchens built in our own factory to your kitchen's dimensions: high gloss, acrylic, HPL and natural wood, with quartz or marble worktops and interior lighting."),
 ("Master Bedrooms","/collections/master-bedrooms/","Upholstered beds with designed, softly lit headboards, made-to-measure wardrobes and dressing tables, with a 3D view before production."),
 ("Dressing Rooms & Wardrobes","/collections/dressing-rooms/","Smoked-glass framed doors, interior LED lighting and a layout of drawers, hanging and shelves fitted to your room exactly."),
 ("Sofas & Sectionals","/collections/sofas/","L-shaped sectionals, curved bouclé sofas and armchairs, upholstered in our factory in the size, fabric and colour you choose."),
 ("Kids' Rooms","/collections/kids-bedrooms/","Upholstered beds for one or more children, study desks, wardrobes and storage in safe, easy-to-clean materials."),
 ("Dining Rooms & Buffets","/collections/dining-rooms/","Oval and rectangular glass and wood tables, upholstered chairs, and buffets sized to your space."),
 ("Offices & TV Units","/collections/offices/","Office and home-office furniture, TV units and timber wall panelling with hidden lighting, and partition units between spaces."),
 ("Complete Home Furnishing","/collections/complete-home/","Kitchen, dressing room, bedrooms, dining and reception in one coherent design, from one factory and one team."),
]

def home_extra(groups, lang):
    en = lang == "en"
    cards = "".join(
        f'<a href="{u}" class="group block border-t-2 border-maroon/25 pt-5"><h3 class="font-display text-xl text-maroon">{H.escape(t)}</h3><p class="mt-2 text-sm leading-relaxed text-charcoal/80">{H.escape(p)}</p></a>'
        for t, u, p in groups)
    faq_items = (FAQS_EN if en else FAQS_AR)
    faq = "".join(f'<details class="border-b border-sand/80 py-5"><summary class="cursor-pointer list-none font-display text-lg text-charcoal">{H.escape(q)}<span class="float-end text-wood">+</span></summary><p class="mt-3 text-sm leading-relaxed text-charcoal/80">{H.escape(a)}</p></details>' for q, a in faq_items)
    if en:
        head1 = "What we make"; intro1 = "Abdelrahman Bakr Furniture is a custom furniture factory in Cairo. Everything we sell is designed, built and installed by our own team."
        head2 = "Abdelrahman Bakr Furniture factory"; body2 = "Our 1,800 m² factory in El Qanater El Khayreya cuts, assembles and checks every piece before it leaves for installation. We run our own cutting optimisation (katining) system to plan each unit's parts, reduce waste and price materials accurately."
        head3 = "Areas we serve"; body3 = AREAS_EN
        head4 = "Frequently asked questions"
        head_plan = "We plan before we build"
        intro_plan = "Every piece starts with a measured 2D drawing of your room, then a 3D preview so you see the unit, the materials and the lighting in place before it reaches the factory."
        cap2d = "2D working drawing: dimensions and the furniture layout for every room, settled before cutting."
        cap3d = "3D preview: the finished shape, materials and lighting, approved before production."
        alt2d = "2D furniture layout drawing of a full apartment showing every room and its dimensions"
        alt3d = "3D render of a master bedroom with an upholstered bed, a fitted wardrobe and a wood side table"
        link_f, link_k = "Inside the factory", "Katining system"
    else:
        head1 = "اللي بنعمله"; intro1 = "عبدالرحمن بكر فرنيتشر مصنع أثاث تفصيل في القاهرة، وكل قطعة بنبيعها بتتصمم وتتصنع وتتركّب بفريقنا."
        head2 = "مصنع عبدالرحمن بكر فرنيتشر"; body2 = "مصنعنا على مساحة 1,800 م² في القناطر الخيرية، بنقطع ونجمّع ونراجع كل قطعة قبل ما تطلع للتركيب. وبنستخدم نظام الكاتينج بتاعنا لتخطيط قطع كل وحدة وتقليل الهالك وضبط تكلفة الخامات."
        head3 = "المناطق اللي بنخدمها"; body3 = AREAS_AR
        head4 = "أسئلة شائعة"
        head_plan = "بنخطط قبل ما نصنّع"
        intro_plan = "كل وحدة بتبدأ بمخطط تنفيذي بمقاسات أوضتك، وبعده معاينة 3D تشوف فيها القطعة والخامات والإضاءة في مكانها قبل ما تدخل المصنع."
        cap2d = "مخطط تنفيذي 2D: المقاسات وتوزيع الفرش في كل الأوض، بنحسمها قبل القص."
        cap3d = "معاينة 3D: الشكل النهائي والخامات والإضاءة، بتتعتمد قبل التصنيع."
        alt2d = "مسقط توزيع الفرش بمقاسات أوض الشقة والريسبشن"
        alt3d = "معاينة ثلاثية الأبعاد لغرفة نوم بسرير منجد وخزانة وتسريحة خشب"
        link_f, link_k = "جوّه المصنع", "نظام الكاتينج"
    return f'''<div id="home-extra" class="border-t border-sand/70">
<section class="py-16 md:py-24"><div class="container-lux">
<h2 class="font-display text-3xl text-charcoal sm:text-4xl">{H.escape(head1)}</h2>
<p class="mt-3 max-w-3xl text-base leading-relaxed text-charcoal/80">{H.escape(intro1)}</p>
<div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{cards}</div>
<p class="mt-8 text-sm"><a href="/{'en/' if en else ''}collections/" class="text-maroon underline">{'See all collections' if en else 'شوف كل التصنيفات'}</a></p>
</div></section>
<section id="plan" class="py-16 md:py-24"><div class="container-lux">
<h2 class="font-display text-3xl text-charcoal sm:text-4xl">{H.escape(head_plan)}</h2>
<p class="mt-3 max-w-3xl text-base leading-relaxed text-charcoal/80">{H.escape(intro_plan)}</p>
<div class="mt-10 grid gap-8 sm:grid-cols-2">
<figure><div class="overflow-hidden border border-sand bg-cream"><img src="/images/2d-plan-d053acf77a.webp" alt="{H.escape(alt2d)}" width="1600" height="1000" class="h-auto w-full" loading="lazy" decoding="async"></div><figcaption class="mt-3 text-sm leading-relaxed text-charcoal/80">{H.escape(cap2d)}</figcaption></figure>
<figure><div class="overflow-hidden border border-sand bg-cream"><img src="/images/3d-render-34bea11cbd.webp" alt="{H.escape(alt3d)}" width="1600" height="1000" class="h-auto w-full" loading="lazy" decoding="async"></div><figcaption class="mt-3 text-sm leading-relaxed text-charcoal/80">{H.escape(cap3d)}</figcaption></figure>
</div>
</div></section>
<section class="bg-cream py-16 md:py-24"><div class="container-lux grid gap-10 md:grid-cols-2">
<div><h2 class="font-display text-3xl text-charcoal sm:text-4xl">{H.escape(head2)}</h2>
<p class="mt-4 text-base leading-relaxed text-charcoal/80">{H.escape(body2)}</p>
<p class="mt-6 flex flex-wrap gap-6 text-sm"><a href="/{'en/' if en else ''}factory/" class="text-maroon underline">{H.escape(link_f)}</a><a href="/katining/" class="text-maroon underline">{H.escape(link_k)}</a></p></div>
<div><h2 class="font-display text-3xl text-charcoal sm:text-4xl">{H.escape(head3)}</h2>
<p class="mt-4 text-base leading-relaxed text-charcoal/80">{H.escape(body3)}</p>
<p class="mt-6 text-sm"><a href="/{'en/' if en else ''}prices/" class="text-maroon underline">{'Price list' if en else 'قائمة الأسعار'}</a></p></div>
</div></section>
<section class="py-16 md:py-24"><div class="container-lux max-w-4xl">
<h2 class="font-display text-3xl text-charcoal sm:text-4xl">{H.escape(head4)}</h2>
<div class="mt-8">{faq}</div>
<p class="mt-8 text-sm"><a href="/{'en/' if en else ''}faq/" class="text-maroon underline">{'All questions' if en else 'كل الأسئلة'}</a></p>
</div></section>
</div>'''

FAQS_AR = [
 ("إزاي بتتحدد تكلفة الأثاث؟","بعد دراسة المساحة وتحديد التصميم والخامات بنعد عرض سعر تفصيلي. السعر بيعتمد على المقاسات والخامات والتشطيبات والاكسسوارات اللي تختارها."),
 ("مدة التصنيع قد إيه؟","بتختلف حسب حجم المشروع ونوع الخامات والتشطيبات، وبتتحدد بوضوح في عرض السعر قبل ما نبدأ."),
 ("بتصنّعوا بمقاسات خاصة؟","أيوه، كل اللي بنصنعه بالمقاس وبمقاسات مساحتك الفعلية، مش مقاسات جاهزة."),
 ("أقدر أختار الخامات والألوان؟","أيوه، بتختار من عينات الخامات والألوان، وفريقنا بيرشح اللي يناسب طبيعة الاستخدام والميزانية."),
 ("أقدر أزور المصنع؟","أيوه، اطلب زيارة وتشوف مراحل التصنيع والخامات على الطبيعة قبل ما تقرر."),
 ("الضمان وخدمة ما بعد البيع؟","الضمان من 5 لـ 10 سنين وتفاصيله بتتكتب في العقد مع كل مشروع، وخدمة ما بعد البيع بتكمل معاك بعد التسليم."),
]
FAQS_EN = [
 ("How is the cost of a piece decided?","After studying the space and agreeing the design and materials we prepare a detailed quotation. The price depends on dimensions, materials, finishes and the hardware you choose."),
 ("How long does manufacturing take?","It depends on the size of the project, the materials and the finishes, and it is stated clearly in the quotation before we start."),
 ("Do you build to custom dimensions?","Yes. Everything we make is built to measure, to your space's actual dimensions, not to standard sizes."),
 ("Can I choose materials and colours?","Yes. You choose from material and colour samples, and our team recommends what suits the use and the budget."),
 ("Can I visit the factory?","Yes. Ask for a visit and see the production stages and materials in person before you decide."),
 ("What about warranty and after-sales?","The warranty runs from 5 to 10 years, with its terms written into the contract for each project, and after-sales continues after handover."),
]
