/**
 * Ashraf Turdialiyev — profile content.
 * Source of truth: "Ashraf_Turdialiyev_Veb_Sayt_Malumotlari.docx".
 * The Uzbek (uz) strings are copied verbatim from that document; en / ru / tr are translations.
 */

export type Locale = 'uz' | 'en' | 'ru' | 'tr';
export type L = Record<Locale, string>;

export const LOCALES: Locale[] = ['uz', 'en', 'ru', 'tr'];

const L = (uz: string, en: string, ru: string, tr: string): L => ({ uz, en, ru, tr });

export const pick = (l: L | undefined, locale: string): string =>
  l ? l[(LOCALES.includes(locale as Locale) ? locale : 'uz') as Locale] : '';

export const ORCID = '0009-0002-2708-9976';
export const ORCID_URL = `https://orcid.org/${ORCID}`;
export const FREETOUR_URL = 'https://www.freetour.com/samarkand/free-tour-of-samarkand';

/* ------------------------------------------------------------------ */
/* UI strings                                                          */
/* ------------------------------------------------------------------ */

export const UI = {
  nav: {
    home: L('Bosh sahifa', 'Home', 'Главная', 'Ana sayfa'),
    about: L('Men haqimda', 'About', 'Обо мне', 'Hakkımda'),
    achievements: L('Yutuqlar', 'Achievements', 'Достижения', 'Başarılar'),
    experience: L('Tajriba', 'Experience', 'Опыт', 'Deneyim'),
    research: L('Ilmiy ishlar', 'Research', 'Наука', 'Araştırma'),
    travel: L('Sayohat', 'Travel', 'Путешествия', 'Seyahat'),
    globe: L('Globus', 'Globe', 'Глобус', 'Küre'),
    contact: L('Aloqa', 'Contact', 'Контакты', 'İletişim'),
  },
  hero: {
    eyebrow: L('Samarqand, O‘zbekiston', 'Samarkand, Uzbekistan', 'Самарканд, Узбекистан', 'Semerkant, Özbekistan'),
    name: 'Ashraf Turdialiyev',
    role: L(
      'Yosh mutaxassis va tadqiqotchi',
      'Young specialist & researcher',
      'Молодой специалист и исследователь',
      'Genç uzman ve araştırmacı'
    ),
    focus: L(
      'Moliya · Monetar siyosat · Iqtisodiy tahlil · Xalqaro hamkorlik · Tarixiy-madaniy turizm',
      'Finance · Monetary policy · Economic analysis · International cooperation · Historical-cultural tourism',
      'Финансы · Монетарная политика · Экономический анализ · Международное сотрудничество · Историко-культурный туризм',
      'Finans · Para politikası · Ekonomik analiz · Uluslararası iş birliği · Tarihî-kültürel turizm'
    ),
    now: L('Hozir', 'Right now', 'Сейчас', 'Şu anda'),
    nowText: L(
      'O‘zbekiston Respublikasi Markaziy banki Samarqand boshqarmasida amaliyotchi',
      'Intern at the Samarkand regional office of the Central Bank of Uzbekistan',
      'Стажёр в Самаркандском управлении Центрального банка Республики Узбекистан',
      'Özbekistan Merkez Bankası Semerkant Bölge Müdürlüğü’nde stajyer'
    ),
    ctaPrimary: L('Yutuqlarni ko‘rish', 'See achievements', 'Смотреть достижения', 'Başarıları gör'),
    ctaSecondary: L('Globusni ochish', 'Open the globe', 'Открыть глобус', 'Küreyi aç'),
    scroll: L('Pastga', 'Scroll', 'Вниз', 'Kaydır'),
  },
  sections: {
    about: L('Men haqimda', 'About me', 'Обо мне', 'Hakkımda'),
    education: L('Ta’lim va akademik yo‘l', 'Education & academic path', 'Образование и академический путь', 'Eğitim ve akademik yol'),
    achievements: L('Erishilgan natijalar va sertifikatlar', 'Results & certificates', 'Достигнутые результаты и сертификаты', 'Elde edilen sonuçlar ve sertifikalar'),
    experience: L('Kasbiy faoliyat va amaliy tajriba', 'Professional activity & practical experience', 'Профессиональная деятельность и практический опыт', 'Mesleki faaliyet ve pratik deneyim'),
    research: L('Ilmiy-tadqiqot faoliyati', 'Research activity', 'Научно-исследовательская деятельность', 'Bilimsel araştırma faaliyeti'),
    languages: L('Til bilish darajasi, ko‘nikmalar va shaxsiy sifatlar', 'Languages, skills & personal qualities', 'Знание языков, навыки и личные качества', 'Dil seviyesi, beceriler ve kişisel nitelikler'),
    interests: L('Qiziqishlar', 'Interests', 'Интересы', 'İlgi alanları'),
    travel: L('Xalqaro sayohatlar', 'International travel', 'Международные путешествия', 'Uluslararası seyahatler'),
    contact: L('Bog‘lanish', 'Get in touch', 'Связаться', 'İletişim'),
  },
  labels: {
    articles: L('ilmiy maqola', 'research articles', 'научных статей', 'bilimsel makale'),
    countries: L('davlat', 'countries', 'стран', 'ülke'),
    books: L('kitob o‘qilgan', 'books read', 'прочитанных книг', 'okunan kitap'),
    ielts: L('IELTS bali', 'IELTS band', 'балл IELTS', 'IELTS puanı'),
    place1: L('moliya olimpiadasi', 'finance olympiad', 'олимпиада по финансам', 'finans olimpiyatı'),
    bestStudent: L('«Yilning eng yaxshi o‘quvchisi»', '“Best student of the year”', '«Лучший ученик года»', '«Yılın en iyi öğrencisi»'),
    present: L('hozirgacha', 'present', 'настоящее время', 'günümüze'),
    viewAll: L('Hammasini ko‘rish', 'View all', 'Смотреть все', 'Tümünü gör'),
    openPdf: L('PDF ochish', 'Open PDF', 'Открыть PDF', 'PDF aç'),
    download: L('Yuklab olish', 'Download', 'Скачать', 'İndir'),
    close: L('Yopish', 'Close', 'Закрыть', 'Kapat'),
    language: L('Til', 'Language', 'Язык', 'Dil'),
    level: L('Daraja', 'Level', 'Уровень', 'Seviye'),
    note: L('Izoh', 'Note', 'Примечание', 'Not'),
    verified: L('Hujjat nusxasi', 'Document copy', 'Копия документа', 'Belge kopyası'),
    place: L('o‘rin', 'place', 'место', 'sıra'),
    original: L('Asl tilda', 'In original language', 'На языке оригинала', 'Orijinal dilde'),
    visited: L('Tashrif buyurilgan davlatlar', 'Countries visited', 'Посещённые страны', 'Ziyaret edilen ülkeler'),
    exploreGlobe: L('3D globusda ko‘rish', 'See on the 3D globe', 'Смотреть на 3D-глобусе', '3D küre üzerinde gör'),
    qualities: L('Shaxsiy fazilatlar', 'Personal qualities', 'Личные качества', 'Kişisel nitelikler'),
    tech: L('Texnik va kasbiy ko‘nikmalar', 'Technical & professional skills', 'Технические и профессиональные навыки', 'Teknik ve mesleki beceriler'),
    langs: L('Xorijiy tillarni bilish darajasi', 'Foreign language proficiency', 'Уровень владения иностранными языками', 'Yabancı dil seviyesi'),
    currentTopic: L('Joriy asosiy tadqiqot mavzusi', 'Current main research topic', 'Текущая основная тема исследования', 'Güncel ana araştırma konusu'),
    supervisor: L('Ilmiy rahbar', 'Scientific supervisor', 'Научный руководитель', 'Bilimsel danışman'),
    journalLine: L('Jurnal', 'Journal', 'Журнал', 'Dergi'),
    certificateOfPub: L('Nashr sertifikati', 'Publication certificate', 'Сертификат публикации', 'Yayın sertifikası'),
    readArticle: L('Maqolani o‘qish', 'Read article', 'Читать статью', 'Makaleyi oku'),
    seeDoi: L('DOI', 'DOI', 'DOI', 'DOI'),
    mapHint: L('Globusni aylantiring va davlatlarni tanlang', 'Drag the globe and pick a country', 'Вращайте глобус и выбирайте страну', 'Küreyi döndürün ve bir ülke seçin'),
    backTop: L('Yuqoriga', 'Back to top', 'Наверх', 'Yukarı'),
    rights: L('Barcha huquqlar himoyalangan.', 'All rights reserved.', 'Все права защищены.', 'Tüm hakları saklıdır.'),
    contactCta: L('Hamkorlik, ilmiy muloqot yoki savollar uchun yozing.', 'Write to me about collaboration, research or questions.', 'Пишите по вопросам сотрудничества, науки и других вопросов.', 'İş birliği, bilimsel diyalog veya sorular için yazın.'),
    writeMe: L('Xabar yuborish', 'Send a message', 'Написать сообщение', 'Mesaj gönder'),
    aboutShort: L('Batafsil', 'Read more', 'Подробнее', 'Daha fazla'),
  },
};

