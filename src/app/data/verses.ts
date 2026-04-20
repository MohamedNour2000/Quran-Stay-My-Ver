export interface Verse {
  number: number;
  arabic: string;
  transliteration: string;
  translation: string;
}

export interface SurahVerses {
  surahNumber: number;
  hasBismillah: boolean;
  verses: Verse[];
}

export const verseData: Record<number, SurahVerses> = {
  1: {
    surahNumber: 1,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', transliteration: "Bismillāhi r-raḥmāni r-raḥīm", translation: 'In the name of Allah, the Most Gracious, the Most Merciful.' },
      { number: 2, arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', transliteration: "Al-ḥamdu lillāhi rabbi l-\u02BFālamīn", translation: 'All praise is due to Allah, Lord of all the worlds.' },
      { number: 3, arabic: 'الرَّحْمَٰنِ الرَّحِيمِ', transliteration: "Ar-raḥmāni r-raḥīm", translation: 'The Most Gracious, the Most Merciful.' },
      { number: 4, arabic: 'مَالِكِ يَوْمِ الدِّينِ', transliteration: "Māliki yawmi d-dīn", translation: 'Master of the Day of Judgment.' },
      { number: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', transliteration: "Iyyāka na\u02BFbudu wa iyyāka nasta\u02BFīn", translation: 'You alone we worship, and You alone we ask for help.' },
      { number: 6, arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', transliteration: "Ihdinā ṣ-ṣirāṭa l-mustaqīm", translation: 'Guide us along the straight path.' },
      { number: 7, arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', transliteration: "Ṣirāṭa lladhīna an\u02BFamta \u02BFalayhim ghayri l-maghḍūbi \u02BFalayhim wa lā ḍ-ḍāllīn", translation: 'The path of those You have blessed — not of those who have incurred Your wrath, nor of those who have gone astray.' },
    ],
  },
  94: {
    surahNumber: 94,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ', transliteration: "Alam nashraḥ laka ṣadrak", translation: 'Did We not relieve your heart for you?' },
      { number: 2, arabic: 'وَوَضَعْنَا عَنكَ وِزْرَكَ', transliteration: "Wa waḍa\u02BFnā \u02BFanka wizrak", translation: 'And removed the burden from you' },
      { number: 3, arabic: 'الَّذِي أَنقَضَ ظَهْرَكَ', transliteration: "Alladhī anqaḍa ẓahrak", translation: 'That had weighed so heavily on your back.' },
      { number: 4, arabic: 'وَرَفَعْنَا لَكَ ذِكْرَكَ', transliteration: "Wa rafa\u02BFnā laka dhikrak", translation: 'And raised your reputation high.' },
      { number: 5, arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', transliteration: "Fa inna ma\u02BFa l-\u02BFusri yusrā", translation: 'So truly where there is hardship there is also ease.' },
      { number: 6, arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', transliteration: "Inna ma\u02BFa l-\u02BFusri yusrā", translation: 'Truly where there is hardship there is also ease.' },
      { number: 7, arabic: 'فَإِذَا فَرَغْتَ فَانصَبْ', transliteration: "Fa idhā faraghta fanṣab", translation: 'The moment you are freed of one burden, work on.' },
      { number: 8, arabic: 'وَإِلَىٰ رَبِّكَ فَارْغَبْ', transliteration: "Wa ilā rabbika farghab", translation: 'And turn to your Lord with longing.' },
    ],
  },
  103: {
    surahNumber: 103,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'وَالْعَصْرِ', transliteration: "Wa l-\u02BFaṣr", translation: 'By the declining day,' },
      { number: 2, arabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', transliteration: "Inna l-insāna lafī khusr", translation: 'Man is truly in loss —' },
      { number: 3, arabic: 'إِلَّا ��لَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', transliteration: "Illā lladhīna āmanū wa \u02BFamilū ṣ-ṣāliḥāti wa tawāṣaw bi-l-ḥaqqi wa tawāṣaw biṣ-ṣabr", translation: 'Except for those who have faith, do righteous deeds, urge one another to the truth, and urge one another to patience.' },
    ],
  },
  108: {
    surahNumber: 108,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', transliteration: "Innā a\u02BFṭaynāka l-kawthar", translation: 'We have given you abundant goodness.' },
      { number: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', transliteration: "Faṣalli li-rabbika wa-nḥar", translation: 'So pray to your Lord; offer sacrifice.' },
      { number: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', transliteration: "Inna shāni\u02BCaka huwa l-abtar", translation: 'It is the one who hates you who is cut off.' },
    ],
  },
  112: {
    surahNumber: 112,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', transliteration: "Qul huwa llāhu aḥad", translation: 'Say: He is Allah, the One,' },
      { number: 2, arabic: 'اللَّهُ الصَّمَدُ', transliteration: "Allāhu ṣ-ṣamad", translation: 'Allah, the Eternal and Absolute.' },
      { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', transliteration: "Lam yalid wa lam yūlad", translation: 'He does not beget, nor was He begotten.' },
      { number: 4, arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', transliteration: "Wa lam yakun lahū kufuwan aḥad", translation: 'And there is nothing comparable to Him.' },
    ],
  },
  113: {
    surahNumber: 113,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', transliteration: "Qul a\u02BFūdhu bi-rabbi l-falaq", translation: 'Say: I seek refuge in the Lord of the daybreak' },
      { number: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', transliteration: "Min sharri mā khalaq", translation: 'From the evil of what He has created,' },
      { number: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', transliteration: "Wa min sharri ghāsiqin idhā waqab", translation: 'From the evil of darkness when it settles,' },
      { number: 4, arabic: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', transliteration: "Wa min sharri n-naffāthāti fi l-\u02BFuqad", translation: 'From the evil of those who blow on knots,' },
      { number: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', transliteration: "Wa min sharri ḥāsidin idhā ḥasad", translation: 'And from the evil of an envier when they envy.' },
    ],
  },
  114: {
    surahNumber: 114,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', transliteration: "Qul a\u02BFūdhu bi-rabbi n-nās", translation: 'Say: I seek refuge in the Lord of mankind,' },
      { number: 2, arabic: 'مَلِكِ النَّاسِ', transliteration: "Maliki n-nās", translation: 'The King of mankind,' },
      { number: 3, arabic: 'إِلَٰهِ النَّاسِ', transliteration: "Ilāhi n-nās", translation: 'The God of mankind,' },
      { number: 4, arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', transliteration: "Min sharri l-waswāsi l-khannās", translation: 'From the evil of the retreating whisperer' },
      { number: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', transliteration: "Alladhī yuwaswisu fī ṣudūri n-nās", translation: 'Who whispers into the hearts of people,' },
      { number: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', transliteration: "Mina l-jinnati wa n-nās", translation: 'Whether they be of jinn or of people.' },
    ],
  },
  105: {
    surahNumber: 105,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ', transliteration: "Alam tara kayfa fa\u02BFala rabbuka bi-aṣḥābi l-fīl", translation: 'Have you not considered how your Lord dealt with the people of the elephant?' },
      { number: 2, arabic: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ', transliteration: "Alam yaj\u02BFal kaydahum fī taḍlīl", translation: 'Did He not bring their stratagem to nothing?' },
      { number: 3, arabic: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ', transliteration: "Wa arsala \u02BFalayhim ṭayran abābīl", translation: 'He sent against them flocks of birds,' },
      { number: 4, arabic: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ', transliteration: "Tarmīhim biḥijāratin min sijjīl", translation: 'Pelting them with stones of baked clay,' },
      { number: 5, arabic: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ', transliteration: "Faja\u02BFalahum ka\u02BFaṣfin ma\u02BCkūl", translation: 'And He made them like eaten straw.' },
    ],
  },
  67: {
    surahNumber: 67,
    hasBismillah: true,
    verses: [
      { number: 1, arabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', transliteration: "Tabāraka lladhī bi-yadihi l-mulku wa huwa \u02BFalā kulli shay\u02BCin qadīr", translation: 'Blessed is He in whose hand is all sovereignty: He has power over all things.' },
      { number: 2, arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ', transliteration: "Alladhī khalaqa l-mawta wa l-ḥayāta li-yabluwakum ayyukum aḥsanu \u02BFamalā", translation: 'He who created death and life to test you and reveal which of you does best — He is the Mighty, the Forgiving.' },
      { number: 3, arabic: 'الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ', transliteration: "Alladhī khalaqa sab\u02BFa samāwātin ṭibāqā", translation: 'He created seven heavens, one above the other. You will not see any flaw in what the Lord of Mercy creates. Look again — can you see any flaw?' },
    ],
  },
};

export const featuredVerses = [
  {
    surahNumber: 94,
    verseNumber: 5,
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: 'So truly where there is hardship there is also ease.',
    reference: 'Al-Inshirah 94:5',
  },
  {
    surahNumber: 2,
    verseNumber: 286,
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translation: 'Allah does not burden a soul beyond that it can bear.',
    reference: 'Al-Baqarah 2:286',
  },
  {
    surahNumber: 13,
    verseNumber: 28,
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translation: 'Surely in the remembrance of Allah do hearts find rest.',
    reference: "Ar-Ra\u02BCd 13:28",
  },
  {
    surahNumber: 65,
    verseNumber: 3,
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translation: 'Whoever places their trust in Allah — He is enough for them.',
    reference: 'At-Talaq 65:3',
  },
  {
    surahNumber: 112,
    verseNumber: 1,
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    translation: 'Say: He is Allah, the One.',
    reference: 'Al-Ikhlas 112:1',
  },
];