/* ------------------------------------------------------------------ */
/* 1. About                                                            */
/* ------------------------------------------------------------------ */

export const ABOUT: L[] = [
  L(
    'Ashraf Turdialiyev 2004-yil 15-iyulda O‘zbekiston Respublikasi Samarqand viloyati Nurobod tumaniga qarashli Sazag‘on qishlog‘ida tug‘ilib o‘sgan. Bolaligidan ilm-fanga, tarixiy jarayonlarni o‘rganishga hamda aniq fanlarga nisbatan kuchli qiziqish va mas’uliyat bilan yondashgan yosh mutaxassis va tadqiqotchidir.',
    'Ashraf Turdialiyev was born and raised on 15 July 2004 in the village of Sazag‘on, Nurobod district, Samarkand region of the Republic of Uzbekistan. From childhood he has approached science, the study of historical processes and the exact sciences with strong interest and a sense of responsibility — a young specialist and researcher.',
    'Ашраф Турдиалиев родился и вырос 15 июля 2004 года в селе Сазагон Нуробадского района Самаркандской области Республики Узбекистан. С детства он относится к науке, изучению исторических процессов и точным наукам с большим интересом и чувством ответственности — это молодой специалист и исследователь.',
    'Ashraf Turdialiyev, 15 Temmuz 2004’te Özbekistan Cumhuriyeti Semerkant vilayeti Nurabad ilçesine bağlı Sazağon köyünde doğup büyümüştür. Çocukluğundan beri bilime, tarihî süreçlerin incelenmesine ve kesin bilimlere güçlü bir ilgi ve sorumluluk duygusuyla yaklaşan genç bir uzman ve araştırmacıdır.'
  ),
  L(
    'Hozirgi kunda u moliya, monetar siyosat, iqtisodiy tahlil, xalqaro hamkorlik va tarixiy-madaniy turizm yo‘nalishlarida nazariy bilimlarini amaliyot bilan uyg‘unlashtirgan holda faoliyat olib bormoqda.',
    'Today he works in finance, monetary policy, economic analysis, international cooperation and historical-cultural tourism, combining theoretical knowledge with practice.',
    'В настоящее время он работает в сферах финансов, монетарной политики, экономического анализа, международного сотрудничества и историко-культурного туризма, сочетая теоретические знания с практикой.',
    'Günümüzde finans, para politikası, ekonomik analiz, uluslararası iş birliği ve tarihî-kültürel turizm alanlarında kuramsal bilgisini pratikle birleştirerek faaliyet göstermektedir.'
  ),
];

/* ------------------------------------------------------------------ */
/* 2. Education                                                        */
/* ------------------------------------------------------------------ */

export interface EducationItem {
  id: string;
  org: L;
  period: L;
  text: L;
  logo?: string;
  current?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'samisi',
    org: L('Samarqand iqtisodiyot va servis instituti', 'Samarkand Institute of Economics and Service', 'Самаркандский институт экономики и сервиса', 'Semerkant Ekonomi ve Hizmet Enstitüsü'),
    period: L('2023-yil avgust — hozirgacha', 'August 2023 — present', 'Август 2023 — настоящее время', 'Ağustos 2023 — günümüze'),
    logo: '/images/profile/logo-samisi.webp',
    current: true,
    text: L(
      '2023-yil avgust oyida davlat imtihonlarida qayta ishtirok etib, o‘zining asosiy kasbiy qiziqishiga mos bo‘lgan Toshkent davlat iqtisodiyot universiteti Samarqand filialining «Moliya va moliyaviy texnologiyalar» yo‘nalishiga davlat granti asosida o‘qishga qabul qilindi. 2026-yilda O‘zbekiston Respublikasi Prezidenti farmoni bilan oliy ta’lim muassasalarini optimallashtirish yuzasidan amalga oshirilgan chora-tadbirlar doirasida mazkur filial Samarqand iqtisodiyot va servis institutiga qo‘shib yuborildi. Shu munosabat bilan Ashraf Turdialiyev hozirgi kunda Samarqand iqtisodiyot va servis institutining «Moliya va moliyaviy texnologiyalar» yo‘nalishi 4-bosqichida tahsilini muvaffaqiyatli davom ettirmoqda.',
      'In August 2023 he retook the state exams and, in line with his main professional interest, was admitted on a state grant to the “Finance and Financial Technologies” programme of the Samarkand branch of Tashkent State University of Economics. In 2026, under a decree of the President of the Republic of Uzbekistan on optimising higher education institutions, this branch was merged into the Samarkand Institute of Economics and Service. Accordingly, Ashraf Turdialiyev is now successfully continuing his studies in the 4th year of the “Finance and Financial Technologies” programme at the Samarkand Institute of Economics and Service.',
      'В августе 2023 года он повторно сдал государственные экзамены и, в соответствии со своим основным профессиональным интересом, был принят на государственный грант на направление «Финансы и финансовые технологии» Самаркандского филиала Ташкентского государственного экономического университета. В 2026 году в рамках мер по оптимизации высших учебных заведений, проведённых указом Президента Республики Узбекистан, этот филиал был присоединён к Самаркандскому институту экономики и сервиса. В связи с этим Ашраф Турдиалиев в настоящее время успешно продолжает обучение на 4-м курсе направления «Финансы и финансовые технологии» Самаркандского института экономики и сервиса.',
      'Ağustos 2023’te devlet sınavlarına yeniden katılarak asıl mesleki ilgisine uygun olan Taşkent Devlet İktisat Üniversitesi Semerkant Şubesi’nin «Finans ve Finansal Teknolojiler» bölümüne devlet bursuyla kabul edildi. 2026’da Özbekistan Cumhurbaşkanı kararnamesiyle yükseköğretim kurumlarının optimize edilmesi kapsamında bu şube Semerkant Ekonomi ve Hizmet Enstitüsü’ne bağlandı. Bu nedenle Ashraf Turdialiyev şu anda Semerkant Ekonomi ve Hizmet Enstitüsü’nün «Finans ve Finansal Teknolojiler» bölümünde 4. sınıf eğitimini başarıyla sürdürmektedir.'
    ),
  },
  {
    id: 'tdiu',
    org: L('Toshkent davlat iqtisodiyot universiteti Samarqand filiali', 'Tashkent State University of Economics, Samarkand branch', 'Ташкентский государственный экономический университет, Самаркандский филиал', 'Taşkent Devlet İktisat Üniversitesi Semerkant Şubesi'),
    period: L('2022–2023-yillar', '2022–2023', '2022–2023 годы', '2022–2023'),
    logo: '/images/profile/logo-tdiu.webp',
    text: L(
      '2022-yilda mazkur oliygohning «Raqamli iqtisodiyot» yo‘nalishiga o‘qishga kirib, bir o‘quv yili davomida tahsil oldi va zamonaviy iqtisodiyot hamda raqamli texnologiyalar asoslarini o‘zlashtirdi, ammo qiziqishlari o‘zgarib bu o‘qishni tashlab, kelasi yil moliya yo‘nalishiga davlat granti asosida kiradi. ',
      'In 2022 he enrolled in this university’s “Digital Economy” programme, studied for one academic year and mastered the fundamentals of the modern economy and digital technologies; but as his interests changed he left that programme and the following year entered the finance programme on a state grant.',
      'В 2022 году он поступил в этот вуз на направление «Цифровая экономика», проучился один учебный год и освоил основы современной экономики и цифровых технологий, однако интересы изменились, он оставил это обучение и на следующий год поступил на направление «Финансы» на государственный грант.',
      '2022’de bu yükseköğretim kurumunun «Dijital Ekonomi» bölümüne girerek bir akademik yıl öğrenim gördü, modern ekonominin ve dijital teknolojilerin temellerini öğrendi; ancak ilgi alanları değişince bu eğitimi bırakıp ertesi yıl devlet bursuyla finans bölümüne girdi.'
    ),
  },
  {
    id: 'school',
    org: L('Nurobod tumani Sazag‘on qishlog‘idagi 10-sonli umumta’lim maktabi', 'School No. 10, Sazag‘on village, Nurobod district', 'Общеобразовательная школа № 10, село Сазагон, Нуробадский район', 'Nurabad ilçesi Sazağon köyündeki 10 numaralı genel eğitim okulu'),
    period: L('2011–2022-yillar', '2011–2022', '2011–2022 годы', '2011–2022'),
    text: L(
      '2011-yildan boshlab ushbu maktabda tahsil olib, namunali xulqi va yuqori o‘zlashtirish ko‘rsatkichlari bilan tengdoshlariga o‘rnak bo‘ldi. Maktab davomida 8 marotaba «Yilning eng yaxshi o‘quvchisi» maqtov yorlig‘i va esdalik sovg‘alari bilan taqdirlangan, shuningdek sinf sardori sifatida tashkilotchilik va yetakchilik ko‘nikmalarini shakllantirgan. Maktab davrida dastlab tarix faniga alohida mehr qo‘yib, 5-, 6- va 7-sinflarda tarix fanidan o‘tkazilgan fan olimpiadalarida tuman hamda viloyat miqyosida faxrli o‘rinlarni egallagan. Keyinchalik uning ilmiy qiziqishlari matematika va ingliz tili yo‘nalishlariga kengayib, 9-, 10- va 11-sinflarda tuman bosqichida faxrli 1- va 2-o‘rinlarni, 11-sinfda esa viloyat bosqichida faxrli 2-o‘rinni qo‘lga kiritgan. Shuningdek, turli o‘quv markazlari tomonidan tashkil etilgan fan musobaqalarida ham muntazam ravishda sovrindor bo‘lib kelgan.',
      'Studying at this school since 2011, he set an example to his peers with exemplary conduct and high academic performance. During school he received the “Best student of the year” certificate of merit and commemorative gifts 8 times, and as class president he developed organisational and leadership skills. At school he first devoted special love to history, taking honourable places at district and regional level in history olympiads in grades 5, 6 and 7. Later his scientific interests expanded to mathematics and English; in grades 9, 10 and 11 he won honourable 1st and 2nd places at district level, and in grade 11 an honourable 2nd place at regional level. He has also regularly been a prize-winner in subject contests organised by various learning centres.',
      'Обучаясь в этой школе с 2011 года, он был примером для сверстников благодаря образцовому поведению и высокой успеваемости. За время учёбы 8 раз награждался грамотой «Лучший ученик года» и памятными подарками, а будучи старостой класса сформировал организаторские и лидерские навыки. В школьные годы он особенно полюбил историю и занимал почётные места на районном и областном уровнях в олимпиадах по истории в 5, 6 и 7 классах. Позднее его научные интересы расширились до математики и английского языка: в 9, 10 и 11 классах он занимал почётные 1-е и 2-е места на районном этапе, а в 11 классе — почётное 2-е место на областном этапе. Он также регулярно становился призёром предметных конкурсов, организованных различными учебными центрами.',
      '2011’den itibaren bu okulda öğrenim görerek örnek davranışı ve yüksek başarı göstergeleriyle akranlarına örnek oldu. Okul boyunca 8 kez «Yılın en iyi öğrencisi» takdir belgesi ve hatıra hediyeleriyle ödüllendirildi; ayrıca sınıf başkanı olarak organizasyon ve liderlik becerilerini geliştirdi. Okul döneminde önce tarih dersine özel sevgi duyarak 5., 6. ve 7. sınıflarda tarih olimpiyatlarında ilçe ve vilayet düzeyinde onurlu dereceler elde etti. Daha sonra bilimsel ilgisi matematik ve İngilizceye genişleyerek 9., 10. ve 11. sınıflarda ilçe aşamasında onurlu 1. ve 2.’liği, 11. sınıfta ise vilayet aşamasında onurlu 2.’liği kazandı. Ayrıca çeşitli eğitim merkezlerinin düzenlediği bilim yarışmalarında da düzenli olarak ödül aldı.'
    ),
  },
];

/* ------------------------------------------------------------------ */
/* 3. Experience                                                       */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  id: string;
  org: L;
  period: L;
  text: L;
  images?: string[];
  link?: { href: string; label: string };
  current?: boolean;
  type: 'FINANCE' | 'GUIDE' | 'INTL' | 'TEACH';
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'cbu',
    type: 'FINANCE',
    current: true,
    org: L('O‘zbekiston Respublikasi Markaziy banki Samarqand boshqarmasi', 'Central Bank of the Republic of Uzbekistan — Samarkand regional office', 'Центральный банк Республики Узбекистан — Самаркандское управление', 'Özbekistan Cumhuriyeti Merkez Bankası Semerkant Bölge Müdürlüğü'),
    period: L('2026-yil sentabr — hozirgacha', 'September 2026 — present', 'Сентябрь 2026 — настоящее время', 'Eylül 2026 — günümüze'),
    images: ['/images/profile/forum-speaker.webp', '/images/profile/forum-group.webp', '/images/profile/forum-slide.webp'],
    text: L(
      '2026-yil sentabr oyida O‘zbekiston Respublikasi Markaziy banki stipendiyasi va amaliyot dasturi tanlovida muvaffaqiyatli g‘olib bo‘lib, hozirgi kunda Markaziy bankning Samarqand viloyati boshqarmasi To‘lov tizimi bo‘limida amaliyot o‘tamoqda. Ushbu jarayonda universitetda egallangan nazariy moliya va bank ishi bilimlarini real moliyaviy tizimda qo‘llash tajribasini orttirmoqda. Shuningdek, O‘zbekistonda islomiy bank faoliyati yo‘lga qo‘yilishi munosabati bilan tashkil etilgan «Samarkand Islamic Finance Forum 2026» xalqaro forumida Markaziy bank nomidan faol ishtirok etib, xalqaro mutaxassislar bilan tajriba va fikr almashish hamda professional networking aloqalarini kengaytirdi.',
      'In September 2026 he won the competition for the Central Bank of the Republic of Uzbekistan scholarship and internship programme and is now completing an internship in the Payment Systems Division of the Central Bank’s Samarkand regional office. In this process he gains experience applying the theoretical finance and banking knowledge acquired at university within a real financial system. He also took an active part, on behalf of the Central Bank, in the international forum “Samarkand Islamic Finance Forum 2026”, organised in connection with the launch of Islamic banking in Uzbekistan, exchanging experience and ideas with international experts and expanding his professional networking.',
      'В сентябре 2026 года он успешно победил в конкурсе на стипендию и программу стажировки Центрального банка Республики Узбекистан и в настоящее время проходит стажировку в отделе платёжных систем Самаркандского областного управления Центрального банка. В ходе этого он приобретает опыт применения теоретических знаний по финансам и банковскому делу, полученных в университете, в реальной финансовой системе. Кроме того, он активно участвовал от имени Центрального банка в международном форуме «Samarkand Islamic Finance Forum 2026», организованном в связи с запуском исламской банковской деятельности в Узбекистане, обменивался опытом и мнениями с международными специалистами и расширил профессиональные связи.',
      'Eylül 2026’da Özbekistan Cumhuriyeti Merkez Bankası burs ve staj programı yarışmasını başarıyla kazanarak şu anda Merkez Bankası Semerkant vilayet müdürlüğünün Ödeme Sistemleri Bölümü’nde staj yapmaktadır. Bu süreçte üniversitede edindiği kuramsal finans ve bankacılık bilgilerini gerçek finansal sistemde uygulama deneyimi kazanmaktadır. Ayrıca Özbekistan’da İslami bankacılık faaliyetinin başlatılması vesilesiyle düzenlenen «Samarkand Islamic Finance Forum 2026» uluslararası forumuna Merkez Bankası adına aktif olarak katılmış, uluslararası uzmanlarla deneyim ve fikir alışverişinde bulunmuş, profesyonel networking bağlantılarını genişletmiştir.'
    ),
  },
  {
    id: 'guide',
    type: 'GUIDE',
    current: true,
    org: L('Mustaqil gid (Self-operated Tour Guide) — Samarqand', 'Independent guide (Self-operated Tour Guide) — Samarkand', 'Независимый гид (Self-operated Tour Guide) — Самарканд', 'Bağımsız rehber (Self-operated Tour Guide) — Semerkant'),
    period: L('2026-yil — hozirgacha', '2026 — present', '2026 — настоящее время', '2026 — günümüze'),
    images: ['/images/profile/freetour.webp'],
    link: { href: FREETOUR_URL, label: 'freetour.com' },
    text: L(
      'Boy tarixiy merosga ega Samarqand shahrida mustaqil gid sifatida faoliyat yuritib, dunyoning turli burchaklaridan tashrif buyurgan xorijiy sayyohlarga shaharning ko‘p asrlik tarixi, me’moriy obidalari va madaniyatini ingliz tilida tanishtirib kelmoqda. Xizmatlarini xalqaro freetour.com platformasi orqali yo‘lga qo‘ygan.',
      'Working as an independent guide in Samarkand, a city of rich historical heritage, he introduces foreign tourists from all over the world to the city’s centuries-old history, architectural monuments and culture in English. He has set up his services through the international freetour.com platform.',
      'Работая независимым гидом в Самарканде — городе с богатым историческим наследием, он знакомит иностранных туристов со всего мира с многовековой историей города, архитектурными памятниками и культурой на английском языке. Свои услуги он наладил через международную платформу freetour.com.',
      'Zengin tarihî mirasa sahip Semerkant şehrinde bağımsız rehber olarak çalışarak dünyanın dört bir yanından gelen yabancı turistlere şehrin yüzyıllık tarihini, mimari anıtlarını ve kültürünü İngilizce olarak tanıtmaktadır. Hizmetlerini uluslararası freetour.com platformu üzerinden yürütmektedir.'
    ),
  },
  {
    id: 'intl',
    type: 'INTL',
    org: L('Toshkent davlat iqtisodiyot universiteti Samarqand filiali — Xalqaro hamkorlik bo‘limi', 'Tashkent State University of Economics, Samarkand branch — International Cooperation Department', 'Ташкентский государственный экономический университет, Самаркандский филиал — отдел международного сотрудничества', 'Taşkent Devlet İktisat Üniversitesi Semerkant Şubesi — Uluslararası İş Birliği Bölümü'),
    period: L('2024–2025-yillar', '2024–2025', '2024–2025 годы', '2024–2025'),
    images: ['/images/profile/central-bank.webp', '/images/profile/japan-forum.webp'],
    text: L(
      'Xalqaro hamkorlik bo‘limida uslubchi lavozimida ishlab, xorijiy oliy ta’lim muassasalari bilan hamkorlik shartnomalari, rasmiy hujjatlar yuritish va diplomatik muloqot ko‘nikmalarini rivojlantirdi. 2024-yilda TDIU Samarqand filiali nomidan «Japan Education Forum Tashkent 2024» xalqaro ta’lim forumida ishtirok etdi.',
      'Working as a methodologist in the International Cooperation Department, he developed skills in cooperation agreements with foreign higher education institutions, official document management and diplomatic communication. In 2024 he took part in the international education forum “Japan Education Forum Tashkent 2024” on behalf of the Samarkand branch of TSUE.',
      'Работая методистом в отделе международного сотрудничества, он развил навыки работы с соглашениями о сотрудничестве с зарубежными вузами, ведения официальной документации и дипломатического общения. В 2024 году он участвовал от имени Самаркандского филиала ТГЭУ в международном образовательном форуме «Japan Education Forum Tashkent 2024».',
      'Uluslararası İş Birliği Bölümü’nde metodist olarak çalışarak yabancı yükseköğretim kurumlarıyla iş birliği sözleşmeleri, resmî belge yönetimi ve diplomatik iletişim becerilerini geliştirdi. 2024’te TDİÜ Semerkant Şubesi adına «Japan Education Forum Tashkent 2024» uluslararası eğitim forumuna katıldı.'
    ),
  },
  {
    id: 'ziyo',
    type: 'TEACH',
    org: L('«Ziyo ta’lim» o‘quv markazi (Samarqand)', '“Ziyo ta’lim” learning centre (Samarkand)', 'Учебный центр «Зиё таълим» (Самарканд)', '«Ziyo ta’lim» eğitim merkezi (Semerkant)'),
    period: L('2022–2024-yillar', '2022–2024', '2022–2024 годы', '2022–2024'),
    text: L(
      'Yoshlarga matematika va ingliz tili fanlaridan saboq berish orqali o‘zining ilk kasbiy faoliyatini boshladi. Ushbu davrda pedagogik yondashuv, auditoriya bilan ishlash va ommaviy nutq ko‘nikmalarini shakllantirdi.',
      'He began his first professional activity by teaching young people mathematics and English. During this period he developed a pedagogical approach, skills in working with an audience and public speaking.',
      'Свою первую профессиональную деятельность он начал, обучая молодёжь математике и английскому языку. В этот период он сформировал педагогический подход, навыки работы с аудиторией и публичных выступлений.',
      'İlk mesleki faaliyetine gençlere matematik ve İngilizce dersleri vererek başladı. Bu dönemde pedagojik yaklaşım, kitleyle çalışma ve topluluk önünde konuşma becerilerini geliştirdi.'
    ),
  },
];

/* ------------------------------------------------------------------ */
/* 4. Research                                                         */
/* ------------------------------------------------------------------ */

export const RESEARCH_INTRO: L = L(
  'Oliy ta’lim muassasasida o‘qish jarayonida iqtisodiyot va moliya fanlariga bo‘lgan qiziqishi yanada chuqurlashdi. Ayniqsa, Daron Ajemo‘g‘li va Jeyms Robinsonning «Why Nations Fail» hamda Charlz Uilanning «Naked Economics» asarlarini mutolaa qilganidan so‘ng iqtisodiy jarayonlarni tizimli tahlil qilish va ilmiy izlanishlar olib borishga jiddiy kirishdi.',
  'While studying at university his interest in economics and finance deepened further. In particular, after reading “Why Nations Fail” by Daron Acemoglu and James Robinson and “Naked Economics” by Charles Wheelan, he seriously began to analyse economic processes systematically and to carry out scientific research.',
  'В период учёбы в вузе его интерес к экономике и финансам ещё более углубился. В частности, после прочтения книг «Why Nations Fail» Дарона Аджемоглу и Джеймса Робинсона и «Naked Economics» Чарльза Уилана он серьёзно занялся системным анализом экономических процессов и научными исследованиями.',
  'Yükseköğretim sürecinde iktisat ve finansa olan ilgisi daha da derinleşti. Özellikle Daron Acemoğlu ve James Robinson’ın «Why Nations Fail» ile Charles Wheelan’ın «Naked Economics» eserlerini okuduktan sonra ekonomik süreçleri sistemli biçimde analiz etmeye ve bilimsel araştırmalar yürütmeye ciddi şekilde başladı.'
);

export const RESEARCH_POINTS: { title: L; text: L }[] = [
  {
    title: L('Moliya olimpiadasi yutug‘i', 'Finance olympiad success', 'Успех на олимпиаде по финансам', 'Finans olimpiyatı başarısı'),
    text: L(
      'Universitetlararo o‘tkazilgan moliya olimpiadasida faxrli 1-o‘rinni egallab, musobaqaning respublika bosqichida munosib ishtirok etdi.',
      'Taking an honourable 1st place in the inter-university finance olympiad, he took a worthy part in the republican stage of the competition.',
      'Заняв почётное 1-е место в межвузовской олимпиаде по финансам, он достойно выступил на республиканском этапе соревнования.',
      'Üniversiteler arası finans olimpiyatında onurlu 1. sırayı alarak yarışmanın cumhuriyet aşamasına layıkıyla katıldı.'
    ),
  },
  {
    title: L('Ilmiy hamkorlik va yo‘nalishlar', 'Scientific cooperation and directions', 'Научное сотрудничество и направления', 'Bilimsel iş birliği ve yönelimler'),
    text: L(
      'Ilmiy rahbari PhD Ahrorov Zarif bilan hamkorlikda moliyaviy inqirozlar, inflyatsiya jarayonlari, soliq va monetar siyosat hamda Markaziy bankning milliy iqtisodiyotdagi o‘rni mavzularida tadqiqotlar olib bormoqda.',
      'Together with his scientific supervisor PhD Zarif Ahrorov he conducts research on financial crises, inflation processes, tax and monetary policy, and the role of the Central Bank in the national economy.',
      'Совместно с научным руководителем PhD Ахроровым Зарифом он ведёт исследования по темам финансовых кризисов, инфляционных процессов, налоговой и монетарной политики, а также роли Центрального банка в национальной экономике.',
      'Bilimsel danışmanı PhD Ahrorov Zarif ile iş birliği içinde finansal krizler, enflasyon süreçleri, vergi ve para politikası ile Merkez Bankası’nın ulusal ekonomideki rolü konularında araştırmalar yürütmektedir.'
    ),
  },
  {
    title: L('Ilmiy nashrlar', 'Scientific publications', 'Научные публикации', 'Bilimsel yayınlar'),
    text: L(
      'Shu kungacha xalqaro va mahalliy ilmiy jurnallarda 15 dan ortiq ilmiy maqolalari chop etilgan.',
      'To date, more than 15 of his scientific articles have been published in international and local scientific journals.',
      'К настоящему времени в международных и местных научных журналах опубликовано более 15 его научных статей.',
      'Bugüne kadar uluslararası ve yerel bilimsel dergilerde 15’ten fazla bilimsel makalesi yayımlanmıştır.'
    ),
  },
];

export const RESEARCH_TOPIC: L = L(
  '«O‘zbekistonda monetar siyosatni yanada takomillashtirish» — pul-kredit mexanizmlari samaradorligini oshirish va makroiqtisodiy barqarorlikni ta’minlash masalalariga bag‘ishlangan ilmiy izlanish.',
  '“Further improving monetary policy in Uzbekistan” — research devoted to increasing the effectiveness of monetary-credit mechanisms and ensuring macroeconomic stability.',
  '«Дальнейшее совершенствование монетарной политики в Узбекистане» — научное исследование, посвящённое повышению эффективности денежно-кредитных механизмов и обеспечению макроэкономической стабильности.',
  '«Özbekistan’da para politikasının daha da geliştirilmesi» — para-kredi mekanizmalarının etkinliğini artırma ve makroekonomik istikrarı sağlama konularına adanmış bilimsel çalışma.'
);

/** Published articles — titles/journals are kept in the original language of the paper. */
export interface Article {
  id: string;
  title: string;
  journal: string;
  year: number;
  month?: string;
  doi?: string;
  coAuthors: string;
  lang: 'EN' | 'UZ' | 'RU';
  pdf: string;
  thumb: string;
  certificate: string;
  certificateThumb: string;
}

const art = (n: number) => ({
  pdf: `/documents/articles/article-${String(n).padStart(2, '0')}.pdf`,
  thumb: `/documents/thumbs/article-${String(n).padStart(2, '0')}.webp`,
  certificate: `/documents/certificates/publication-cert-${String(n).padStart(2, '0')}.pdf`,
  certificateThumb: `/documents/thumbs/publication-cert-${String(n).padStart(2, '0')}.webp`,
});

export const ARTICLES: Article[] = [
  { id: 'a1', title: 'Characteristics of Tax Incentives in Service Enterprises', journal: 'American Journal of Business Practice, Vol. 2, No. 2', year: 2025, month: '02', coAuthors: 'Z. Ahrorov', lang: 'EN', ...art(1) },
  { id: 'a2', title: 'Moliyaviy inqirozlar, ularning sabablari va ularning mamlakatlar iqtisodiyotiga ta’siri', journal: 'New Renaissance, Vol. 1, Issue 10', year: 2024, month: '12', doi: '10.5281/zenodo.14277901', coAuthors: 'Z. Ahrorov, N. Xasatullayev', lang: 'UZ', ...art(2) },
  { id: 'a3', title: 'Nega 1 dollar 7 so‘m emas', journal: 'Modern Science and Research, Vol. 3, Issue 12', year: 2024, month: '12', doi: '10.5281/zenodo.14307518', coAuthors: 'N. Xasatullayev', lang: 'UZ', ...art(3) },
  { id: 'a4', title: 'Налогообложение банковской деятельности', journal: 'Образование, наука и инновационные идеи в мире', year: 2025, coAuthors: 'Sh. Xujamurotov', lang: 'RU', ...art(4) },
  { id: 'a5', title: 'The Effect of Government Spending on Economic Growth', journal: 'Journal of New Century Innovations, Vol. 76, Issue 1', year: 2025, month: '05', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(5) },
  { id: 'a6', title: 'The Role of Commercial Banks in Investment Activity: Trends, Problems and Solutions', journal: 'Ta’lim innovatsiyasi va integratsiyasi, No. 45', year: 2025, month: '05', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(6) },
  { id: 'a7', title: 'How Inflation Affects Investment Strategies', journal: 'World Scientific Research Journal, Vol. 39, Issue 1', year: 2025, month: '05', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(7) },
  { id: 'a8', title: 'Islamic Insurance — Takaful: Principles and Opportunities', journal: 'Tadqiqotlar, No. 60 (4-to‘plam)', year: 2025, month: '04', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(8) },
  { id: 'a9', title: 'How Geopolitical Tensions React to Financial Markets', journal: 'Tadqiqotlar, No. 60 (4-to‘plam)', year: 2025, month: '04', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(9) },
  { id: 'a10', title: 'Central Banks’ Interest Rate Policy and the Fight Against Inflation', journal: 'Tadqiqotlar, No. 60 (4-to‘plam)', year: 2025, month: '04', coAuthors: 'Sh. Khujamurotov', lang: 'EN', ...art(10) },
  { id: 'a11', title: 'O‘zbekistonda moliya bozorlari islohotlari', journal: 'Tadqiqotlar, No. 60 (4-to‘plam)', year: 2025, month: '04', coAuthors: 'Sh. Khujamurotov', lang: 'UZ', ...art(11) },
];

/* ------------------------------------------------------------------ */
/* 5. Languages, skills, qualities                                     */
/* ------------------------------------------------------------------ */

export const LANGUAGES_INTRO: L = L(
  'Ona tili — o‘zbek tili bo‘lib, maktab va universitet ta’limini shu tilda olgan. Bundan tashqari, bir nechta xorijiy tillarni o‘zlashtirgan:',
  'His mother tongue is Uzbek, and he received his school and university education in it. In addition, he has mastered several foreign languages:',
  'Родной язык — узбекский, на нём он получил школьное и университетское образование. Кроме того, он освоил несколько иностранных языков:',
  'Ana dili Özbekçedir; okul ve üniversite eğitimini bu dilde almıştır. Bunun yanı sıra birkaç yabancı dili de öğrenmiştir:'
);

export interface LanguageRow {
  name: L;
  level: L;
  note: L;
  pct: number;
}

export const LANGUAGES: LanguageRow[] = [
  {
    name: L('O‘zbek tili', 'Uzbek', 'Узбекский язык', 'Özbekçe'),
    level: L('Ona tili', 'Native', 'Родной', 'Ana dili'),
    note: L('Erkin og‘zaki va yozma rasmiy-ilmiy muloqot', 'Fluent spoken and written formal-academic communication', 'Свободное устное и письменное официально-научное общение', 'Akıcı sözlü ve yazılı resmî-bilimsel iletişim'),
    pct: 100,
  },
  {
    name: L('Ingliz tili', 'English', 'Английский язык', 'İngilizce'),
    level: L('B2', 'B2', 'B2', 'B2'),
    note: L('IELTS 6.5 sertifikati (2026-yil); ilmiy maqolalar va xalqaro gidlik tajribasi', 'IELTS 6.5 certificate (2026); scientific articles and international guiding experience', 'Сертификат IELTS 6.5 (2026 год); научные статьи и опыт международного гида', 'IELTS 6.5 sertifikası (2026); bilimsel makaleler ve uluslararası rehberlik deneyimi'),
    pct: 72,
  },
  {
    name: L('Rus tili', 'Russian', 'Русский язык', 'Rusça'),
    level: L('B1', 'B1', 'B1', 'B1'),
    note: L('Maktab va universitet dasturlari asosida o‘zlashtirilgan', 'Learned through school and university programmes', 'Освоен по школьным и университетским программам', 'Okul ve üniversite programları kapsamında öğrenilmiştir'),
    pct: 55,
  },
  {
    name: L('Turk tili', 'Turkish', 'Турецкий язык', 'Türkçe'),
    level: L('B1', 'B1', 'B1', 'B1'),
    note: L('Onlayn va oflayn kurslar orqali o‘rganilgan', 'Learned through online and offline courses', 'Изучен на онлайн- и офлайн-курсах', 'Çevrim içi ve yüz yüze kurslarla öğrenilmiştir'),
    pct: 55,
  },
  {
    name: L('Nemis tili', 'German', 'Немецкий язык', 'Almanca'),
    level: L('A2', 'A2', 'A2', 'A2'),
    note: L('Onlayn va oflayn kurslar orqali boshlang‘ich muloqot darajasida o‘rganilgan', 'Learned at a basic conversational level through online and offline courses', 'Изучен на начальном разговорном уровне на онлайн- и офлайн-курсах', 'Çevrim içi ve yüz yüze kurslarla temel konuşma düzeyinde öğrenilmiştir'),
    pct: 35,
  },
];

export const SKILLS: { title: L; text: L }[] = [
  {
    title: L('Ofis dasturlari', 'Office software', 'Офисные программы', 'Ofis programları'),
    text: L(
      'Microsoft Office paketi (MS Word, MS Excel, MS PowerPoint) dasturlarida a’lo darajada ishlaydi.',
      'Works at an excellent level in the Microsoft Office suite (MS Word, MS Excel, MS PowerPoint).',
      'Отлично работает в пакете Microsoft Office (MS Word, MS Excel, MS PowerPoint).',
      'Microsoft Office paketinde (MS Word, MS Excel, MS PowerPoint) mükemmel düzeyde çalışır.'
    ),
  },
  {
    title: L('Moliyaviy va elektron hujjat tizimlari', 'Financial and electronic document systems', 'Финансовые системы и системы электронного документооборота', 'Finansal ve elektronik belge sistemleri'),
    text: L(
      '1C buxgalteriya-moliyaviy dasturi hamda EDU.IJRO.GOV elektron hujjat aylanishi tizimida ishlash ko‘nikmasiga ega.',
      'Has the skill of working in the 1C accounting-financial software and the EDU.IJRO.GOV electronic document management system.',
      'Имеет навыки работы в бухгалтерско-финансовой программе 1С и в системе электронного документооборота EDU.IJRO.GOV.',
      '1C muhasebe-finans programında ve EDU.IJRO.GOV elektronik belge dolaşımı sisteminde çalışma becerisine sahiptir.'
    ),
  },
  {
    title: L('Hujjat yuritish', 'Document management', 'Делопроизводство', 'Evrak yönetimi'),
    text: L(
      'Buyruq, shartnoma, memorandum va boshqa rasmiy-me’yoriy hujjatlarni tayyorlash hamda rasmiylashtirish tajribasi.',
      'Experience in preparing and formalising orders, contracts, memoranda and other official and regulatory documents.',
      'Опыт подготовки и оформления приказов, договоров, меморандумов и других официальных и нормативных документов.',
      'Emir, sözleşme, mutabakat zaptı ve diğer resmî-normatif belgeleri hazırlama ve resmîleştirme deneyimi.'
    ),
  },
];

export const QUALITIES: L = L(
  'Mehnatkashlik, kirishuvchanlik, tashkilotchilik, xushmuomalalik, do‘stona munosabat va yetakchilik (liderlik) qobiliyati.',
  'Diligence, sociability, organisational ability, courtesy, a friendly attitude and leadership ability.',
  'Трудолюбие, коммуникабельность, организаторские способности, вежливость, дружелюбие и лидерские качества.',
  'Çalışkanlık, girişkenlik, organizasyon yeteneği, nezaket, dostane tutum ve liderlik yeteneği.'
);

/* ------------------------------------------------------------------ */
/* 6. Interests                                                        */
/* ------------------------------------------------------------------ */

export const READING = {
  title: L('Kitobxonlik va shaxsiy kutubxona', 'Reading and a personal library', 'Чтение и личная библиотека', 'Kitap okuma ve kişisel kütüphane'),
  text: L(
    'Badiiy, ilmiy va ommabop adabiyotlarni muntazam mutolaa qiladi. Shu kungacha 100 dan ortiq bosma va elektron kitoblarni o‘qib chiqqan, shuningdek «Mutolaa» platformasi orqali 40 dan ortiq audiokitoblarni tinglagan va o‘zining kichik shaxsiy kutubxonasini shakllantirgan. O‘zbek, rus va ingliz adabiyotini sevib o‘qiydi; eng sevimli yozuvchilari qatoriga Abdulla Qodiriy, Fyodor Dostoyevskiy va Jeyn Ostin kiradi.',
    'He regularly reads fiction, scientific and popular literature. To date he has read more than 100 printed and electronic books, listened to more than 40 audiobooks through the “Mutolaa” platform and built his own small personal library. He loves reading Uzbek, Russian and English literature; his favourite writers include Abdulla Qodiriy, Fyodor Dostoevsky and Jane Austen.',
    'Он регулярно читает художественную, научную и популярную литературу. К настоящему времени прочитал более 100 печатных и электронных книг, прослушал более 40 аудиокниг на платформе «Mutolaa» и сформировал свою небольшую личную библиотеку. Он любит читать узбекскую, русскую и английскую литературу; среди его любимых писателей — Абдулла Кадыри, Фёдор Достоевский и Джейн Остин.',
    'Edebî, bilimsel ve popüler eserleri düzenli olarak okur. Bugüne kadar 100’den fazla basılı ve elektronik kitap okumuş, «Mutolaa» platformu üzerinden 40’tan fazla sesli kitap dinlemiş ve küçük bir kişisel kütüphane oluşturmuştur. Özbek, Rus ve İngiliz edebiyatını severek okur; en sevdiği yazarlar arasında Abdulla Kadiri, Fyodor Dostoyevski ve Jane Austen yer alır.'
  ),
  images: ['/images/profile/reading.webp', '/images/profile/library.webp'],
};

export const SPORTS = {
  title: L('Sport va intellektual o‘yinlar', 'Sport and intellectual games', 'Спорт и интеллектуальные игры', 'Spor ve zekâ oyunları'),
  items: [
    {
      title: L('Futbol', 'Football', 'Футбол', 'Futbol'),
      text: L('13 yoshigacha futbol sport turi bilan muntazam shug‘ullangan.', 'He played football regularly until the age of 13.', 'Регулярно занимался футболом до 13 лет.', '13 yaşına kadar düzenli olarak futbol oynadı.'),
    },
    {
      title: L('Stol tennisi', 'Table tennis', 'Настольный теннис', 'Masa tenisi'),
      text: L('Keyinchalik stol tennisi bilan professional darajada shug‘ullanib, 15 yoshida yoshlar o‘rtasida tuman miqyosida faxrli 1-o‘rinni qo‘lga kiritgan.', 'Later he practised table tennis at a professional level and, at 15, took an honourable 1st place among youths at district level.', 'Позднее он занимался настольным теннисом на профессиональном уровне и в 15 лет занял почётное 1-е место среди молодёжи на районном уровне.', 'Daha sonra masa tenisiyle profesyonel düzeyde ilgilenerek 15 yaşında gençler arasında ilçe düzeyinde onurlu 1. sırayı kazandı.'),
    },
    {
      title: L('Shaxmat', 'Chess', 'Шахматы', 'Satranç'),
      text: L('Hozirgi kunda shaxmat bilan faol shug‘ullanadi va onlayn turnirlarda muntazam qatnashadi (Chess.com platformasida rapid yo‘nalishlari bo‘yicha reytingi 1000 balldan yuqori).', 'He is currently active in chess and regularly takes part in online tournaments (rapid rating above 1000 on Chess.com).', 'В настоящее время он активно занимается шахматами и регулярно участвует в онлайн-турнирах (рейтинг в рапиде на платформе Chess.com выше 1000).', 'Şu anda satrançla aktif olarak ilgilenir ve çevrim içi turnuvalara düzenli katılır (Chess.com platformunda rapid dalında reytingi 1000’in üzerindedir).'),
      image: '/images/profile/chess.webp',
    },
  ] as { title: L; text: L; image?: string }[],
};

/* ------------------------------------------------------------------ */
/* 7. Travel                                                           */
/* ------------------------------------------------------------------ */

export const TRAVEL_TITLE: L = L('Xalqaro sayohatlar (8 ta davlat)', 'International travel (8 countries)', 'Международные путешествия (8 стран)', 'Uluslararası seyahatler (8 ülke)');

export const TRAVEL_TEXT: L[] = [
  L(
    'Yangi hududlarni kashf etish va turli xalqlar madaniyati bilan yaqindan tanishish Ashrafning eng katta qiziqishlaridan biridir. Shu kungacha u dunyoning 8 ta davlatida — O‘zbekiston, Turkiya, Germaniya, Fransiya, Lyuksemburg, Shveysariya, Italiya va Monakoda bo‘lgan. Har bir safar davomida u mazkur mamlakatlarning tarixi, madaniyati, iqtisodiy modeli, arxitekturasi hamda urf-odatlarini chuqur o‘rganishga intiladi.',
    'Discovering new places and getting to know the cultures of different peoples is one of Ashraf’s greatest interests. To date he has been to 8 countries of the world — Uzbekistan, Türkiye, Germany, France, Luxembourg, Switzerland, Italy and Monaco. On every trip he strives to study in depth the history, culture, economic model, architecture and customs of these countries.',
    'Открытие новых мест и знакомство с культурой разных народов — один из главных интересов Ашрафа. К настоящему времени он побывал в 8 странах мира — Узбекистане, Турции, Германии, Франции, Люксембурге, Швейцарии, Италии и Монако. В каждой поездке он стремится глубоко изучить историю, культуру, экономическую модель, архитектуру и обычаи этих стран.',
    'Yeni yerleri keşfetmek ve farklı halkların kültürleriyle yakından tanışmak Ashraf’ın en büyük ilgi alanlarından biridir. Bugüne kadar dünyanın 8 ülkesinde — Özbekistan, Türkiye, Almanya, Fransa, Lüksemburg, İsviçre, İtalya ve Monako’da bulunmuştur. Her seyahatinde bu ülkelerin tarihini, kültürünü, ekonomik modelini, mimarisini ve geleneklerini derinlemesine incelemeye çalışır.'
  ),
  L(
    'Tarix faniga bo‘lgan mehr sababli boy tarixiy merosga ega Turkiya va Fransiya unga alohida taassurot qoldirgan bo‘lsa, betakror tabiat manzaralari bilan Shveysariya va Italiya uning e’tiborini tortgan. Shuningdek, moliya sohasiga qiziqishi tufayli jahon bank-moliya markazlari sifatida tanilgan Lyuksemburg va Shveysariya mamlakatlarining iqtisodiy muhiti bilan yaqindan tanishgan.',
    'Because of his love of history, Türkiye and France, with their rich historical heritage, made a special impression on him, while Switzerland and Italy drew his attention with their unique natural landscapes. Thanks to his interest in finance, he also became closely acquainted with the economic environment of Luxembourg and Switzerland, known as world banking and financial centres.',
    'Благодаря любви к истории особое впечатление на него произвели Турция и Франция с их богатым историческим наследием, а уникальными природными пейзажами его привлекли Швейцария и Италия. Кроме того, из-за интереса к финансам он близко познакомился с экономической средой Люксембурга и Швейцарии, известных как мировые банковско-финансовые центры.',
    'Tarihe olan sevgisi nedeniyle zengin tarihî mirasa sahip Türkiye ve Fransa onda özel bir izlenim bırakırken, eşsiz doğa manzaralarıyla İsviçre ve İtalya dikkatini çekmiştir. Ayrıca finansa olan ilgisi sayesinde dünya bankacılık ve finans merkezleri olarak bilinen Lüksemburg ve İsviçre’nin ekonomik ortamıyla yakından tanışmıştır.'
  ),
];

export interface Country {
  code: string;
  name: L;
  flag: string;
  /** Approximate pin on the globe (capital / representative location) */
  lat: number;
  lng: number;
  city?: string;
  photo?: string;
  note?: L;
}

export const COUNTRIES: Country[] = [
  { code: 'UZ', flag: '🇺🇿', name: L('O‘zbekiston', 'Uzbekistan', 'Узбекистан', 'Özbekistan'), lat: 39.6542, lng: 66.9597, city: 'Samarqand', note: L('Tug‘ilgan yurt; Samarqandda mustaqil gid.', 'Homeland; independent guide in Samarkand.', 'Родина; независимый гид в Самарканде.', 'Doğduğu yurt; Semerkant’ta bağımsız rehber.') },
  { code: 'TR', flag: '🇹🇷', name: L('Turkiya', 'Türkiye', 'Турция', 'Türkiye'), lat: 41.0082, lng: 28.9784, photo: '/images/profile/travel-turkey.webp', note: L('Boy tarixiy merosi bilan alohida taassurot qoldirgan.', 'Left a special impression with its rich historical heritage.', 'Особое впечатление произвело богатое историческое наследие.', 'Zengin tarihî mirasıyla özel bir izlenim bıraktı.') },
  { code: 'DE', flag: '🇩🇪', name: L('Germaniya', 'Germany', 'Германия', 'Almanya'), lat: 50.1109, lng: 8.6821, city: 'Frankfurt', photo: '/images/profile/travel-frankfurt.webp' },
  { code: 'FR', flag: '🇫🇷', name: L('Fransiya', 'France', 'Франция', 'Fransa'), lat: 48.8566, lng: 2.3522, city: 'Parij', photo: '/images/profile/travel-paris.webp', note: L('Boy tarixiy merosi bilan alohida taassurot qoldirgan.', 'Left a special impression with its rich historical heritage.', 'Особое впечатление произвело богатое историческое наследие.', 'Zengin tarihî mirasıyla özel bir izlenim bıraktı.') },
  { code: 'LU', flag: '🇱🇺', name: L('Lyuksemburg', 'Luxembourg', 'Люксембург', 'Lüksemburg'), lat: 49.6116, lng: 6.1319, note: L('Jahon bank-moliya markazi — iqtisodiy muhiti bilan tanishgan.', 'A world banking and financial centre — got acquainted with its economic environment.', 'Мировой банковско-финансовый центр — познакомился с его экономической средой.', 'Dünya bankacılık ve finans merkezi — ekonomik ortamıyla tanıştı.') },
  { code: 'CH', flag: '🇨🇭', name: L('Shveysariya', 'Switzerland', 'Швейцария', 'İsviçre'), lat: 46.8182, lng: 8.2275, photo: '/images/profile/travel-switzerland.webp', note: L('Betakror tabiat manzaralari va jahon bank-moliya markazi.', 'Unique natural landscapes and a world banking and financial centre.', 'Уникальные природные пейзажи и мировой банковско-финансовый центр.', 'Eşsiz doğa manzaraları ve dünya bankacılık ve finans merkezi.') },
  { code: 'IT', flag: '🇮🇹', name: L('Italiya', 'Italy', 'Италия', 'İtalya'), lat: 41.9028, lng: 12.4964, note: L('Betakror tabiat manzaralari bilan e’tiborini tortgan.', 'Drew his attention with its unique natural landscapes.', 'Привлекла уникальными природными пейзажами.', 'Eşsiz doğa manzaralarıyla dikkatini çekti.') },
  { code: 'MC', flag: '🇲🇨', name: L('Monako', 'Monaco', 'Монако', 'Monako'), lat: 43.7384, lng: 7.4246 },
];

export const TRAVEL_GALLERY: { src: string; caption: L }[] = [
  { src: '/images/profile/travel-paris.webp', caption: L('Fransiya', 'France', 'Франция', 'Fransa') },
  { src: '/images/profile/travel-switzerland.webp', caption: L('Shveysariya', 'Switzerland', 'Швейцария', 'İsviçre') },
  { src: '/images/profile/travel-frankfurt.webp', caption: L('Germaniya', 'Germany', 'Германия', 'Almanya') },
  { src: '/images/profile/travel-turkey.webp', caption: L('Turkiya', 'Türkiye', 'Турция', 'Türkiye') },
  { src: '/images/profile/travel-night.webp', caption: L('Sayohat lavhasi', 'On the road', 'Из поездок', 'Seyahatten bir kare') },
];

/* ------------------------------------------------------------------ */
/* Achievements (awards / documents)                                   */
/* ------------------------------------------------------------------ */

export type AwardKind = 'LANGUAGE' | 'OLYMPIAD' | 'COMPETITION' | 'COURSE' | 'PUBLICATION' | 'DOCUMENT';

export interface Award {
  id: string;
  kind: AwardKind;
  title: L;
  issuer: L;
  date: L;
  year: number;
  rank?: L;
  thumb: string;
  pdf: string;
  featured?: boolean;
}

export const AWARDS: Award[] = [
  {
    id: 'motivation-letter',
    kind: 'DOCUMENT',
    title: L('Motivatsion xat — Statistika qo‘mitasi stipendiya dasturi', 'Motivation letter — Statistics Committee scholarship programme', 'Мотивационное письмо — стипендиальная программа Комитета по статистике', 'Motivasyon mektubu — İstatistik Komitesi burs programı'),
    issuer: L('Toshkent davlat iqtisodiyot universiteti Samarqand filiali', 'Tashkent State University of Economics, Samarkand branch', 'Ташкентский государственный экономический университет, Самаркандский филиал', 'Taşkent Devlet İktisat Üniversitesi Semerkant Şubesi'),
    date: L('2025-yil', '2025', '2025 год', '2025'),
    year: 2025,
    thumb: '/documents/thumbs/motivation-letter.webp',
    pdf: '/documents/awards/motivation-letter.pdf',
  },
  {
    id: 'ielts',
    kind: 'LANGUAGE',
    featured: true,
    title: L('IELTS Academic — 6.5 (CEFR B2)', 'IELTS Academic — 6.5 (CEFR B2)', 'IELTS Academic — 6.5 (CEFR B2)', 'IELTS Academic — 6.5 (CEFR B2)'),
    issuer: L('British Council · IDP · Cambridge', 'British Council · IDP · Cambridge', 'British Council · IDP · Cambridge', 'British Council · IDP · Cambridge'),
    date: L('2026-yil 29-oktabr', '29 October 2026', '29 октября 2026', '29 Ekim 2026'),
    year: 2026,
    thumb: '/documents/thumbs/ielts-trf.webp',
    pdf: '/documents/awards/ielts-trf.pdf',
  },
  {
    id: 'finance-olympiad',
    kind: 'OLYMPIAD',
    featured: true,
    title: L('«Moliya» fanidan onlayn olimpiada — faxriy yorliq', '“Finance” online olympiad — certificate of honour', 'Онлайн-олимпиада по предмету «Финансы» — почётная грамота', '«Finans» dersinden çevrim içi olimpiyat — onur belgesi'),
    issuer: L('TDIU Samarqand filiali · «Moliya, soliq va bank ishi» kafedrasi', 'TSUE Samarkand branch · Department of Finance, Taxes and Banking', 'ТГЭУ, Самаркандский филиал · кафедра «Финансы, налоги и банковское дело»', 'TDİÜ Semerkant Şubesi · «Finans, Vergi ve Bankacılık» kürsüsü'),
    date: L('2025-yil 6-yanvar', '6 January 2025', '6 января 2025', '6 Ocak 2025'),
    year: 2025,
    rank: L('1-o‘rin', '1st place', '1 место', '1. sıra'),
    thumb: '/documents/thumbs/finance-olympiad-2025.webp',
    pdf: '/documents/awards/finance-olympiad-2025.pdf',
  },
  {
    id: 'zakovat',
    kind: 'COMPETITION',
    featured: true,
    title: L('«Zakovat-QUIZ» OTMlararo tanlovi — diplom (jamoa: Quiz Hub)', '“Zakovat-QUIZ” inter-university contest — diploma (team: Quiz Hub)', 'Межвузовский конкурс «Zakovat-QUIZ» — диплом (команда Quiz Hub)', '«Zakovat-QUIZ» üniversiteler arası yarışması — diploma (takım: Quiz Hub)'),
    issuer: L('Mirzo Ulug‘bek nomidagi Samarqand davlat arxitektura-qurilish universiteti', 'Samarkand State University of Architecture and Civil Engineering named after Mirzo Ulugbek', 'Самаркандский государственный архитектурно-строительный университет имени Мирзо Улугбека', 'Mirza Uluğ Bey adına Semerkant Devlet Mimarlık ve İnşaat Üniversitesi'),
    date: L('2024-yil', '2024', '2024 год', '2024'),
    year: 2024,
    rank: L('1-o‘rin', '1st place', '1 место', '1. sıra'),
    thumb: '/documents/thumbs/zakovat-quiz-2024.webp',
    pdf: '/documents/awards/zakovat-quiz-2024.pdf',
  },
  {
    id: 'human-rights',
    kind: 'COMPETITION',
    title: L('«Inson huquqlari bilimdoni» tanlovi — II-darajali diplom', '“Human rights expert” contest — Diploma of the 2nd degree', 'Конкурс «Знаток прав человека» — диплом II степени', '«İnsan hakları bilgini» yarışması — II. derece diploma'),
    issuer: L('Toshkent davlat iqtisodiyot universiteti Samarqand filiali', 'Tashkent State University of Economics, Samarkand branch', 'Ташкентский государственный экономический университет, Самаркандский филиал', 'Taşkent Devlet İktisat Üniversitesi Semerkant Şubesi'),
    date: L('2023-yil 11-dekabr', '11 December 2023', '11 декабря 2023', '11 Aralık 2023'),
    year: 2023,
    thumb: '/documents/thumbs/human-rights-2023.webp',
    pdf: '/documents/awards/human-rights-2023.pdf',
  },
  {
    id: 'moliya-dunyosi',
    kind: 'COURSE',
    title: L('«Moliya Dunyosi» — diplom (moliyaviy savodxonlik)', '“World of Finance” — diploma (financial literacy)', '«Мир финансов» — диплом (финансовая грамотность)', '«Finans Dünyası» — diploma (finansal okuryazarlık)'),
    issuer: L('Finlit.uz · Visa', 'Finlit.uz · Visa', 'Finlit.uz · Visa', 'Finlit.uz · Visa'),
    date: L('2023-yil 26-dekabr', '26 December 2023', '26 декабря 2023', '26 Aralık 2023'),
    year: 2023,
    thumb: '/documents/thumbs/moliya-dunyosi-2023.webp',
    pdf: '/documents/awards/moliya-dunyosi-2023.pdf',
  },
  {
    id: 'coursera',
    kind: 'COURSE',
    title: L('Tableau Public for Project Management and Beyond — Project Certificate', 'Tableau Public for Project Management and Beyond — Project Certificate', 'Tableau Public for Project Management and Beyond — Project Certificate', 'Tableau Public for Project Management and Beyond — Project Certificate'),
    issuer: L('Coursera Project Network', 'Coursera Project Network', 'Coursera Project Network', 'Coursera Project Network'),
    date: L('2023-yil 4-dekabr', '4 December 2023', '4 декабря 2023', '4 Aralık 2023'),
    year: 2023,
    thumb: '/documents/thumbs/coursera-tableau.webp',
    pdf: '/documents/awards/coursera-tableau.pdf',
  },
  {
    id: 'b2',
    kind: 'LANGUAGE',
    title: L('Chet tilini bilish darajasi to‘g‘risida sertifikat — ingliz tili, B2', 'Foreign language proficiency certificate — English, B2', 'Сертификат о знании иностранного языка — английский, B2', 'Yabancı dil yeterlilik sertifikası — İngilizce, B2'),
    issuer: L('Oliy ta’lim, fan va innovatsiyalar vazirligi huzuridagi Bilim va malakalarni baholash agentligi', 'Agency for Assessment of Knowledge and Competences under the Ministry of Higher Education, Science and Innovations', 'Агентство по оценке знаний и компетенций при Министерстве высшего образования, науки и инноваций', 'Yükseköğretim, Bilim ve İnovasyon Bakanlığı bünyesindeki Bilgi ve Yeterlilik Değerlendirme Ajansı'),
    date: L('2023-yil 7-iyun', '7 June 2023', '7 июня 2023', '7 Haziran 2023'),
    year: 2023,
    thumb: '/documents/thumbs/b2-national.webp',
    pdf: '/documents/awards/b2-national.pdf',
  },
  {
    id: 'english-olympiad',
    kind: 'OLYMPIAD',
    title: L('Viloyat bo‘yicha ingliz tili fan olimpiadasi — darajali diplom', 'Regional English-language subject olympiad — diploma', 'Областная олимпиада по английскому языку — диплом', 'Vilayet çapında İngilizce dil olimpiyatı — diploma'),
    issuer: L('«Gumanitar fanlar akademiyasi»', '“Humanities Academy”', '«Академия гуманитарных наук»', '«Beşerî Bilimler Akademisi»'),
    date: L('2022-yil 5-iyun', '5 June 2022', '5 июня 2022', '5 Haziran 2022'),
    year: 2022,
    rank: L('1-o‘rin', '1st place', '1 место', '1. sıra'),
    thumb: '/documents/thumbs/english-olympiad.webp',
    pdf: '/documents/awards/english-olympiad.pdf',
  },
  {
    id: 'math-olympiad',
    kind: 'OLYMPIAD',
    title: L('Viloyat bo‘yicha matematika fanidan olimpiada — faxriy yorliq', 'Regional mathematics olympiad — certificate of honour', 'Областная олимпиада по математике — почётная грамота', 'Vilayet çapında matematik olimpiyatı — onur belgesi'),
    issuer: L('«Gumanitar fanlar akademiyasi»', '“Humanities Academy”', '«Академия гуманитарных наук»', '«Beşerî Bilimler Akademisi»'),
    date: L('2024-yil 20-sentabr', '20 September 2024', '20 сентября 2024', '20 Eylül 2024'),
    year: 2024,
    rank: L('1-o‘rin', '1st place', '1 место', '1. sıra'),
    thumb: '/documents/thumbs/math-olympiad.webp',
    pdf: '/documents/awards/math-olympiad.pdf',
  },
];

export const IELTS = {
  listening: 7.5,
  reading: 5.5,
  writing: 6.0,
  speaking: 7.0,
  overall: 6.5,
  cefr: 'B2',
  date: L('2026-yil 29-oktabr', '29 October 2026', '29 октября 2026', '29 Ekim 2026'),
};

export const HIGHLIGHT_STATS = [
  { value: 15, suffix: '+', label: UI.labels.articles },
  { value: 8, suffix: '', label: UI.labels.countries },
  { value: 100, suffix: '+', label: UI.labels.books },
  { value: 6.5, suffix: '', label: UI.labels.ielts },
];

export const LANG_CERTS_TITLE: L = L('Xalqaro til sertifikatlari', 'International language certificates', 'Международные языковые сертификаты', 'Uluslararası dil sertifikaları');
export const LANG_CERTS_TEXT: L = L(
  '2023-yilda ingliz tilidan dastlabki B2 darajadagi sertifikatni, 2026-yilda esa IELTS imtihonidan 6.5 ballik sertifikatni qo‘lga kiritgan.',
  'In 2023 he obtained his first B2-level certificate in English, and in 2026 an IELTS certificate with a score of 6.5.',
  'В 2023 году он получил первый сертификат по английскому языку уровня B2, а в 2026 году — сертификат IELTS с баллом 6.5.',
  '2023’te İngilizceden ilk B2 düzeyi sertifikasını, 2026’da ise IELTS sınavından 6.5 puanlık sertifikayı elde etmiştir.'
);

export const KIND_LABEL: Record<string, L> = {
  ALL: L('Barchasi', 'All', 'Все', 'Tümü'),
  LANGUAGE: L('Til', 'Language', 'Язык', 'Dil'),
  OLYMPIAD: L('Olimpiada', 'Olympiad', 'Олимпиада', 'Olimpiyat'),
  COMPETITION: L('Tanlov', 'Contest', 'Конкурс', 'Yarışma'),
  COURSE: L('Kurs', 'Course', 'Курс', 'Kurs'),
  PUBLICATION: L('Nashr', 'Publication', 'Публикация', 'Yayın'),
  DOCUMENT: L('Hujjat', 'Document', 'Документ', 'Belge'),
  OTHER: L('Boshqa', 'Other', 'Другое', 'Diğer'),
};

/** Static fallback: one publication certificate per article (used only if the database is unreachable). */
export const PUBLICATION_AWARDS: Award[] = ARTICLES.map((a, i) => ({
  id: `pc${i + 1}`,
  kind: 'PUBLICATION' as AwardKind,
  title: L(
    `Nashr sertifikati: ${a.title}`,
    `Publication certificate: ${a.title}`,
    `Сертификат о публикации: ${a.title}`,
    `Yayın sertifikası: ${a.title}`
  ),
  issuer: L(a.journal, a.journal, a.journal, a.journal),
  date: L(String(a.year), String(a.year), String(a.year), String(a.year)),
  year: a.year,
  thumb: a.certificateThumb,
  pdf: a.certificate,
}));
