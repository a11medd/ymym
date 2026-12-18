/* ==========================================================================
   YMYM Winter World — for نن عين احمد 🎄🎮
   17-Day Christmas & New Year Pixel-Art Advent Calendar Experience
   17 Days • 34 Collectible Cards • Multiple Varied Mini-Games • 1 Grand Prize
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. 17-DAY ADVENT DATA (34 COLLECTIBLE CARDS & VARIED MINI-GAMES)
     ======================================================================== */
  const DAYS_DATA = [
    {
      day: 1, date: '2026-12-16', label: 'DEC 16',
      games: ['scratch', 'mystery'],
      cards: [
        {
          id: 1, img: 'memes/meme-01.jpg',
          memeDesc: 'ميم: بابا نويل ماريو يرحب ببداية المغامرة',
          text: 'بمناسبة اننا داخلين سنة جديدة و كريسماس و كده لو عايزة تعرفي انا ليه بحبك اضغطي هنا بس براحة'
        },
        {
          id: 2, img: 'memes/meme-02.jpg',
          memeDesc: 'ميم: حد عامل نفسه بريء وبعدين بيغمز بمكر',
          text: 'اكتر حاجة بحبها فيكي هي دي اااه هي دي طيبة قلبك هههه بهزر بصراحة عيونك المجرمة'
        }
      ]
    },
    {
      day: 2, date: '2026-12-17', label: 'DEC 17',
      games: ['sliding', 'memory'],
      cards: [
        {
          id: 3, img: 'memes/meme-03.jpg',
          memeDesc: 'ميم: توم من توم وجيري وهو دايب وعيونه قلوب',
          text: 'صوتك و انت بتقوليلي يا احححمد'
        },
        {
          id: 4, img: 'memes/meme-04.jpg',
          memeDesc: 'ميم: Suspicious Fry حد بيبص بعين ضيقة',
          text: 'طيبة قلبك بس الحقيقية مش التانية'
        }
      ]
    },
    {
      day: 3, date: '2026-12-18', label: 'DEC 18',
      games: ['catchCoins', 'quiz'],
      cards: [
        {
          id: 5, img: 'memes/meme-05.jpg',
          memeDesc: 'ميم: قط كيوت لابس نضارة ومركز',
          text: 'اهتمامك بالتفاصيل الصغيرة'
        },
        {
          id: 6, img: 'memes/meme-06.jpg',
          memeDesc: 'ميم: مشهد كوميدي من فيلم مصري عن الجواز والشقق',
          text: 'وجودك اللي بيخلي اي مكان بيت 3 اوض و حمامين كركركر'
        }
      ]
    },
    {
      day: 4, date: '2026-12-19', label: 'DEC 19',
      games: ['mushroom', 'hiddenObject'],
      cards: [
        {
          id: 7, img: 'memes/meme-07.jpg',
          memeDesc: 'ميم: قط Shrek Puss in Boots وهو مبرق بعيونه البريئة',
          text: 'نظرتك و انت بتقوليلي يا اححححمد'
        },
        {
          id: 8, img: 'memes/meme-08.jpg',
          memeDesc: 'ميم: اللمبي وهو بيقول المشهد ده',
          text: 'انتي لما بتضحكي قلبي بيعمل ترن ترن ومببقاش عارف اجمع كلمتين على بعض كاني لسه ضارب كوباية شاي بلبن ع الصبح'
        }
      ]
    },
    {
      day: 5, date: '2026-12-20', label: 'DEC 20',
      games: ['rotate', 'wordPuzzle'],
      cards: [
        {
          id: 9, img: 'memes/meme-09.jpg',
          memeDesc: 'ميم: توم وجيري محتارين قدام منيو الأكل',
          text: 'نفسي السنة الجديدة  نبطل نسأل هناكل إيه وفي الآخر نطلب نفس الاكل كل مرة'
        },
        {
          id: 10, img: 'memes/meme-10.jpg',
          memeDesc: 'ميم: حمدي الوزير',
          text: 'الجو تلج بره ف قولت اقولك اللحم على اللحم بيدفي اكتر من النار على الفحم'
        }
      ]
    },
    {
      day: 6, date: '2026-12-21', label: 'DEC 21',
      games: ['whack', 'typing'],
      cards: [
        {
          id: 11, img: 'memes/meme-11.jpg',
          memeDesc: 'ميم: عادل إمام',
          text: 'تحذير رسمي لسنة 2027: اللي هلمحه بيقربلك همرجحه'
        },
        {
          id: 12, img: 'memes/meme-12.jpg',
          memeDesc: 'ميم: قط بيغمز',
          text: 'بقولك ايه خشخشخش'
        }
      ]
    },
    {
      day: 7, date: '2026-12-22', label: 'DEC 22',
      games: ['shell', 'dodge'],
      cards: [
        {
          id: 13, img: 'memes/meme-13.jpg',
          memeDesc: 'ميم: سبونج بوب وهو بيضحك ضحكة شريرة لطيفة',
          text: 'سنة جديدة  وانا ناوي ارخم عليكي واضحكك أكتر من السنة اللي فاتت'
        },
        {
          id: 14, img: 'memes/meme-14.jpg',
          memeDesc: 'ميم: طفل صغير مكشر بس شكله كيوت جداً',
          text: 'شكلك لما بتبقي مركزة في حاجة وبتكشري'
        }
      ]
    },
    {
      day: 8, date: '2026-12-23', label: 'DEC 23',
      games: ['memory', 'pipe'],
      cards: [
        {
          id: 15, img: 'memes/meme-15.jpg',
          memeDesc: 'ميم: بابا نويل عامل حركات إيدين الراب وبيوزع قلوب',
          text: 'لو الكريسماس له بابا نويل واحد، فأنا ليا نن عين واحدة و كريسماس على الكلام'
        },
        {
          id: 16, img: 'memes/meme-16.jpg',
          memeDesc: 'ميم: قط رافع كاس وبيضحك بمكر',
          text: 'ان انا قافشك دايما'
        }
      ]
    },
    {
      day: 9, date: '2026-12-24', label: 'DEC 24',
      games: ['balloons', 'quiz'],
      cards: [
        {
          id: 17, img: 'memes/meme-17.jpg',
          memeDesc: 'ميم: قط باصص في الموبايل ومبتسم ابتسامة عريضة',
          text: 'أنتي الشخص الوحيد اللي لما بشوف اسمه على شاشة الموبايل ببتسم لوحدي'
        },
        {
          id: 18, img: 'memes/meme-18.jpg',
          memeDesc: 'ميم: قط صغير عامل نفسه متعصب',
          text: 'حتى وانتي بتتخانقي معايا بيبقى شكلك كيوت'
        }
      ]
    },
    {
      day: 10, date: '2026-12-25', label: 'DEC 25',
      games: ['treeLights', 'unwrap'],
      cards: [
        {
          id: 19, img: 'memes/meme-19.jpg',
          memeDesc: 'ميم: حمدي الوزير',
          text: 'قرار إداري لسنة 2027: ممنوع الزعل أكتر من 5 دقايق، وأي دقيقة زيادة هتتحاسب ببوسة تعويض'
        },
        {
          id: 20, img: 'memes/meme-20.jpg',
          memeDesc: 'ميم: سبونج بوب حاطط إيده على خده وسرحان',
          text: 'كل ما أشوف حاجة حلوة أول حاجة بتيجي في بالي هو أنتي'
        }
      ]
    },
    {
      day: 11, date: '2026-12-26', label: 'DEC 26',
      games: ['hiddenObject', 'sliding'],
      cards: [
        {
          id: 21, img: 'memes/meme-21.jpg',
          memeDesc: 'ميم: قط بيعترف بغلطته وهو مستخبي ورا الكرسي وخايف من الشبشب 😂',
          text: 'انت حبيبتي اللي بحكيلها اي عك بعمله من غير ما اخاف من رد فعلها او بخاف الصراحة'
        },
        {
          id: 22, img: 'memes/meme-22.jpg',
          memeDesc: 'ميم: ماريو ماسك نجمة الفوز ومكتوب عليها Best Achievement 2026',
          text: 'لو سألوني إيه أحلى إنجاز عملته في السنة اللي فاتت، هقولهم إني عرفتك'
        }
      ]
    },
    {
      day: 12, date: '2026-12-27', label: 'DEC 27',
      games: ['rotate', 'shell'],
      cards: [
        {
          id: 23, img: 'memes/meme-23.jpg',
          memeDesc: 'ميم: عيون بتلمع بقلوب ونظرة حب مركزة',
          text: 'ربنا يخليكي ليا و تفضلي تبصيلي كده'
        },
        {
          id: 24, img: 'memes/meme-24.jpg',
          memeDesc: '',
          text: 'بصراحة كده.. أنتي أجمل صدفة حصلتلي وأحلى حاجة هدخل بيها السنة الجديدة'
        }
      ]
    },
    {
      day: 13, date: '2026-12-28', label: 'DEC 28',
      games: ['wordPuzzle', 'dodge'],
      cards: [
        {
          id: 25, img: 'memes/meme-25.jpg',
          memeDesc: 'ميم: قط بيشاور بصباعه ويقول قفشتك',
          text: 'تحدي الكريسماس: لو قدرتي متبتسميش وانتي بتقري الكارت ده هجبلك اللي تطلبيه.. ها ابتسمتي صح 🤭'
        },
        {
          id: 26, img: 'memes/meme-26.jpg',
          memeDesc: 'ميم: بابا نويل راكب طيارة',
          text: 'نفسي اخدك في الكريسماس في حتة فيها تلج بالدبل مينينج'
        }
      ]
    },
    {
      day: 14, date: '2026-12-29', label: 'DEC 29',
      games: ['scratch', 'balloons'],
      cards: [
        {
          id: 27, img: 'memes/meme-27.jpg',
          memeDesc: 'ميم: احتفال وألعاب نارية',
          text: 'كل سنة وانت طيبة يا احلى حاجة في حياتي و يارب السنة دي تحققي كل اللي بتتمنيه واحنا مع بعض'
        },
        {
          id: 28, img: 'memes/meme-28.jpg',
          memeDesc: '',
          text: 'لولو انت جميلة عشان نسيت اقولك'
        }
      ]
    },
    {
      day: 15, date: '2026-12-30', label: 'DEC 30',
      games: ['typing', 'catchCoins'],
      cards: [
        {
          id: 29, img: 'memes/meme-29.jpg',
          memeDesc: 'ميم: حمدي الوزير',
          text: 'مش هتيجي تطمني على امي بقى وحشتيها'
        },
        {
          id: 30, img: 'memes/meme-30.jpg',
          memeDesc: '',
          text: 'خلاص السنة بتخلص جاهزة للـ Final Boss بتاع يوم 1/1'
        }
      ]
    },
    {
      day: 16, date: '2026-12-31', label: 'DEC 31',
      games: ['treeLights', 'whack'],
      cards: [
        {
          id: 31, img: 'memes/meme-31.jpg',
          memeDesc: 'ميم: ماريو ويوشي بيحتفلوا بالألعاب النارية عند القلعة',
          text: 'خلصنا سنة تعالي نبدأ سنة جديدة كلها خشخش'
        },
        {
          id: 32, img: 'memes/meme-32.jpg',
          memeDesc: '',
          text: 'اعملي حسابك تيجي تزوري امي بعد 12 عشان بتسأل عليكي'
        }
      ]
    },
    {
      day: 17, date: '2027-01-01', label: 'JAN 1 ★',
      isFinale: true,
      games: ['hiddenObject', 'flagpole'],
      cards: [
        {
          id: 33, img: 'memes/meme-33.jpg',
          memeDesc: 'ميم: قطة وتوم بيبوسوا بعض',
          text: 'مبروك كسبتي معانا بوسة كبيرة من احححمد و متقوليش خشخش 😂❤️'
        },
        {
          id: 34, img: 'memes/meme-34.jpg',
          memeDesc: 'ميم: بابا نويل ماسك المفتاح الذهبي لصندوق الهدية السري',
          text: 'وصلتي لآخر كارت في الـ 34 كارت! بس الجائزة الحقيقية لسه مقفولة.. حلي اللغز الأخير عشان تفتحي صندوق الكريسماس الذهبي 🎁✨'
        }
      ]
    }
  ];

  const ALL_CARDS = [];
  DAYS_DATA.forEach((d) => {
    d.cards.forEach((c) => {
      ALL_CARDS.push({ ...c, day: d.day, dayLabel: d.label, date: d.date });
    });
  });

  const TOTAL_DAYS = DAYS_DATA.length; // 17
  const TOTAL_CARDS = ALL_CARDS.length; // 34

  const ROMANTIC_RESPONSES = [
    'كنت متأكد مع إني كنت شاكك ❤️',
    'أنا كنت متأكد إنك هتختاري كده ❤️'
  ];

  // One Interactive Card (Question OR Challenge) per day for Days 1–16
  const INTERACTIVE_CARDS_BY_DAY = {
    1: {
      type: 'question',
      title: 'سؤال الكريسماس #1',
      prompt: 'إيه أكتر حاجة بتحبيها في علاقتنا؟',
      placeholder: 'اكتبي إجابتك من قلبك هنا...'
    },
    2: {
      type: 'challenge',
      title: 'VOICE NOTE CHALLENGE 🎤',
      prompt: 'ابعتيلي voice note بتقولي فيها كلمة بتحبيها فيا.',
      requiresInput: false
    },
    3: {
      type: 'question',
      title: 'سؤال الكريسماس #2',
      prompt: 'اختاري بين: خروجة، فيلم، عشاء، أو مفاجأة.',
      choices: ['خروجة 🚗', 'فيلم 🎬', 'عشاء 🍽️', 'مفاجأة 🎁']
    },
    4: {
      type: 'challenge',
      title: 'SPONTANEOUS PHOTO 📸',
      prompt: 'اتصوري معايا صورة مش مترتبلها.',
      requiresInput: false
    },
    5: {
      type: 'question',
      title: 'سؤال الكريسماس #3',
      prompt: 'فاكرة أول مرة اتكلمنا فيها؟ احكيلي افتكرتي إيه ❤️',
      placeholder: 'اكتبي اللي فاكراه من أول كلام بينا...'
    },
    6: {
      type: 'challenge',
      title: '5-WORD LOVE NOTE 💌',
      prompt: 'اكتبيلي رسالة من 5 كلمات.',
      requiresInput: true,
      placeholder: 'اكتبي رسالتك من 5 كلمات هنا...'
    },
    7: {
      type: 'question',
      title: 'سؤال الكريسماس #4',
      prompt: 'لو هنروح أي مكان سوا، تختاري فين؟',
      placeholder: 'اكتبي المكان اللي نفسك نروحه...'
    },
    8: {
      type: 'challenge',
      title: 'MOVIE NIGHT PICK 🎬',
      prompt: 'اختاري فيلم نتفرج عليه سوا.',
      requiresInput: true,
      placeholder: 'اكتبي اسم الفيلم هنا...'
    },
    9: {
      type: 'question',
      title: 'سؤال الكريسماس #5',
      prompt: 'إيه أكتر عادة فيا بتضحكك؟',
      placeholder: 'احكيلي إيه أكتر حاجة بتضحكك فيا...'
    },
    10: {
      type: 'challenge',
      title: 'FIRST EMOJI CHALLENGE ✨',
      prompt: 'ابعتيلي أول إيموجي جه في بالك لما شفتي الكارت.',
      requiresInput: true,
      placeholder: 'حطي الإيموجي اللي جه في بالك هنا...'
    },
    11: {
      type: 'question',
      title: 'سؤال الكريسماس #6',
      prompt: 'مين فينا بيصالح التاني الأول؟',
      choices: ['أنت يا أحمد ❤️', 'أنا طبعاً 😌', 'إحنا الاتنين سوا 💑']
    },
    12: {
      type: 'challenge',
      title: '2027 WISHLIST 🎄',
      prompt: 'قولي 3 حاجات نفسك نعملها السنة الجاية.',
      requiresInput: true,
      placeholder: 'اكتبي الـ 3 حاجات اللي نفسك نعملها...'
    },
    13: {
      type: 'question',
      title: 'سؤال الكريسماس #7',
      prompt: 'إيه الأغنية اللي تفكرك بيا؟',
      placeholder: 'اكتبي اسم الأغنية هنا...'
    },
    14: {
      type: 'challenge',
      title: 'NEXT DATE SPOT 📍',
      prompt: 'اختاري مكان نروحه في أول خروجة جاية.',
      requiresInput: true,
      placeholder: 'اكتبي اسم المكان هنا...'
    },
    15: {
      type: 'question',
      title: 'سؤال الكريسماس #8',
      prompt: 'اختاري مود السهرة الجاية بينا ❤️',
      choices: ['شاي وضحك للصبح ☕', 'فيلم وحضن دافي 🎬', 'تمشية بالليل 🌙', 'مفاجأة منك 🎁']
    },
    16: {
      type: 'challenge',
      title: 'SMILE SELFIE 😊',
      prompt: 'ابعتيلي صورة بابتسامتك.',
      requiresInput: false
    }
  };

  const PUNCH_TEXT = 'اضربي و طلعي الطاقة اللي جواكي رحرحي كده';
  const KISS_TEXTS = [
    'اتفضلي صالحيني بقى عشان ايدك التقيلة دي',
    'ما تجيبي شفايفك دي اقولك سر'
  ];

  // Consistent Africa/Cairo (UTC+2) unlock timestamps — immune to local browser timezone drift
  function getDayUnlockMs(dayObj) {
    return new Date(`${dayObj.date}T00:00:00+02:00`).getTime();
  }

  const NYE_TARGET_MS = new Date('2027-01-01T00:00:00+02:00').getTime();
  const STORAGE_KEY_V2 = 'ymym_mario_winter_world_v2';
  const STORAGE_KEY_V1 = 'ymym_mario_winter_world_v1';

  /* ========================================================================
     2. STATE & PERSISTENCE (WITH SEAMLESS V1 MIGRATION)
     ======================================================================== */
  let state = {
    completedDays: [],
    unlockedCards: [],
    completedGames: {},
    interactiveProgress: {},
    lastResponseIdx: -1,
    finalPuzzleSolved: false,
    grandPrizeUnlocked: false,
    grandPrizeClaimed: false,
    coins: 0,
    welcomeSeen: false,
    isMuted: false,
    adminUnlockAll: false
  };

  function loadState() {
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const saved = JSON.parse(rawV2);
        if (Array.isArray(saved.completedDays)) state.completedDays = saved.completedDays;
        if (Array.isArray(saved.unlockedCards)) state.unlockedCards = saved.unlockedCards;
        if (saved.completedGames && typeof saved.completedGames === 'object') {
          state.completedGames = saved.completedGames;
        }
        if (saved.interactiveProgress && typeof saved.interactiveProgress === 'object') {
          state.interactiveProgress = saved.interactiveProgress;
        }
        if (typeof saved.lastResponseIdx === 'number') {
          state.lastResponseIdx = saved.lastResponseIdx;
        }
        state.finalPuzzleSolved = Boolean(saved.finalPuzzleSolved);
        state.grandPrizeUnlocked = Boolean(saved.grandPrizeUnlocked);
        state.grandPrizeClaimed = Boolean(saved.grandPrizeClaimed);
        if (typeof saved.coins === 'number') state.coins = saved.coins;
        state.welcomeSeen = Boolean(saved.welcomeSeen);
        state.isMuted = Boolean(saved.isMuted);
      } else {
        // Migrate existing v1 progress if present
        const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
        if (rawV1) {
          const v1 = JSON.parse(rawV1);
          if (Array.isArray(v1.completedDays)) {
            state.completedDays = v1.completedDays.slice();
            v1.completedDays.forEach((dayNum) => {
              const dObj = DAYS_DATA.find((x) => x.day === dayNum);
              if (dObj) {
                dObj.cards.forEach((c) => {
                  if (!state.unlockedCards.includes(c.id)) state.unlockedCards.push(c.id);
                });
              }
            });
          }
          if (typeof v1.coins === 'number') state.coins = v1.coins;
        }
      }
    } catch (_e) {
      // ignore corrupted storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY_V2,
        JSON.stringify({
          completedDays: state.completedDays,
          unlockedCards: state.unlockedCards,
          completedGames: state.completedGames,
          interactiveProgress: state.interactiveProgress,
          lastResponseIdx: state.lastResponseIdx,
          finalPuzzleSolved: state.finalPuzzleSolved,
          grandPrizeUnlocked: state.grandPrizeUnlocked,
          grandPrizeClaimed: state.grandPrizeClaimed,
          coins: state.coins,
          welcomeSeen: state.welcomeSeen,
          isMuted: state.isMuted
        })
      );
    } catch (_e) {
      // ignore quota error
    }
    updateHudAndProgress();
  }

  function unlockCardById(cardId) {
    const isNew = !state.unlockedCards.includes(cardId);
    if (isNew) {
      state.unlockedCards.push(cardId);
      state.unlockedCards.sort((a, b) => a - b);
      state.coins += 20;
      saveState();
    }
    return isNew;
  }

  function markMiniGameDone(dayNum, key) {
    const fullKey = `${dayNum}-${key}`;
    if (!state.completedGames[fullKey]) {
      state.completedGames[fullKey] = true;
      state.coins += 15;
      saveState();
    }
  }

  function markDayCompleted(dayNum) {
    const dayObj = DAYS_DATA.find((x) => x.day === dayNum);
    if (dayObj) {
      dayObj.cards.forEach((c) => {
        if (!state.unlockedCards.includes(c.id)) state.unlockedCards.push(c.id);
      });
      state.unlockedCards.sort((a, b) => a - b);
    }
    if (!state.completedDays.includes(dayNum)) {
      state.completedDays.push(dayNum);
      state.completedDays.sort((a, b) => a - b);
      state.coins += 100;
    }
    saveState();
  }

  function updateHudAndProgress() {
    const clearedCount = state.completedDays.length;
    const cardsCount = state.unlockedCards.length;
    const remainingDays = Math.max(0, TOTAL_DAYS - clearedCount);

    const hudCleared = document.getElementById('hud-cleared');
    const hudCards = document.getElementById('hud-cards');
    const heroCards = document.getElementById('hero-cards-count');
    const statCards = document.getElementById('stat-unlocked-cards');
    const statDays = document.getElementById('stat-completed-days');
    const statRem = document.getElementById('stat-remaining-days');
    const openPrizeHeroBtn = document.getElementById('open-prize-hero-btn');

    if (hudCleared) hudCleared.textContent = String(clearedCount);
    if (hudCards) hudCards.textContent = String(cardsCount);
    if (heroCards) heroCards.textContent = `${cardsCount}/${TOTAL_CARDS}`;
    if (statCards) statCards.textContent = `${cardsCount} / ${TOTAL_CARDS}`;
    if (statDays) statDays.textContent = `${clearedCount} / ${TOTAL_DAYS}`;
    if (statRem) statRem.textContent = String(remainingDays);

    if (openPrizeHeroBtn) {
      openPrizeHeroBtn.classList.toggle('is-hidden', !state.grandPrizeUnlocked);
    }
  }

  /* ========================================================================
     3. AUDIO SYSTEM (ORIGINAL SONG + SMOOTH FADE DUCKING + MUTE ALL + SFX)
     ======================================================================== */
  const bgAudio = document.getElementById('bg-audio');
  const musicToggleBtn = document.getElementById('music-toggle-btn');

  const BASE_MUSIC_VOL = 0.34;
  const DUCKED_MUSIC_VOL = 0.085; // ~25% of normal volume during SFX
  const SONG_START_SEC = 34;

  let hasUserInteracted = false;
  let isMusicPlaying = false;
  let hasStartedAtOffset = false;
  let audioFileAvailable = true;

  let currentBgVol = BASE_MUSIC_VOL;
  let volAnimFrame = null;
  let duckRestoreTimer = null;

  // Smooth volume fader using requestAnimationFrame (no abrupt jumps)
  function fadeBgVolumeTo(targetVol, durationMs) {
    if (!bgAudio) return;
    if (volAnimFrame) cancelAnimationFrame(volAnimFrame);

    const startVol = bgAudio.volume;
    const delta = targetVol - startVol;
    if (Math.abs(delta) < 0.004 || durationMs <= 0) {
      currentBgVol = targetVol;
      bgAudio.volume = Math.max(0, Math.min(1, targetVol));
      return;
    }

    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - t, 2);
      currentBgVol = startVol + delta * eased;
      if (bgAudio) {
        bgAudio.volume = Math.max(0, Math.min(1, currentBgVol));
      }
      if (t < 1) {
        volAnimFrame = requestAnimationFrame(step);
      } else {
        volAnimFrame = null;
      }
    }
    volAnimFrame = requestAnimationFrame(step);
  }

  if (bgAudio) {
    bgAudio.volume = BASE_MUSIC_VOL;
    bgAudio.addEventListener('error', () => {
      audioFileAvailable = false;
    });
    const enforceStartAt34 = () => {
      if (!hasStartedAtOffset && bgAudio.duration > SONG_START_SEC && bgAudio.currentTime < SONG_START_SEC - 1) {
        try {
          bgAudio.currentTime = SONG_START_SEC;
          hasStartedAtOffset = true;
        } catch (_e) { }
      }
    };
    bgAudio.addEventListener('loadedmetadata', () => {
      audioFileAvailable = true;
      enforceStartAt34();
    });
    bgAudio.addEventListener('canplay', () => {
      audioFileAvailable = true;
      enforceStartAt34();
    });
    bgAudio.addEventListener('playing', () => {
      enforceStartAt34();
    });
    bgAudio.addEventListener('ended', () => {
      if (!state.isMuted && isMusicPlaying) {
        bgAudio.currentTime = SONG_START_SEC;
        bgAudio.play().catch(() => { });
      }
    });
  }

  function syncMuteButtonUI() {
    if (!musicToggleBtn) return;
    if (state.isMuted) {
      musicToggleBtn.textContent = '🔇 MUTED';
      musicToggleBtn.classList.remove('pixel-btn-green');
      musicToggleBtn.classList.add('pixel-btn-ice');
    } else {
      musicToggleBtn.textContent = '🔊 SOUND';
      musicToggleBtn.classList.remove('pixel-btn-ice');
      musicToggleBtn.classList.add('pixel-btn-green');
    }
  }

  function startMusicOnGesture() {
    hasUserInteracted = true;
    getAudioCtx();
    if (state.isMuted || isMusicPlaying) return;

    if (bgAudio && audioFileAvailable) {
      bgAudio.muted = false;
      bgAudio.volume = BASE_MUSIC_VOL;
      if (!hasStartedAtOffset && bgAudio.readyState >= 1 && bgAudio.duration > SONG_START_SEC) {
        try {
          bgAudio.currentTime = SONG_START_SEC;
          hasStartedAtOffset = true;
        } catch (_e) { }
      }
      const p = bgAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          isMusicPlaying = true;
          if (!hasStartedAtOffset && bgAudio.duration > SONG_START_SEC && bgAudio.currentTime < SONG_START_SEC - 1) {
            bgAudio.currentTime = SONG_START_SEC;
            hasStartedAtOffset = true;
          }
        }).catch(() => {
          isMusicPlaying = false;
        });
      } else {
        isMusicPlaying = true;
      }
    }
  }

  function toggleMuteAll() {
    hasUserInteracted = true;
    state.isMuted = !state.isMuted;
    saveState();
    syncMuteButtonUI();

    if (state.isMuted) {
      clearTimeout(duckRestoreTimer);
      if (volAnimFrame) cancelAnimationFrame(volAnimFrame);
      if (bgAudio) {
        bgAudio.muted = true;
        bgAudio.pause();
      }
      isMusicPlaying = false;
      if (masterGain && audioCtx) {
        masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
      }
    } else {
      if (masterGain && audioCtx) {
        masterGain.gain.setValueAtTime(0.85, audioCtx.currentTime);
      }
      if (bgAudio) {
        bgAudio.muted = false;
      }
      startMusicOnGesture();
      sfxCoinJump();
    }
  }

  // Smoothly duck background song to ~25% while SFX plays, then smoothly restore
  function duckMusic(sfxDurationMs = 450) {
    if (state.isMuted || !isMusicPlaying || !bgAudio || bgAudio.paused) return;
    fadeBgVolumeTo(DUCKED_MUSIC_VOL, 65);
    clearTimeout(duckRestoreTimer);
    duckRestoreTimer = setTimeout(() => {
      if (!state.isMuted && isMusicPlaying && bgAudio && !bgAudio.paused) {
        fadeBgVolumeTo(BASE_MUSIC_VOL, 230);
      }
    }, sfxDurationMs);
  }

  // Web Audio Synthesizer with Master Compressor & Anti-Stacking Throttler
  let audioCtx = null;
  let masterGain = null;
  const lastSfxTimestamps = {};

  function getAudioCtx() {
    if (!hasUserInteracted) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        audioCtx = new AC();
        const compressor = audioCtx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
        compressor.knee.setValueAtTime(18, audioCtx.currentTime);
        compressor.ratio.setValueAtTime(8, audioCtx.currentTime);
        compressor.attack.setValueAtTime(0.003, audioCtx.currentTime);
        compressor.release.setValueAtTime(0.15, audioCtx.currentTime);

        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(state.isMuted ? 0 : 0.85, audioCtx.currentTime);
        compressor.connect(masterGain);
        masterGain.connect(audioCtx.destination);
        audioCtx._outNode = compressor;
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function canPlaySfx(tag, minGapMs = 55) {
    if (state.isMuted) return false;
    const now = performance.now();
    if (lastSfxTimestamps[tag] && now - lastSfxTimestamps[tag] < minGapMs) {
      return false;
    }
    lastSfxTimestamps[tag] = now;
    return true;
  }

  function playTone(freq, startOffset, duration, type = 'square', volume = 0.12, slideTo = null) {
    if (state.isMuted) return;
    const ctx = getAudioCtx();
    if (!ctx || !ctx._outNode) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx._outNode);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // UI / Tap / Coin Jump SFX
  function sfxCoinJump() {
    if (!canPlaySfx('coin', 55)) return;
    duckMusic(340);
    playTone(987.77, 0, 0.07, 'square', 0.13);
    playTone(1318.51, 0.07, 0.18, 'square', 0.13);
  }

  // Card Unlock Shimmer SFX
  function sfxCardUnlock() {
    if (!canPlaySfx('cardUnlock', 160)) return;
    duckMusic(620);
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((f, i) => playTone(f, i * 0.065, 0.16, 'triangle', 0.16));
  }

  // Mini-Game Success SFX
  function sfxGameSuccess() {
    if (!canPlaySfx('gameWin', 200)) return;
    duckMusic(780);
    const melody = [
      [587.33, 0, 0.09],
      [783.99, 0.09, 0.09],
      [987.77, 0.18, 0.09],
      [1174.66, 0.28, 0.24]
    ];
    melody.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.14));
  }

  // Question Submitted SFX
  function sfxQuestionSubmitted() {
    if (!canPlaySfx('questionSubmit', 200)) return;
    duckMusic(680);
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((f, i) => playTone(f, i * 0.07, 0.16, 'triangle', 0.16));
  }

  // Challenge Completed ("I DID IT") SFX
  function sfxChallengeComplete() {
    if (!canPlaySfx('challengeWin', 220)) return;
    duckMusic(820);
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((f, i) => playTone(f, i * 0.07, 0.18, 'square', 0.14));
  }

  // Daily Completion Fanfare SFX
  function sfxDayComplete() {
    if (!canPlaySfx('dayComplete', 300)) return;
    duckMusic(1050);
    const fanfare = [
      [523.25, 0.0, 0.1],
      [659.25, 0.1, 0.1],
      [783.99, 0.2, 0.1],
      [1046.5, 0.3, 0.16],
      [1318.51, 0.48, 0.12],
      [1567.98, 0.62, 0.32]
    ];
    fanfare.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.15));
  }

  // Boss Hit (Punch) SFX
  function sfxPunch() {
    if (!canPlaySfx('punch', 50)) return;
    duckMusic(280);
    playTone(165, 0, 0.11, 'sawtooth', 0.20, 46);
    playTone(95, 0.015, 0.09, 'triangle', 0.17, 38);
  }

  // Kiss Tap / 1-UP SFX
  function sfxKissTap(isMilestone) {
    if (!canPlaySfx('kiss', 50)) return;
    if (isMilestone) {
      duckMusic(460);
      const notes = [659.25, 783.99, 1318.51, 1046.5, 1174.66, 1567.98];
      notes.forEach((f, idx) => playTone(f, idx * 0.05, 0.07, 'square', 0.12));
    } else {
      duckMusic(240);
      playTone(1046.5, 0, 0.06, 'triangle', 0.12, 1318.51);
    }
  }

  // Boss Victory / Stage Clear SFX
  function sfxBossVictory() {
    if (!canPlaySfx('bossWin', 250)) return;
    duckMusic(980);
    const melody = [
      [523.25, 0, 0.09],
      [659.25, 0.09, 0.09],
      [783.99, 0.18, 0.09],
      [1046.5, 0.28, 0.15],
      [783.99, 0.45, 0.09],
      [1046.5, 0.56, 0.30]
    ];
    melody.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.15));
  }

  // Finale Puzzle Solved SFX
  function sfxFinaleComplete() {
    if (!canPlaySfx('finaleSolve', 300)) return;
    duckMusic(1150);
    const fanfare = [
      [523.25, 0.0, 0.11],
      [659.25, 0.12, 0.11],
      [783.99, 0.24, 0.11],
      [1046.5, 0.36, 0.14],
      [1318.51, 0.52, 0.14],
      [1567.98, 0.68, 0.36]
    ];
    fanfare.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.15));
  }

  // Golden Gift Box Opening SFX
  function sfxGiftOpen() {
    if (!canPlaySfx('giftOpen', 300)) return;
    duckMusic(950);
    const sweep = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    sweep.forEach((f, i) => playTone(f, i * 0.065, 0.12, 'triangle', 0.16));
  }

  // Confetti / Grand Prize Reveal Chord SFX
  function sfxPrizeReveal() {
    if (!canPlaySfx('prizeReveal', 300)) return;
    duckMusic(1200);
    // Warm festive major chord arpeggio + sparkle
    playTone(523.25, 0.0, 0.45, 'triangle', 0.14);
    playTone(659.25, 0.06, 0.45, 'triangle', 0.14);
    playTone(783.99, 0.12, 0.45, 'triangle', 0.14);
    playTone(1046.5, 0.18, 0.55, 'square', 0.13);
    playTone(1567.98, 0.32, 0.42, 'triangle', 0.14);
  }

  // Santa Laughter ("Ho-Ho-Ho!") SFX on Winning the Grand Prize
  function sfxSantaLaugh() {
    if (!canPlaySfx('santa', 400)) return;
    duckMusic(1350);
    const hoHoHo = [
      [220.0, 0.0, 0.15, 185.0],
      [207.65, 0.22, 0.15, 174.61],
      [196.0, 0.44, 0.16, 164.81],
      [174.61, 0.68, 0.26, 130.81]
    ];
    hoHoHo.forEach(([f, t, d, slide]) => playTone(f, t, d, 'square', 0.18, slide));
  }

  /* ========================================================================
     4. CONSISTENT CAIRO TIME SYNC & NEXT-DAY COUNTDOWNS
     ======================================================================== */
  let syncedCairoBaseMs = Date.now();
  let syncedPerfAnchor = Date.now();
  let activeLockedModalDay = null;

  function getNowCairoMs() {
    return syncedCairoBaseMs + (Date.now() - syncedPerfAnchor);
  }

  async function syncCairoTime() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3800);
    try {
      const res = await fetch('https://worldtimeapi.org/api/timezone/Africa/Cairo', {
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data && data.datetime) {
          syncedCairoBaseMs = new Date(data.datetime).getTime();
          syncedPerfAnchor = Date.now();
        }
      }
    } catch (_e) {
      clearTimeout(timer);
      syncedCairoBaseMs = Date.now();
      syncedPerfAnchor = Date.now();
    }
    renderWorldMap();
    tickCountdowns();
  }

  function isDayUnlocked(dayObj) {
    if (state.adminUnlockAll) return true;
    return getNowCairoMs() >= getDayUnlockMs(dayObj);
  }

  function getNextLockedDay() {
    const nowMs = getNowCairoMs();
    for (let i = 0; i < DAYS_DATA.length; i++) {
      const d = DAYS_DATA[i];
      if (!isDayUnlocked(d) && getDayUnlockMs(d) > nowMs) {
        return d;
      }
    }
    return null;
  }

  function formatDurationShort(ms) {
    const safe = Math.max(0, ms);
    const days = Math.floor(safe / 86400000);
    const hrs = Math.floor((safe / 3600000) % 24);
    const mins = Math.floor((safe / 60000) % 60);
    const secs = Math.floor((safe / 1000) % 60);
    const hh = String(hrs).padStart(2, '0');
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    return days > 0 ? `${days}D ${hh}H ${mm}M ${ss}S` : `${hh}:${mm}:${ss}`;
  }

  function tickCountdowns() {
    const nowMs = getNowCairoMs();

    // 1. Day 17 Castle NYE countdown digits
    const diffNye = Math.max(0, NYE_TARGET_MS - nowMs);
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');
    if (dEl) dEl.textContent = String(Math.floor(diffNye / 86400000)).padStart(2, '0');
    if (hEl) hEl.textContent = String(Math.floor((diffNye / 3600000) % 24)).padStart(2, '0');
    if (mEl) mEl.textContent = String(Math.floor((diffNye / 60000) % 60)).padStart(2, '0');
    if (sEl) sEl.textContent = String(Math.floor((diffNye / 1000) % 60)).padStart(2, '0');

    // 2. Map Progress Bar: Next Locked Day Countdown
    const nextLbl = document.getElementById('next-unlock-label');
    const nextTimer = document.getElementById('next-unlock-timer');
    if (nextLbl && nextTimer) {
      const nextDay = getNextLockedDay();
      if (nextDay) {
        const diff = Math.max(0, getDayUnlockMs(nextDay) - nowMs);
        nextLbl.textContent = `⏳ STAGE ${nextDay.day} (${nextDay.label}) UNLOCKS IN:`;
        nextTimer.textContent = formatDurationShort(diff);
      } else {
        nextLbl.textContent = '🎄 ALL 17 CHRISTMAS STAGES ARE OPEN!';
        nextTimer.textContent = 'READY ★';
      }
    }

    // 3. Active Locked-Day Modal live countdown
    if (activeLockedModalDay) {
      const pill = document.getElementById('locked-modal-countdown');
      if (pill) {
        const diff = Math.max(0, getDayUnlockMs(activeLockedModalDay) - nowMs);
        pill.textContent = `⏳ UNLOCKS IN: ${formatDurationShort(diff)}`;
      }
    }
  }

  /* ========================================================================
     5. PIXEL SNOWFALL & CONFETTI/SPARKLE FX CANVASES
     ======================================================================== */
  const snowCanvas = document.getElementById('snow-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  let snowCtx = null;
  let fxCtx = null;
  let flakes = [];
  let fxParticles = [];

  function initCanvases() {
    if (!snowCanvas || !fxCanvas) return;
    snowCtx = snowCanvas.getContext('2d');
    fxCtx = fxCanvas.getContext('2d');
    resizeCanvases();
    window.addEventListener('resize', resizeCanvases);

    const flakeCount = window.innerWidth < 720 ? 24 : 40;
    flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() < 0.5 ? 4 : 6,
      vy: 0.7 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.45
    }));
    requestAnimationFrame(loopCanvases);
  }

  function resizeCanvases() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    snowCanvas.width = w;
    snowCanvas.height = h;
    fxCanvas.width = w;
    fxCanvas.height = h;
  }

  function spawnPixelFirework(x, y, count = 26, useGold = false) {
    const colors = useGold
      ? ['#FBD000', '#FFF099', '#E52521', '#1B7A3D', '#FFFDF7']
      : ['#E52521', '#1B7A3D', '#FFFDF7', '#9CD6FF', '#FFF6E3'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const sp = 3 + Math.random() * 6;
      fxParticles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.5,
        g: 0.14,
        size: 6 + Math.floor(Math.random() * 5),
        color: colors[i % colors.length],
        life: 1
      });
    }
  }

  function spawnConfettiShower(burstCount = 55) {
    const colors = ['#FBD000', '#E52521', '#1B7A3D', '#FFFDF7', '#9CD6FF', '#FFF099'];
    const w = window.innerWidth;
    for (let i = 0; i < burstCount; i++) {
      fxParticles.push({
        x: Math.random() * w,
        y: -10 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 3.5,
        vy: 2.5 + Math.random() * 4.2,
        g: 0.05,
        size: 6 + Math.floor(Math.random() * 6),
        color: colors[i % colors.length],
        life: 1.35
      });
    }
  }

  let fxWasActive = false;
  let lastSnowDraw = 0;

  function loopCanvases(now) {
    const w = snowCanvas.width;
    const h = snowCanvas.height;

    if (snowCtx && (!lastSnowDraw || now - lastSnowDraw >= 32)) {
      lastSnowDraw = now;
      snowCtx.clearRect(0, 0, w, h);
      snowCtx.fillStyle = '#FFFDF7';
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * 1.35;
        f.x += f.vx * 1.35;
        if (f.y > h) { f.y = -8; f.x = Math.random() * w; }
        if (f.x < 0) f.x = w;
        if (f.x > w) f.x = 0;
        snowCtx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
      }
    }

    if (fxCtx) {
      if (fxParticles.length > 0) {
        fxWasActive = true;
        fxCtx.clearRect(0, 0, w, h);
        for (let i = fxParticles.length - 1; i >= 0; i--) {
          const p = fxParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.g;
          p.life -= 0.02;
          if (p.life <= 0 || p.y > h + 20) {
            fxParticles.splice(i, 1);
            continue;
          }
          fxCtx.globalAlpha = Math.min(1, p.life);
          fxCtx.fillStyle = p.color;
          fxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }
        fxCtx.globalAlpha = 1;
      } else if (fxWasActive) {
        fxCtx.clearRect(0, 0, w, h);
        fxWasActive = false;
      }
    }

    requestAnimationFrame(loopCanvases);
  }

  /* ========================================================================
     6. WELCOME SCREEN, LOCKED MODAL, CARD GALLERY & SECRET DEV PANEL
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('is-hidden'), 3200);
  }

  function openWelcomeScreen() {
    const el = document.getElementById('welcome-screen');
    const startBtn = document.getElementById('welcome-start-btn');
    if (!el) return;
    if (startBtn) {
      startBtn.textContent = state.completedDays.length > 0 || state.unlockedCards.length > 0
        ? '🎄 CONTINUE CHRISTMAS ADVENTURE ▶'
        : '🎄 START CHRISTMAS ADVENTURE ▶';
    }
    el.classList.remove('is-hidden');
  }

  function closeWelcomeScreen() {
    const el = document.getElementById('welcome-screen');
    if (el) el.classList.add('is-hidden');
    if (!state.welcomeSeen) {
      state.welcomeSeen = true;
      saveState();
    }
  }

  function openLockedDayModal(dayObj) {
    activeLockedModalDay = dayObj;
    const modal = document.getElementById('locked-day-modal');
    const enEl = document.getElementById('locked-modal-en');
    const arEl = document.getElementById('locked-modal-ar');
    if (!modal) return;

    const prettyDate = dayObj.isFinale ? 'JANUARY 1, 2027 (12:00 AM)' : `${dayObj.label}, 2026`;
    if (enEl) {
      enEl.textContent = `This day unlocks on ${prettyDate}.`;
    }
    if (arEl) {
      arEl.textContent = dayObj.isFinale
        ?'اليوم مقفول بامر من بابا نويل ❤️ الليفل الأخير ومفاجأة رأس السنة هتفتح يوم 1/1 الساعة 12:00 منتصف الليل!'
        : `اليوم مقفول بامر من بابا نويل ❤️ ليفل يوم ${dayObj.label} هيفتح في ميعاده الساعة 12:00 منتصف الليل!`;
    }
    tickCountdowns();
    modal.classList.remove('is-hidden');
  }

  function closeLockedDayModal() {
    activeLockedModalDay = null;
    const modal = document.getElementById('locked-day-modal');
    if (modal) modal.classList.add('is-hidden');
  }

  // Collectible Card Gallery (34 Cards)
  function openCardGallery() {
    const modal = document.getElementById('gallery-modal');
    const grid = document.getElementById('gallery-grid');
    const sub = document.getElementById('gallery-subtitle');
    if (!modal || !grid) return;

    if (sub) {
      const doneInteractiveCount = Object.keys(state.interactiveProgress).length;
      sub.textContent = `${state.unlockedCards.length} / ${TOTAL_CARDS} STORY CARDS • ${doneInteractiveCount} / 16 INTERACTIVE`;
    }

    grid.innerHTML = '';

    const storyHead = document.createElement('div');
    storyHead.className = 'gallery-section-heading';
    storyHead.textContent = `🃏 COLLECTIBLE STORY CARDS (${state.unlockedCards.length} / ${TOTAL_CARDS})`;
    grid.appendChild(storyHead);

    ALL_CARDS.forEach((card) => {
      const isUnlocked = state.unlockedCards.includes(card.id);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'gallery-card-item ' + (isUnlocked ? '' : 'is-locked-card');

      if (isUnlocked) {
        item.innerHTML = `
          <div class="gallery-thumb-box">
            <img src="${card.img}" alt="Card ${card.id}" class="gallery-thumb-img" loading="lazy" decoding="async" />
          </div>
          <span class="gallery-card-num">★ CARD #${String(card.id).padStart(2, '0')} • ${card.dayLabel}</span>
          <p class="gallery-card-snippet" dir="rtl">${card.text}</p>
        `;
        item.addEventListener('click', () => {
          sfxCoinJump();
          openSingleCardViewer(card);
        });
      } else {
        item.innerHTML = `
          <div class="gallery-thumb-box">
            <div class="gallery-silhouette">
              <span style="font-size:1.6rem;">🔒</span>
              <span>LOCKED</span>
            </div>
          </div>
          <span class="gallery-card-num">CARD #${String(card.id).padStart(2, '0')}</span>
          <p class="gallery-card-snippet" dir="ltr" style="font-size:0.65rem;color:#475569;">Unlocks on ${card.dayLabel}</p>
        `;
        item.addEventListener('click', () => {
          sfxPunch();
          showToast(`🔒 الكارت رقم #${card.id} هيفتح لما تلعبي ليفل يوم ${card.dayLabel} ❤️`);
        });
      }

      grid.appendChild(item);
    });

    const interHead = document.createElement('div');
    interHead.className = 'gallery-section-heading';
    interHead.style.marginTop = '8px';
    interHead.textContent = `💌 QUESTION & CHALLENGE CARDS (${Object.keys(state.interactiveProgress).length} / 16)`;
    grid.appendChild(interHead);

    Object.keys(INTERACTIVE_CARDS_BY_DAY).forEach((dayKey) => {
      const dayNum = Number(dayKey);
      const def = INTERACTIVE_CARDS_BY_DAY[dayNum];
      const dayObj = DAYS_DATA.find((x) => x.day === dayNum);
      const savedEntry = state.interactiveProgress[dayNum];
      const isCompleted = Boolean(savedEntry && savedEntry.completed);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'gallery-card-item ' + (isCompleted ? '' : 'is-locked-card');

      if (isCompleted) {
        const isQ = def.type === 'question';
        item.innerHTML = `
          <div class="gallery-thumb-box" style="background:${isQ ? '#1B7A3D' : '#E52521'};color:#FFFDF7;flex-direction:column;padding:8px;gap:4px;">
            <span style="font-size:1.7rem;">${isQ ? '💌' : '⚡'}</span>
            <span style="font-family:var(--font-arcade);font-size:0.44rem;">${isQ ? 'QUESTION' : 'CHALLENGE'}</span>
          </div>
          <span class="gallery-card-num">★ DAY ${dayNum} • ${dayObj ? dayObj.label : ''}</span>
          <p class="gallery-card-snippet" dir="rtl">${savedEntry.answer || 'تم التنفيذ ❤️'}</p>
        `;
        item.addEventListener('click', () => {
          sfxCoinJump();
          openInteractiveCardViewer(dayNum, def, savedEntry, dayObj);
        });
      } else {
        item.innerHTML = `
          <div class="gallery-thumb-box">
            <div class="gallery-silhouette">
              <span style="font-size:1.6rem;">🔒</span>
              <span>${def.type === 'question' ? 'QUESTION' : 'CHALLENGE'}</span>
            </div>
          </div>
          <span class="gallery-card-num">DAY ${dayNum} • ${dayObj ? dayObj.label : ''}</span>
          <p class="gallery-card-snippet" dir="ltr" style="font-size:0.65rem;color:#475569;">Unlocks on ${dayObj ? dayObj.label : ''}</p>
        `;
        item.addEventListener('click', () => {
          sfxPunch();
          showToast(`🔒 كارت يوم ${dayObj ? dayObj.label : dayNum} هيفتح لما تلعبي الليفل ❤️`);
        });
      }

      grid.appendChild(item);
    });

    modal.classList.remove('is-hidden');
  }

  function openInteractiveCardViewer(dayNum, def, savedEntry, dayObj) {
    const modal = document.getElementById('card-viewer-modal');
    const host = document.getElementById('card-viewer-content');
    if (!modal || !host) return;

    const isQ = def.type === 'question';
    host.innerHTML = `
      <span class="card-badge" dir="ltr">
        ${isQ ? '💌 QUESTION CARD' : '⚡ CHALLENGE CARD'} • DAY ${dayNum} (${dayObj ? dayObj.label : ''})
      </span>
      <div class="card-arabic-text" dir="rtl">${def.prompt}</div>
      <div class="interactive-answer-box" dir="rtl">
        <span class="interactive-answer-lbl" dir="ltr">${isQ ? 'YOUR SAVED ANSWER:' : 'CHALLENGE STATUS:'}</span>
        <div class="interactive-answer-val">${savedEntry.answer || 'تم التنفيذ ❤️'}</div>
      </div>
      ${savedEntry.response ? `<div class="romantic-reply-box" dir="rtl">${savedEntry.response}</div>` : ''}
      <button type="button" id="close-card-viewer-btn" class="pixel-btn pixel-btn-red btn-sm" dir="ltr">
        ✕ CLOSE CARD
      </button>
    `;
    document.getElementById('close-card-viewer-btn').addEventListener('click', () => {
      sfxCoinJump();
      modal.classList.add('is-hidden');
    });
    modal.classList.remove('is-hidden');
  }

  function closeCardGallery() {
    const modal = document.getElementById('gallery-modal');
    if (modal) modal.classList.add('is-hidden');
  }

  function openSingleCardViewer(card) {
    const modal = document.getElementById('card-viewer-modal');
    const host = document.getElementById('card-viewer-content');
    if (!modal || !host) return;

    host.innerHTML = `
      <span class="card-badge" dir="ltr">★ CARD #${card.id} • DAY ${card.day} (${card.dayLabel}) ★</span>
      ${buildMemeFrameHtml(card)}
      <div class="card-arabic-text" dir="rtl">${card.text}</div>
      <button type="button" id="close-card-viewer-btn" class="pixel-btn pixel-btn-red btn-sm" dir="ltr">
        ✕ CLOSE CARD
      </button>
    `;
    document.getElementById('close-card-viewer-btn').addEventListener('click', () => {
      sfxCoinJump();
      modal.classList.add('is-hidden');
    });
    modal.classList.remove('is-hidden');
  }

  // Hidden Developer Testing Mechanism (10 Consecutive Clicks on YMYM HUD Logo)
  function bindSecretAdmin() {
    const logoBtn = document.getElementById('hud-logo');
    const panel = document.getElementById('admin-panel');
    const closeBtn = document.getElementById('admin-close-btn');
    const unlockBtn = document.getElementById('admin-unlock-btn');
    const unlockCardsBtn = document.getElementById('admin-unlock-cards-btn');
    const testPuzzleBtn = document.getElementById('admin-test-puzzle-btn');
    const resetBtn = document.getElementById('admin-reset-btn');
    const jumpGrid = document.getElementById('admin-jump-grid');

    let clicks = 0;
    let resetClickTimer = null;

    if (logoBtn) {
      logoBtn.addEventListener('click', () => {
        startMusicOnGesture();
        clicks++;
        clearTimeout(resetClickTimer);
        resetClickTimer = setTimeout(() => { clicks = 0; }, 2200);

        if (clicks >= 10) {
          clicks = 0;
          sfxGameSuccess();
          panel.classList.toggle('is-hidden');
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => panel.classList.add('is-hidden'));
    }

    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        state.adminUnlockAll = !state.adminUnlockAll;
        unlockBtn.textContent = 'UNLOCK ALL 17 DAYS: ' + (state.adminUnlockAll ? 'ON' : 'OFF');
        sfxCoinJump();
        renderWorldMap();
        tickCountdowns();
      });
    }

    if (unlockCardsBtn) {
      unlockCardsBtn.addEventListener('click', () => {
        ALL_CARDS.forEach((c) => {
          if (!state.unlockedCards.includes(c.id)) state.unlockedCards.push(c.id);
        });
        state.unlockedCards.sort((a, b) => a - b);
        saveState();
        sfxCardUnlock();
        showToast('تم فتح الـ 34 كارت للتجربة! 🃏');
      });
    }

    if (testPuzzleBtn) {
      testPuzzleBtn.addEventListener('click', () => {
        panel.classList.add('is-hidden');
        worldMapScreen.classList.add('is-hidden');
        stageScreen.classList.remove('is-hidden');
        stageDayBadge.textContent = 'DAY 17 • FINAL PUZZLE';
        stageStepLabel.textContent = 'SECRET LOCK';
        renderStepProgress(5, 6);
        renderFinalPuzzle();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.completedDays = [];
        state.unlockedCards = [];
        state.completedGames = {};
        state.interactiveProgress = {};
        state.lastResponseIdx = -1;
        state.finalPuzzleSolved = false;
        state.grandPrizeUnlocked = false;
        state.grandPrizeClaimed = false;
        state.coins = 0;
        state.welcomeSeen = false;
        localStorage.removeItem(STORAGE_KEY_V1);
        saveState();
        showWorldMap();
        showToast('تم إعادة ضبط كل التقدم بنجاح! 🔄');
      });
    }

    if (jumpGrid) {
      jumpGrid.innerHTML = '';
      DAYS_DATA.forEach((d) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pixel-btn pixel-btn-snow btn-xs';
        b.textContent = 'D' + d.day;
        b.addEventListener('click', () => {
          startMusicOnGesture();
          sfxCoinJump();
          panel.classList.add('is-hidden');
          openDayStage(d.day);
        });
        jumpGrid.appendChild(b);
      });
    }
  }

  /* ========================================================================
     7. WORLD MAP RENDERING (17 NODES + PROGRESS + FRIENDLY LOCKED FEEDBACK)
     ======================================================================== */
  const worldMapScreen = document.getElementById('world-map-screen');
  const stageScreen = document.getElementById('stage-screen');
  const stageBody = document.getElementById('stage-body');
  const stageDayBadge = document.getElementById('stage-day-badge');
  const stageStepLabel = document.getElementById('stage-step-label');
  const stageProgressTrack = document.getElementById('stage-progress-track');

  let activeCleanups = [];
  function registerCleanup(fn) {
    activeCleanups.push(fn);
  }
  function runCleanups() {
    activeCleanups.forEach((fn) => {
      try { fn(); } catch (_e) { }
    });
    activeCleanups = [];
  }

  function renderStepProgress(currentStep, totalSteps) {
    if (!stageProgressTrack) return;
    stageProgressTrack.innerHTML = '';
    for (let i = 1; i <= totalSteps; i++) {
      const pip = document.createElement('div');
      pip.className = 'step-pip ' + (i < currentStep ? 'is-done' : i === currentStep ? 'is-active' : '');
      stageProgressTrack.appendChild(pip);
    }
  }

  // Mobile-safe Winding Winter City Road Coordinates (x%, y%)
  const CITY_NODE_POSITIONS = [
    [26, 4.8],  // Day 1 (Dec 16)
    [60, 9.8],  // Day 2
    [73, 14.8], // Day 3
    [45, 19.8], // Day 4
    [26, 24.8], // Day 5
    [33, 30.8], // Day 6
    [60, 35.8], // Day 7
    [74, 41.8], // Day 8
    [52, 46.8], // Day 9
    [26, 51.8], // Day 10 (Dec 25 - Christmas Day)
    [28, 57.8], // Day 11
    [54, 62.8], // Day 12
    [73, 68.8], // Day 13
    [66, 74.5], // Day 14
    [35, 79.5], // Day 15
    [50, 84.8], // Day 16 (Dec 31)
    [50, 93.6]  // Day 17 (Jan 1 - Grand Finale Castle)
  ];

  function renderWorldMap() {
    updateHudAndProgress();
    const grid = document.getElementById('world-map-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DAYS_DATA.forEach((d, idx) => {
      const unlocked = isDayUnlocked(d);
      const cleared = unlocked && state.completedDays.includes(d.day);
      const [px, py] = CITY_NODE_POSITIONS[idx] || [50, 50];

      const node = document.createElement('button');
      node.type = 'button';
      node.style.left = px + '%';
      node.style.top = py + '%';
      node.className =
        'map-node ' +
        (d.isFinale ? 'node-finale ' : '') +
        (cleared ? 'node-cleared' : unlocked ? 'node-unlocked' : 'node-locked');

      const statusText = cleared
        ? '🚩 REPLAY'
        : unlocked
          ? (d.isFinale ? '🏰 PLAY FINALE ▶' : '▶ AVAILABLE')
          : '🔒 LOCKED';

      if (d.isFinale) {
        node.innerHTML = `
          <span class="node-finale-title">🏰 DAY 17 • JAN 1 FINAL CASTLE 🎆</span>
          ${!unlocked ? `
            <span class="node-nye-notice" dir="rtl">🔒 النهاية الكبيرة والهدية السرية هتفتح يوم 1/1 الساعة 12:00 منتصف الليل</span>
            <div class="node-countdown-row" dir="ltr">
              <div class="node-cd-item"><span id="cd-days" class="node-cd-num">00</span><span class="node-cd-lbl">DAYS</span></div>
              <span class="node-cd-sep">:</span>
              <div class="node-cd-item"><span id="cd-hours" class="node-cd-num">00</span><span class="node-cd-lbl">HRS</span></div>
              <span class="node-cd-sep">:</span>
              <div class="node-cd-item"><span id="cd-mins" class="node-cd-num">00</span><span class="node-cd-lbl">MIN</span></div>
              <span class="node-cd-sep">:</span>
              <div class="node-cd-item"><span id="cd-secs" class="node-cd-num">00</span><span class="node-cd-lbl">SEC</span></div>
            </div>
          ` : ''}
          <span class="node-status">${statusText}</span>
        `;
      } else {
        const dayCardsUnlocked = d.cards.filter((c) => state.unlockedCards.includes(c.id)).length;
        node.innerHTML = `
          <span class="node-day-num">DAY ${d.day} • 🃏${dayCardsUnlocked}/2</span>
          <span class="node-date">${d.label}</span>
          <span class="node-status">${statusText}</span>
        `;
      }

      node.addEventListener('click', () => {
        startMusicOnGesture();
        if (!unlocked) {
          sfxPunch();
          openLockedDayModal(d);
          return;
        }
        sfxCoinJump();
        openDayStage(d.day);
      });

      grid.appendChild(node);
    });

    tickCountdowns();
  }

  let prevStepHandler = null;
  function setPrevStepHandler(fn) {
    prevStepHandler = typeof fn === 'function' ? fn : null;
    const prevBtn = document.getElementById('stage-prev-step-btn');
    if (prevBtn) {
      prevBtn.classList.toggle('is-hidden', !prevStepHandler);
    }
  }

  function showWorldMap() {
    runCleanups();
    setPrevStepHandler(null);
    stageScreen.classList.add('is-hidden');
    worldMapScreen.classList.remove('is-hidden');
    renderWorldMap();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ========================================================================
     8. STAGE ORCHESTRATOR (DAYS 1–16 & DAY 17 GRAND FINALE SEQUENCE)
     ======================================================================== */
  function openDayStage(dayNum) {
    const dayObj = DAYS_DATA.find((x) => x.day === dayNum);
    if (!dayObj) return;

    runCleanups();
    setPrevStepHandler(null);
    worldMapScreen.classList.add('is-hidden');
    stageScreen.classList.remove('is-hidden');
    stageDayBadge.textContent = `DAY ${dayObj.day} • ${dayObj.label}`;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (dayObj.isFinale) {
      runDay17Finale(dayObj);
    } else {
      runRegularDay(dayObj);
    }
  }

  // Regular Day Flow (Days 1–16):
  // Step 1: Mini-Game 1 -> Step 2: Card 1 -> Step 3: Mini-Game 2 -> Step 4: Card 2
  // -> Step 5: Interactive Card (Question OR Challenge) -> Step 6: Punch Challenge -> Step 7: Kiss Challenge -> Completion Screen
  function runRegularDay(dayObj) {
    const TOTAL_STEPS = 7;

    const step1 = () => {
      setPrevStepHandler(null);
      stageStepLabel.textContent = `STEP 1/${TOTAL_STEPS} • GAME 1`;
      renderStepProgress(1, TOTAL_STEPS);
      renderMiniGame(dayObj.games[0], dayObj.day, `UNLOCKING CARD #${dayObj.cards[0].id}`, () => {
        markMiniGameDone(dayObj.day, 'g1');
        stepCardA();
      });
    };

    const stepCardA = () => {
      setPrevStepHandler(step1);
      stageStepLabel.textContent = `STEP 2/${TOTAL_STEPS} • CARD #${dayObj.cards[0].id}`;
      renderStepProgress(2, TOTAL_STEPS);
      renderMemeCard(dayObj.cards[0], 'NEXT MINI-GAME ▶', () => {
        sfxCoinJump();
        step2();
      });
    };

    const step2 = () => {
      setPrevStepHandler(stepCardA);
      stageStepLabel.textContent = `STEP 3/${TOTAL_STEPS} • GAME 2`;
      renderStepProgress(3, TOTAL_STEPS);
      renderMiniGame(dayObj.games[1], dayObj.day, `UNLOCKING CARD #${dayObj.cards[1].id}`, () => {
        markMiniGameDone(dayObj.day, 'g2');
        stepCardB();
      });
    };

    const stepCardB = () => {
      setPrevStepHandler(step2);
      stageStepLabel.textContent = `STEP 4/${TOTAL_STEPS} • CARD #${dayObj.cards[1].id}`;
      renderStepProgress(4, TOTAL_STEPS);
      renderMemeCard(dayObj.cards[1], 'OPEN SPECIAL CARD ▶', () => {
        sfxCoinJump();
        stepInteractive();
      });
    };

    const stepInteractive = () => {
      setPrevStepHandler(stepCardB);
      const cardDef = INTERACTIVE_CARDS_BY_DAY[dayObj.day];
      stageStepLabel.textContent = `STEP 5/${TOTAL_STEPS} • ${cardDef && cardDef.type === 'challenge' ? 'CHALLENGE' : 'QUESTION'}`;
      renderStepProgress(5, TOTAL_STEPS);
      renderInteractiveCard(dayObj, () => {
        sfxCoinJump();
        stepPunch();
      });
    };

    const stepPunch = () => {
      setPrevStepHandler(stepInteractive);
      stageStepLabel.textContent = `STEP 6/${TOTAL_STEPS} • PUNCH CHALLENGE`;
      renderStepProgress(6, TOTAL_STEPS);
      renderBossPunch(() => {
        markMiniGameDone(dayObj.day, 'punch');
        sfxBossVictory();
        stepKiss();
      });
    };

    const stepKiss = () => {
      setPrevStepHandler(stepPunch);
      stageStepLabel.textContent = `STEP 7/${TOTAL_STEPS} • KISS CHALLENGE`;
      renderStepProgress(7, TOTAL_STEPS);
      renderBossKiss(dayObj.day, () => {
        markMiniGameDone(dayObj.day, 'kiss');
        markDayCompleted(dayObj.day);
        sfxDayComplete();
        spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 3, 40, false);
        setPrevStepHandler(stepKiss);
        renderDayCompleteCard(dayObj);
      });
    };

    step1();
  }

  // Day 17 (Jan 1) Mandatory Grand Finale Sequence:
  // Boss Battle -> Mini-Game 1 -> Card #33 -> Last Mini-Game (Flagpole) -> Last Card (#34)
  // -> Final Puzzle -> Solve -> Locked Golden Gift Box -> "YOU FOUND THE GRAND PRIZE" + Opening + Confetti + Santa Laugh -> Golden 2027 GRAND PRIZE Ticket
  function runDay17Finale(dayObj) {
    const TOTAL_STEPS = 7;

    const stepBossPunch = () => {
      setPrevStepHandler(null);
      stageStepLabel.textContent = `FINALE 1/${TOTAL_STEPS} • FINAL BOSS`;
      renderStepProgress(1, TOTAL_STEPS);
      renderBossPunch(() => {
        markMiniGameDone(17, 'punch');
        sfxBossVictory();
        stepBossKiss();
      });
    };

    const stepBossKiss = () => {
      setPrevStepHandler(stepBossPunch);
      stageStepLabel.textContent = `FINALE 1/${TOTAL_STEPS} • LOVE METER`;
      renderStepProgress(1, TOTAL_STEPS);
      renderBossKiss(17, () => {
        markMiniGameDone(17, 'kiss');
        sfxBossVictory();
        stepGame1();
      });
    };

    const stepGame1 = () => {
      setPrevStepHandler(stepBossKiss);
      stageStepLabel.textContent = `FINALE 2/${TOTAL_STEPS} • WINTER HUNT`;
      renderStepProgress(2, TOTAL_STEPS);
      renderMiniGame(dayObj.games[0], 17, 'UNLOCKING CARD #33', () => {
        markMiniGameDone(17, 'g1');
        stepCard33();
      });
    };

    const stepCard33 = () => {
      setPrevStepHandler(stepGame1);
      stageStepLabel.textContent = `FINALE 3/${TOTAL_STEPS} • CARD #33`;
      renderStepProgress(3, TOTAL_STEPS);
      renderMemeCard(dayObj.cards[0], 'FINAL MINI-GAME ▶', () => {
        sfxCoinJump();
        stepLastMiniGame();
      });
    };

    const stepLastMiniGame = () => {
      setPrevStepHandler(stepCard33);
      stageStepLabel.textContent = `FINALE 4/${TOTAL_STEPS} • LAST GAME`;
      renderStepProgress(4, TOTAL_STEPS);
      renderMiniGame(dayObj.games[1], 17, 'UNLOCKING FINAL CARD #34', () => {
        markMiniGameDone(17, 'g2');
        stepLastCard34();
      });
    };

    // Crucial: The last card (#34) does NOT reveal the reward; it unlocks the Final Puzzle!
    const stepLastCard34 = () => {
      setPrevStepHandler(stepLastMiniGame);
      stageStepLabel.textContent = `FINALE 5/${TOTAL_STEPS} • LAST CARD #34`;
      renderStepProgress(5, TOTAL_STEPS);
      renderMemeCard(dayObj.cards[1], '🔐 UNLOCK THE FINAL PUZZLE ▶', () => {
        sfxCoinJump();
        markDayCompleted(17);
        setPrevStepHandler(stepLastCard34);
        stageStepLabel.textContent = `FINALE 6/${TOTAL_STEPS} • FINAL PUZZLE`;
        renderStepProgress(6, TOTAL_STEPS);
        renderFinalPuzzle();
      });
    };

    stepBossPunch();
  }

  /* ========================================================================
     9. CARD UNLOCK VIEW, DAILY COMPLETION SCREEN & BOSS BATTLES
     ======================================================================== */
  function buildMemeFrameHtml(card) {
    if (!card.img) return '';
    return `
      <div class="meme-frame">
        <img
          src="${card.img}"
          alt="${card.memeDesc || 'Christmas Card'}"
          class="meme-img"
          decoding="async"
          onerror="this.parentElement.style.display='none';"
        />
      </div>
    `;
  }

  function renderMemeCard(card, btnLabel, onNext) {
    runCleanups();
    const isAlreadyUnlocked = state.unlockedCards.includes(card.id);
    const totalIfUnlocked = isAlreadyUnlocked ? state.unlockedCards.length : state.unlockedCards.length + 1;

    stageBody.innerHTML = `
      <div class="flip-card-scene">
        <div id="flip-card-inner" class="flip-card-inner">
          <!-- Face-Down Back (Tap to Flip) -->
          <button type="button" id="flip-card-back-btn" class="flip-card-face flip-card-back" aria-label="Tap to flip card">
            <div class="flip-back-inner-frame">
              <span class="flip-back-badge" dir="ltr">🎄 CHRISTMAS CARD #${card.id} ❄️</span>
              <div class="flip-back-emblem">🎁</div>
              <span class="flip-back-hint-cta" dir="rtl">اضغطي عشان تاخدي المفاجأة 👆✨</span>
            </div>
          </button>

          <!-- Face-Up Front (Revealed After Flip) -->
          <article class="flip-card-face flip-card-front story-card">
            <div id="card-unlock-banner" class="card-unlock-banner" dir="ltr">
              ${!isAlreadyUnlocked ? '✨ NEW CHRISTMAS CARD COLLECTED!' : '🃏 COLLECTED CHRISTMAS CARD'} (${totalIfUnlocked}/${TOTAL_CARDS})
            </div>
            <span class="card-badge" dir="ltr">★ CARD #${card.id} UNLOCKED ★</span>
            ${buildMemeFrameHtml(card)}
            <div class="card-arabic-text" dir="rtl">${card.text}</div>
            <button type="button" id="card-next-btn" class="pixel-btn pixel-btn-green" dir="ltr">
              ${btnLabel}
            </button>
          </article>
        </div>
      </div>
    `;

    const innerEl = document.getElementById('flip-card-inner');
    const backBtn = document.getElementById('flip-card-back-btn');
    const nextBtn = document.getElementById('card-next-btn');
    let flipped = false;

    backBtn.addEventListener('click', () => {
      if (flipped) return;
      flipped = true;
      unlockCardById(card.id);
      innerEl.classList.add('is-flipped');
      sfxCardUnlock();
      spawnPixelFirework(window.innerWidth / 2, Math.min(260, window.innerHeight * 0.32), 26, false);
    });

    nextBtn.addEventListener('click', () => {
      if (!flipped) return;
      onNext();
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     9B. INTERACTIVE QUESTION CARDS & CHALLENGE CARDS (WITH IMPOSSIBLE SKIP)
     ======================================================================== */
  function pickNonRepeatingRomanticResponse() {
    let idx = Math.floor(Math.random() * ROMANTIC_RESPONSES.length);
    if (ROMANTIC_RESPONSES.length > 1 && idx === state.lastResponseIdx) {
      idx = (idx + 1) % ROMANTIC_RESPONSES.length;
    }
    state.lastResponseIdx = idx;
    return ROMANTIC_RESPONSES[idx];
  }

  function renderInteractiveCard(dayObj, onNext) {
    runCleanups();
    const def = INTERACTIVE_CARDS_BY_DAY[dayObj.day];
    if (!def) {
      onNext();
      return;
    }
    if (def.type === 'question') {
      renderQuestionCard(def, dayObj, onNext);
    } else {
      renderChallengeCard(def, dayObj, onNext);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderQuestionCard(def, dayObj, onNext) {
    const saved = state.interactiveProgress[dayObj.day];
    const hasChoices = Array.isArray(def.choices) && def.choices.length > 0;
    let selectedChoice = saved && saved.answer ? saved.answer : '';

    function renderView() {
      const currentSaved = state.interactiveProgress[dayObj.day];
      if (currentSaved && currentSaved.completed) {
        stageBody.innerHTML = `
          <article class="interactive-card">
            <span class="interactive-type-badge" dir="ltr">💌 QUESTION CARD • DAY ${dayObj.day}</span>
            <div class="interactive-title-ar" dir="rtl">${def.prompt}</div>

            <div class="interactive-answer-box" dir="rtl">
              <span class="interactive-answer-lbl" dir="ltr">YOUR ANSWER:</span>
              <div class="interactive-answer-val">${currentSaved.answer}</div>
            </div>

            <div class="romantic-reply-box" dir="rtl">${currentSaved.response}</div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;" dir="ltr">
              <button type="button" id="q-next-btn" class="pixel-btn pixel-btn-red">
                🥊 PUNCH CHALLENGE ▶
              </button>
            </div>
          </article>
        `;
        document.getElementById('q-next-btn').addEventListener('click', onNext);
        return;
      }

      stageBody.innerHTML = `
        <article class="interactive-card">
          <span class="interactive-type-badge" dir="ltr">💌 QUESTION CARD • DAY ${dayObj.day}</span>
          <div class="interactive-title-ar" dir="rtl">${def.prompt}</div>

          ${hasChoices
          ? `<div id="q-choices" class="choice-grid" dir="rtl"></div>`
          : `<textarea id="q-text-input" class="interactive-input" dir="rtl" placeholder="${def.placeholder || 'اكتبي إجابتك هنا...'}"></textarea>`
        }

          <button type="button" id="q-submit-btn" class="pixel-btn pixel-btn-green" dir="ltr">
            💌 SUBMIT ANSWER ❤️
          </button>
        </article>
      `;

      if (hasChoices) {
        const choicesHost = document.getElementById('q-choices');
        def.choices.forEach((c) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice-pill-btn ' + (selectedChoice === c ? 'is-selected' : '');
          b.textContent = c;
          b.addEventListener('click', () => {
            sfxCoinJump();
            selectedChoice = c;
            choicesHost.querySelectorAll('.choice-pill-btn').forEach((el) => el.classList.remove('is-selected'));
            b.classList.add('is-selected');
          });
          choicesHost.appendChild(b);
        });
      }

      document.getElementById('q-submit-btn').addEventListener('click', () => {
        let answer = '';
        if (hasChoices) {
          answer = selectedChoice;
        } else {
          const inputEl = document.getElementById('q-text-input');
          answer = inputEl ? inputEl.value.trim() : '';
        }

        if (!answer) {
          sfxPunch();
          showToast(hasChoices ? 'اختاري إجابة الأول يا نن عيني ❤️' : 'اكتبي إجابتك الأول يا نن عيني ❤️');
          return;
        }

        const response = pickNonRepeatingRomanticResponse();
        state.interactiveProgress[dayObj.day] = {
          type: 'question',
          day: dayObj.day,
          answer,
          response,
          completed: true
        };
        state.coins += 25;
        saveState();
        sfxQuestionSubmitted();
        spawnPixelFirework(window.innerWidth / 2, window.innerHeight * 0.35, 24, false);
        renderView();
      });
    }

    renderView();
  }

  function renderChallengeCard(def, dayObj, onNext) {
    const saved = state.interactiveProgress[dayObj.day];
    if (saved && saved.completed) {
      stageBody.innerHTML = `
        <article class="interactive-card">
          <span class="interactive-type-badge is-challenge" dir="ltr">⚡ CHALLENGE COMPLETED • DAY ${dayObj.day}</span>
          <h3 class="mg-title" dir="ltr">${def.title}</h3>
          <div class="interactive-title-ar" dir="rtl">${def.prompt}</div>
          <div class="interactive-answer-box" dir="rtl">
            <span class="interactive-answer-lbl" dir="ltr">STATUS:</span>
            <div class="interactive-answer-val">${saved.answer || 'تم التنفيذ ❤️'}</div>
          </div>
          <button type="button" id="c-next-btn" class="pixel-btn pixel-btn-red" dir="ltr">
            🥊 PUNCH CHALLENGE ▶
          </button>
        </article>
      `;
      document.getElementById('c-next-btn').addEventListener('click', onNext);
      return;
    }

    stageBody.innerHTML = `
      <article class="interactive-card">
        <span class="interactive-type-badge is-challenge" dir="ltr">⚡ CHALLENGE CARD • DAY ${dayObj.day}</span>
        <h3 class="mg-title" dir="ltr">${def.title}</h3>
        <div class="interactive-title-ar" dir="rtl">${def.prompt}</div>

        ${def.requiresInput
        ? `<textarea id="c-text-input" class="interactive-input" dir="rtl" placeholder="${def.placeholder || 'اكتبي هنا...'}"></textarea>`
        : ''
      }

        <div id="challenge-action-zone" class="challenge-action-zone">
          <button type="button" id="c-did-it-btn" class="pixel-btn pixel-btn-green challenge-confirm-btn" dir="ltr">
            I DID IT ❤️
          </button>

          <div id="skip-playground" class="skip-playground" dir="ltr">
            <button type="button" id="impossible-skip-btn" class="impossible-skip-btn" tabindex="-1">
              SKIP ▶
            </button>
          </div>
        </div>
      </article>
    `;

    const playground = document.getElementById('skip-playground');
    const skipBtn = document.getElementById('impossible-skip-btn');
    const didItBtn = document.getElementById('c-did-it-btn');
    const actionZone = document.getElementById('challenge-action-zone');

    // Place SKIP centered inside its safe playground initially
    function centerSkip() {
      const pw = playground.clientWidth;
      const ph = playground.clientHeight;
      const bw = skipBtn.offsetWidth || 88;
      const bh = skipBtn.offsetHeight || 40;
      skipBtn.style.left = Math.max(8, Math.round((pw - bw) / 2)) + 'px';
      skipBtn.style.top = Math.max(8, Math.round((ph - bh) / 2)) + 'px';
    }
    requestAnimationFrame(centerSkip);

    // Move SKIP to a random safe position inside .skip-playground, far from pointer
    function dodgeSkip(pointerX, pointerY) {
      const rect = playground.getBoundingClientRect();
      const bw = skipBtn.offsetWidth || 88;
      const bh = skipBtn.offsetHeight || 40;
      const pad = 8;
      const maxX = Math.max(pad, rect.width - bw - pad);
      const maxY = Math.max(pad, rect.height - bh - pad);

      let bestX = pad;
      let bestY = pad;
      let bestDist = -1;

      for (let attempt = 0; attempt < 8; attempt++) {
        const candX = pad + Math.random() * (maxX - pad);
        const candY = pad + Math.random() * (maxY - pad);
        if (typeof pointerX === 'number' && typeof pointerY === 'number') {
          const cx = rect.left + candX + bw / 2;
          const cy = rect.top + candY + bh / 2;
          const d = Math.hypot(cx - pointerX, cy - pointerY);
          if (d > bestDist) {
            bestDist = d;
            bestX = candX;
            bestY = candY;
          }
        } else {
          bestX = candX;
          bestY = candY;
          break;
        }
      }

      skipBtn.style.left = Math.round(bestX) + 'px';
      skipBtn.style.top = Math.round(bestY) + 'px';
    }

    // Desktop proximity + hover evasion
    skipBtn.addEventListener('pointerenter', (e) => {
      dodgeSkip(e.clientX, e.clientY);
    });
    skipBtn.addEventListener('mouseenter', (e) => {
      dodgeSkip(e.clientX, e.clientY);
    });
    playground.addEventListener('mousemove', (e) => {
      const bRect = skipBtn.getBoundingClientRect();
      const cx = bRect.left + bRect.width / 2;
      const cy = bRect.top + bRect.height / 2;
      if (Math.hypot(e.clientX - cx, e.clientY - cy) < 58) {
        dodgeSkip(e.clientX, e.clientY);
      }
    });

    // Mobile & click evasion — zero fallback to ever trigger skip
    skipBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const t = e.touches && e.touches[0];
      dodgeSkip(t ? t.clientX : undefined, t ? t.clientY : undefined);
    }, { passive: false });
    skipBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dodgeSkip(e.clientX, e.clientY);
    });
    skipBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dodgeSkip(e.clientX, e.clientY);
    });
    skipBtn.addEventListener('focus', () => {
      skipBtn.blur();
      dodgeSkip();
    });

    let completed = false;
    didItBtn.addEventListener('click', () => {
      if (completed) return;
      let written = '';
      if (def.requiresInput) {
        const inp = document.getElementById('c-text-input');
        written = inp ? inp.value.trim() : '';
        if (!written) {
          sfxPunch();
          showToast('اكتبي إجابتك الأول قبل ما تضغطي I DID IT ❤️');
          return;
        }
      }

      completed = true;
      state.interactiveProgress[dayObj.day] = {
        type: 'challenge',
        day: dayObj.day,
        answer: written || 'تم التنفيذ ❤️',
        completed: true
      };
      state.coins += 25;
      saveState();

      sfxChallengeComplete();
      spawnPixelFirework(window.innerWidth / 2, window.innerHeight * 0.35, 30, false);

      actionZone.innerHTML = `
        <div class="challenge-success-flash" dir="ltr">
          ★ CHALLENGE COMPLETED! ★<br />
          GREAT JOB, YMYM ❤️
        </div>
        <button type="button" id="c-go-punch-btn" class="pixel-btn pixel-btn-red" dir="ltr">
          🥊 CONTINUE TO PUNCH CHALLENGE ▶
        </button>
      `;
      document.getElementById('c-go-punch-btn').addEventListener('click', onNext);
    });
  }

  // Dedicated Daily Completion Screen (Requirement 5)
  function renderDayCompleteCard(dayObj) {
    runCleanups();
    stageStepLabel.textContent = `DAY ${dayObj.day} COMPLETE!`;

    const remainingCards = Math.max(0, TOTAL_CARDS - state.unlockedCards.length);
    const nextDayObj = DAYS_DATA.find((d) => d.day === dayObj.day + 1);
    let nextDayMessageEn = 'All regular days complete — get ready for the Jan 1 Grand Finale! ❤️';
    if (nextDayObj) {
      if (isDayUnlocked(nextDayObj)) {
        nextDayMessageEn = `Next challenge (DAY ${nextDayObj.day} • ${nextDayObj.label}) is UNLOCKED and ready now! ❤️`;
      } else {
        nextDayMessageEn = `Next challenge (DAY ${nextDayObj.day}) unlocks on ${nextDayObj.label} at 12:00 AM ❤️`;
      }
    }

    const c1 = dayObj.cards[0];
    const c2 = dayObj.cards[1];
    const interDef = INTERACTIVE_CARDS_BY_DAY[dayObj.day];
    const interSaved = state.interactiveProgress[dayObj.day];

    stageBody.innerHTML = `
      <article class="completion-card">
        <h2 class="completion-title" dir="ltr">🚩 DAY ${dayObj.day} COMPLETE! 🎄</h2>

        <div class="card-arabic-text" dir="rtl">
          شابوه يا نن عين احمد 😘 خلصتي ليفل يوم ${dayObj.label} وكسبتي العلم الأخضر <svg viewBox="0 0 24 24" width="24" height="24" style="display:inline-block;vertical-align:-4px;" aria-label="علم أخضر"><rect x="4" y="2" width="3" height="20" fill="#141414"/><polygon points="7,3 22,8.5 7,14" fill="#1B7A3D" stroke="#141414" stroke-width="1.8" stroke-linejoin="round"/></svg>🎄❤️
        </div>

        ${interDef && interSaved ? `
          <div class="interactive-answer-box" dir="rtl">
            <span class="interactive-answer-lbl" dir="ltr">
              ${interDef.type === 'question' ? '💌 QUESTION RESULT:' : '⚡ CHALLENGE RESULT:'}
            </span>
            <div class="interactive-answer-val">${interDef.prompt}</div>
            <div style="font-size:0.96rem;font-weight:800;color:#105228;margin-top:4px;">
              ← ${interSaved.answer}
            </div>
          </div>
        ` : ''}

        <div class="completion-summary-box" dir="ltr">
          <p class="completion-en-line">
            ★ YOU UNLOCKED 2 STORY CARDS + 1 SPECIAL CARD TODAY:
          </p>
          <div class="completion-unlocked-chips">
            <button type="button" class="unlocked-card-chip" data-cid="${c1.id}">🃏 CARD #${c1.id}</button>
            <button type="button" class="unlocked-card-chip" data-cid="${c2.id}">🃏 CARD #${c2.id}</button>
          </div>
          <p class="completion-en-line">
            DAYS: ${state.completedDays.length} / ${TOTAL_DAYS} • CARDS: ${state.unlockedCards.length} / ${TOTAL_CARDS} (${remainingCards} REMAINING)
          </p>
          <p class="completion-en-line">
            ${nextDayMessageEn}
          </p>
          <p class="completion-en-line" style="color:#105228;">
            🔄 YOU CAN REPLAY DAY ${dayObj.day} ANYTIME FROM THE WORLD MAP!
          </p>
        </div>

        <div class="completion-actions" dir="ltr">
          <button type="button" id="comp-gallery-btn" class="pixel-btn pixel-btn-red btn-sm">
            🃏 VIEW CARD GALLERY
          </button>
          <button type="button" id="comp-replay-btn" class="pixel-btn pixel-btn-ice btn-sm">
            🔄 REPLAY DAY ${dayObj.day}
          </button>
          <button type="button" id="back-to-map-clear" class="pixel-btn pixel-btn-green btn-sm">
            ◀ BACK TO WORLD MAP
          </button>
        </div>
      </article>
    `;

    stageBody.querySelectorAll('.unlocked-card-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const cid = Number(chip.getAttribute('data-cid'));
        const card = ALL_CARDS.find((x) => x.id === cid);
        if (card) {
          sfxCoinJump();
          openSingleCardViewer(card);
        }
      });
    });

    document.getElementById('comp-gallery-btn').addEventListener('click', () => {
      sfxCoinJump();
      openCardGallery();
    });
    document.getElementById('comp-replay-btn').addEventListener('click', () => {
      sfxCoinJump();
      openDayStage(dayObj.day);
    });
    document.getElementById('back-to-map-clear').addEventListener('click', () => {
      sfxCoinJump();
      showWorldMap();
    });
  }

  // Daily Boss Battle Part A: 10 Punches
  function renderBossPunch(onComplete) {
    runCleanups();
    const TARGET = 10;
    let count = 0;

    stageBody.innerHTML = `
      <div id="boss-punch-box" class="boss-card pixel-box box-red">
        <div class="boss-header" dir="ltr">🥊 BOSS BATTLE • TAP 10 PUNCHES!</div>
        <p class="boss-text" dir="rtl">${PUNCH_TEXT}</p>
        <div class="meter-wrap" dir="ltr">
          <div class="meter-labels">
            <span>BOSS HP</span>
            <span id="punch-hp-txt">10 / 10</span>
          </div>
          <div class="meter-bar">
            <div id="punch-hp-fill" class="meter-fill meter-fill-hp" style="width:100%"></div>
          </div>
        </div>

        <div class="boss-tap-stage">
          <div id="punch-popups" class="boss-popups"></div>
          <button type="button" id="boss-punch-btn" class="boss-action-btn" aria-label="Punch Boss">
            <img src="punch-btn.jpg" alt="Punch" class="boss-action-img" draggable="false" />
          </button>
          <div id="punch-count-display" class="boss-counter-big" dir="ltr">0 / 10</div>
        </div>

        <div class="mg-footer" dir="ltr">
          <button type="button" id="punch-skip-btn" class="skip-cheat-btn" style="color:#FFFDF7;border-color:#FFFDF7;">SKIP ▶</button>
        </div>
      </div>
    `;

    const box = document.getElementById('boss-punch-box');
    const btn = document.getElementById('boss-punch-btn');
    const hpFill = document.getElementById('punch-hp-fill');
    const hpTxt = document.getElementById('punch-hp-txt');
    const countDisp = document.getElementById('punch-count-display');
    const popHost = document.getElementById('punch-popups');

    document.getElementById('punch-skip-btn').addEventListener('click', () => {
      sfxCoinJump();
      onComplete();
    });

    btn.addEventListener('click', () => {
      if (count >= TARGET) return;
      count++;
      sfxPunch();

      const remaining = TARGET - count;
      hpFill.style.width = `${(remaining / TARGET) * 100}%`;
      hpTxt.textContent = `${remaining} / ${TARGET}`;
      countDisp.textContent = `${count} / ${TARGET}`;

      box.classList.remove('is-shaken');
      void box.offsetWidth;
      box.classList.add('is-shaken');

      const pop = document.createElement('span');
      pop.className = 'boss-popup-txt';
      pop.textContent = 'موجعتنيش';
      pop.style.marginLeft = `${(Math.random() - 0.5) * 44}px`;
      popHost.appendChild(pop);
      setTimeout(() => pop.remove(), 560);

      if (count >= TARGET) {
        spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 2, 28, false);
        setTimeout(onComplete, 350);
      }
    });
  }

  // Daily Boss Battle Part B: 10 Kisses Love Meter
  function renderBossKiss(dayNum, onComplete) {
    runCleanups();
    const TARGET = 10;
    let count = 0;
    const textIdx = dayNum % 2;

    stageBody.innerHTML = `
      <div id="boss-kiss-box" class="boss-card pixel-box box-green">
        <div class="boss-header" dir="ltr">💋 BOSS FINALE • FILL LOVE METER (10 KISSES)</div>
        <p id="kiss-prompt-text" class="boss-text" dir="rtl">${KISS_TEXTS[textIdx]}</p>
        <div class="meter-wrap" dir="ltr">
          <div class="meter-labels">
            <span>LOVE METER</span>
            <span id="kiss-pct-txt">0%</span>
          </div>
          <div class="meter-bar">
            <div id="kiss-meter-fill" class="meter-fill meter-fill-love" style="width:0%"></div>
          </div>
        </div>

        <div class="boss-tap-stage">
          <div id="kiss-popups" class="boss-popups"></div>
          <button type="button" id="boss-kiss-btn" class="boss-action-btn" aria-label="Send Kiss">
            <img src="kiss-btn.jpg" alt="Kiss" class="boss-action-img" draggable="false" />
          </button>
          <div id="kiss-count-display" class="boss-counter-big" dir="ltr">0 / 10</div>
        </div>

        <div class="mg-footer" dir="ltr">
          <button type="button" id="kiss-skip-btn" class="skip-cheat-btn" style="color:#FFFDF7;border-color:#FFFDF7;">SKIP ▶</button>
        </div>
      </div>
    `;

    const box = document.getElementById('boss-kiss-box');
    const btn = document.getElementById('boss-kiss-btn');
    const fill = document.getElementById('kiss-meter-fill');
    const pctTxt = document.getElementById('kiss-pct-txt');
    const countDisp = document.getElementById('kiss-count-display');
    const popHost = document.getElementById('kiss-popups');

    document.getElementById('kiss-skip-btn').addEventListener('click', () => {
      sfxCoinJump();
      onComplete();
    });

    btn.addEventListener('click', () => {
      if (count >= TARGET) return;
      count++;
      sfxKissTap(count % 4 === 1 || count === TARGET);

      const pct = Math.round((count / TARGET) * 100);
      fill.style.width = `${pct}%`;
      pctTxt.textContent = `${pct}%`;
      countDisp.textContent = `${count} / ${TARGET}`;

      box.classList.remove('is-flutter');
      void box.offsetWidth;
      box.classList.add('is-flutter');

      const pop = document.createElement('span');
      pop.className = 'boss-popup-txt';
      pop.textContent = 'امواه';
      pop.style.marginLeft = `${(Math.random() - 0.5) * 44}px`;
      popHost.appendChild(pop);
      setTimeout(() => pop.remove(), 560);

      if (count >= TARGET) {
        spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 2, 32, false);
        setTimeout(onComplete, 350);
      }
    });
  }

  /* ========================================================================
     10. DAY 17 GRAND FINALE: FINAL PUZZLE → GOLDEN GIFT BOX → 2027 GRAND PRIZE
     ======================================================================== */
  function buildFinaleLightsHtml() {
    return `
      <div class="finale-lights-strip" aria-hidden="true">
        <span class="bulb bulb-red"></span>
        <span class="bulb bulb-green"></span>
        <span class="bulb bulb-ice"></span>
        <span class="bulb bulb-cream"></span>
        <span class="bulb bulb-red"></span>
        <span class="bulb bulb-green"></span>
        <span class="bulb bulb-ice"></span>
        <span class="bulb bulb-cream"></span>
      </div>
    `;
  }

  // Step A: The Final Secret Puzzle (Unlocks the Locked Golden Gift Box)
  function renderFinalPuzzle() {
    runCleanups();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const SECRET_WORD = ['L', 'O', 'V', 'E'];
    const BANK_LETTERS = ['E', 'M', 'L', 'V', 'X', 'O'];
    let pickedIndices = [];
    let solved = false;

    stageBody.innerHTML = `
      <article class="finale-night-card">
        ${buildFinaleLightsHtml()}
        <div class="finale-gold-badge" dir="ltr">🔐 THE FINAL CHRISTMAS PUZZLE 🔐</div>
        <h2 class="grand-prize-headline" dir="ltr">UNLOCK THE SECRET REWARD</h2>

        <p style="font-size:1rem;font-weight:700;line-height:1.65;max-width:480px;" dir="rtl">
          جمعتي الـ 34 كارت! فاضل خطوة واحدة بس.. رتّبي الـ 4 حروف الذهبية من التلميحات دي عشان تفتحي قفل صندوق الهدية الحقيقية:
        </p>

        <div class="final-puzzle-clues" dir="rtl">
          <div>1️⃣ الحرف الأول: بداية كلمة <strong>L</strong>ove وحبنا لبعض ❤️</div>
          <div>2️⃣ الحرف التاني: <strong>O</strong>ne &amp; Only — الوحيدة اللي في قلبي ✨</div>
          <div>3️⃣ الحرف التالت: <strong>V</strong>IP — صاحبة قلبي في 2027 وكل سنة 🎄</div>
          <div>4️⃣ الحرف الرابع: <strong>E</strong>ternal — مع بعض العمر كله ♾️</div>
        </div>

        <div id="fp-slots" class="word-slots-row" dir="ltr"></div>
        <div id="fp-status" class="mg-status" dir="ltr">TAP 4 LETTERS TO UNLOCK THE GOLDEN BOX</div>
        <div id="fp-bank" class="letter-bank-row" dir="ltr"></div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;" dir="ltr">
          <button type="button" id="fp-clear-btn" class="pixel-btn pixel-btn-ice btn-sm">⌫ CLEAR LETTERS</button>
        </div>
      </article>
    `;

    const slotsEl = document.getElementById('fp-slots');
    const bankEl = document.getElementById('fp-bank');
    const statusEl = document.getElementById('fp-status');

    function renderPuzzleState() {
      slotsEl.innerHTML = '';
      for (let i = 0; i < SECRET_WORD.length; i++) {
        const s = document.createElement('div');
        const hasLetter = i < pickedIndices.length;
        s.className = 'word-slot is-gold-slot ' + (hasLetter ? 'is-filled' : '');
        s.textContent = hasLetter ? BANK_LETTERS[pickedIndices[i]] : '✨';
        slotsEl.appendChild(s);
      }

      bankEl.innerHTML = '';
      BANK_LETTERS.forEach((ch, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'letter-tile-btn';
        b.textContent = ch;
        b.disabled = solved || pickedIndices.includes(idx);
        b.addEventListener('click', () => {
          if (solved || pickedIndices.includes(idx) || pickedIndices.length >= SECRET_WORD.length) return;
          sfxCoinJump();
          pickedIndices.push(idx);
          renderPuzzleState();

          if (pickedIndices.length === SECRET_WORD.length) {
            const attempt = pickedIndices.map((k) => BANK_LETTERS[k]).join('');
            if (attempt === SECRET_WORD.join('')) {
              solved = true;
              state.finalPuzzleSolved = true;
              saveState();
              statusEl.textContent = '★ LOCK OPENED: LOVE-2027! ★';
              statusEl.classList.add('is-success');
              sfxFinaleComplete();
              spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 3, 38, true);
              setTimeout(() => {
                stageStepLabel.textContent = 'FINALE 7/7 • GRAND PRIZE';
                renderStepProgress(7, 7);
                renderLockedGiftBox();
              }, 850);
            } else {
              sfxPunch();
              statusEl.textContent = 'NOT QUITE! CHECK THE 4 CLUES ❤️';
              setTimeout(() => {
                pickedIndices = [];
                statusEl.textContent = 'TRY AGAIN: SPELL THE 4-LETTER CODE';
                renderPuzzleState();
              }, 700);
            }
          }
        });
        bankEl.appendChild(b);
      });
    }

    document.getElementById('fp-clear-btn').addEventListener('click', () => {
      if (solved) return;
      sfxCoinJump();
      pickedIndices = [];
      statusEl.textContent = 'TAP 4 LETTERS TO UNLOCK THE GOLDEN BOX';
      renderPuzzleState();
    });

    renderPuzzleState();
  }

  // Step B: Locked Golden Gift Box → Opening Animation → Confetti + Santa Laugh → Grand Prize Ticket
  function renderLockedGiftBox() {
    runCleanups();
    setPrevStepHandler(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    stageBody.innerHTML = `
      <article class="finale-night-card">
        ${buildFinaleLightsHtml()}
        <div class="finale-gold-badge" dir="ltr">✨ SECRET CODE ACCEPTED: LOVE-2027 ✨</div>
        <h2 id="gift-headline" class="grand-prize-headline" dir="ltr">A GOLDEN GIFT BOX APPEARED!</h2>
        <p id="gift-sub-ar" style="font-size:1.05rem;font-weight:700;" dir="rtl">
          اضغطي على صندوق الهدية الذهبي عشان تفتحيه وتكشفي جائزتك الحقيقية! 🎁✨
        </p>

        <div class="golden-gift-stage">
          <button type="button" id="open-golden-gift-btn" class="golden-gift-btn" aria-label="Open Golden Gift Box">
            🎁
          </button>
          <span id="gift-tap-hint" class="finale-gold-badge" dir="ltr">👆 TAP TO UNLOCK GIFT BOX</span>
        </div>
      </article>
    `;

    let opened = false;
    const giftBtn = document.getElementById('open-golden-gift-btn');
    const headline = document.getElementById('gift-headline');
    const subAr = document.getElementById('gift-sub-ar');
    const hint = document.getElementById('gift-tap-hint');

    giftBtn.addEventListener('click', () => {
      if (opened) return;
      opened = true;

      // 1. Reveal "YOU FOUND THE GRAND PRIZE" + start box opening scale/glow animation
      headline.textContent = 'YOU FOUND THE GRAND PRIZE';
      subAr.textContent = 'مفاجأة الكريسماس بتتفتح دلوقتي... ✨🎅';
      hint.textContent = '★ OPENING... ★';
      giftBtn.classList.add('is-opening');
      sfxGiftOpen();

      const rect = giftBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      spawnPixelFirework(cx, cy, 44, true);

      // 2. Burst open with Santa laughter + celebration chord + confetti
      setTimeout(() => {
        giftBtn.textContent = '🌟';
        state.grandPrizeUnlocked = true;
        saveState();
        sfxSantaLaugh();
        setTimeout(() => sfxPrizeReveal(), 320);
        spawnConfettiShower(70);
        spawnPixelFirework(window.innerWidth * 0.25, window.innerHeight * 0.3, 30, true);
        spawnPixelFirework(window.innerWidth * 0.75, window.innerHeight * 0.3, 30, true);
      }, 650);

      // 3. Transition smoothly to the Golden 2027 GRAND PRIZE Ticket Screen
      setTimeout(() => {
        renderGrandPrizeScreen();
      }, 1750);
    });
  }

  // Step C: 2027 GRAND PRIZE Golden Ticket Screen (Replaces old VIP Christmas Pass completely)
  function renderGrandPrizeScreen() {
    runCleanups();
    setPrevStepHandler(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    state.grandPrizeUnlocked = true;
    saveState();

    // Gentle celebratory Christmas sparkles & confetti bursts
    spawnConfettiShower(50);
    const sparkleTimer = setInterval(() => {
      spawnPixelFirework(
        60 + Math.random() * (window.innerWidth - 120),
        70 + Math.random() * (window.innerHeight * 0.45),
        22,
        true
      );
    }, 1400);
    registerCleanup(() => clearInterval(sparkleTimer));
    setTimeout(() => clearInterval(sparkleTimer), 8500);

    stageBody.innerHTML = `
      <article class="finale-night-card">
        ${buildFinaleLightsHtml()}

        <div class="finale-gold-badge" dir="ltr">🎄✨ GRAND FINALE COMPLETE • 34/34 CARDS ✨🎄</div>
        <h2 class="grand-prize-headline" dir="ltr">YOU FOUND THE GRAND PRIZE</h2>

        <!-- Requested Arabic Final Screen Message (RTL) -->
        <div class="grand-prize-arabic-msg" dir="rtl">
          <div style="font-size:1.35rem;color:#B51814;margin-bottom:6px;">شابوه يا نن عين أحمد 😘</div>
          خلصتي كل الألعاب وفتحتي كل الكروت.<br />
          دلوقتي بقى وقت الجائزة الحقيقية…<br />
          التذكرة دي تقدري تستخدميها وقت ما تحبي ❤️
        </div>

        <!-- Golden 2027 GRAND PRIZE Ticket -->
        <div class="grand-prize-ticket" dir="ltr">
          <div class="gp-ticket-header">★ 2027 GRAND PRIZE ★</div>

          <div class="gp-ticket-fields">
            <div class="gp-field">
              <span class="gp-field-label">Presented to:</span>
              <span class="gp-field-val gp-field-val-ar" dir="rtl" style="text-align:right;">نن عين أحمد</span>
            </div>

            <div class="gp-field">
              <span class="gp-field-label">You won:</span>
              <span class="gp-field-val">A full day planned completely for you ❤️</span>
            </div>

            <div class="gp-field">
              <span class="gp-field-label">Includes:</span>
              <span class="gp-field-val">Dinner • Movie • Surprise Gift</span>
            </div>

            <div class="gp-field">
              <span class="gp-field-label">Valid:</span>
              <span class="gp-field-val">Forever</span>
            </div>

            <div class="gp-field">
              <span class="gp-field-label">Reward Code:</span>
              <span class="gp-field-code">LOVE-2027</span>
            </div>
          </div>

          <p class="gp-ticket-note">
            This ticket gives you one surprise date planned by Ahmed.
          </p>

          <button type="button" id="claim-prize-btn" class="pixel-btn pixel-btn-red" style="width:100%;font-size:0.74rem;">
            ${state.grandPrizeClaimed ? '✓ PRIZE CLAIMED ❤️' : '🎁 CLAIM YOUR PRIZE'}
          </button>
        </div>

        <div id="claim-confirmation-box" class="claim-confirm-box ${state.grandPrizeClaimed ? '' : 'is-hidden'}" dir="ltr">
          “Your prize has been claimed ❤️<br />
          Now choose the perfect day for your surprise date.”
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;width:100%;" dir="ltr">
          <button type="button" id="download-grand-prize-btn" class="pixel-btn pixel-btn-gold btn-sm">
            ⬇ SAVE GOLDEN TICKET (PNG)
          </button>
          <button type="button" id="finale-gallery-btn" class="pixel-btn pixel-btn-ice btn-sm">
            🃏 ALL 34 CARDS
          </button>
          <button type="button" id="finale-map-btn" class="pixel-btn pixel-btn-green btn-sm">
            ◀ BACK TO WORLD MAP
          </button>
        </div>
      </article>
    `;

    const claimBtn = document.getElementById('claim-prize-btn');
    const confirmBox = document.getElementById('claim-confirmation-box');

    claimBtn.addEventListener('click', () => {
      state.grandPrizeClaimed = true;
      saveState();
      claimBtn.textContent = '✓ PRIZE CLAIMED ❤️';
      confirmBox.classList.remove('is-hidden');
      sfxPrizeReveal();
      spawnConfettiShower(65);
    });

    document.getElementById('download-grand-prize-btn').addEventListener('click', () => {
      sfxCoinJump();
      downloadGrandPrizeTicketPng();
    });

    document.getElementById('finale-gallery-btn').addEventListener('click', () => {
      sfxCoinJump();
      openCardGallery();
    });

    document.getElementById('finale-map-btn').addEventListener('click', () => {
      sfxCoinJump();
      showWorldMap();
    });
  }

  function downloadGrandPrizeTicketPng() {
    const c = document.createElement('canvas');
    c.width = 820;
    c.height = 500;
    const ctx = c.getContext('2d');

    // Golden ticket background
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, '#FFF3A6');
    grad.addColorStop(0.5, '#FBD000');
    grad.addColorStop(1, '#E0A200');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Outer pixel border
    ctx.strokeStyle = '#141414';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, c.width - 12, c.height - 12);

    // Inner dashed border
    ctx.setLineDash([12, 8]);
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, c.width - 44, c.height - 44);
    ctx.setLineDash([]);

    // Red Header Banner
    ctx.fillStyle = '#E52521';
    ctx.fillRect(48, 38, c.width - 96, 68);
    ctx.strokeStyle = '#141414';
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 38, c.width - 96, 68);

    ctx.fillStyle = '#FFFDF7';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('★ 2027 GRAND PRIZE ★', c.width / 2, 82);

    // Cream inner card
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(48, 124, c.width - 96, 286);
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 124, c.width - 96, 286);

    ctx.fillStyle = '#105228';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('PRESENTED TO:', c.width / 2, 160);

    ctx.fillStyle = '#E52521';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText('نن عين أحمد', c.width / 2, 202);

    ctx.fillStyle = '#141414';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('You won: A full day planned completely for you ❤️', c.width / 2, 250);

    ctx.fillStyle = '#1B7A3D';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Includes: Dinner • Movie • Surprise Gift', c.width / 2, 292);

    ctx.fillStyle = '#141414';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('VALID: Forever   |   REWARD CODE: LOVE-2027', c.width / 2, 338);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText('This ticket gives you one surprise date planned by Ahmed.', c.width / 2, 384);

    ctx.fillStyle = '#141414';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('YMYM WINTER WORLD • With love, Ahmed ❤️🎄', c.width / 2, 454);

    const a = document.createElement('a');
    a.download = 'ymym-2027-grand-prize-ticket.png';
    a.href = c.toDataURL('image/png');
    a.click();
  }

  /* ========================================================================
     11. MINI-GAMES ENGINE (19 VARIED CHRISTMAS MINI-GAMES WITH CLEAR UX)
     ======================================================================== */
  function renderMiniGame(gameType, dayNum, unlockLabel, onWin) {
    runCleanups();
    const map = {
      scratch: gameScratchSnow,
      mystery: gameMysteryBlock,
      sliding: gameSlidingPuzzle,
      rotate: gameRotateTiles,
      memory: gameMemoryMatch,
      catchCoins: gameCatchCoins,
      mushroom: gameRunningMushroom,
      treeLights: gameTreeLights,
      balloons: gamePopBalloons,
      pipe: gameConnectPipe,
      unwrap: gameUnwrapGift,
      whack: gameSnowmanWhack,
      shell: gameSantaShell,
      dodge: gameDodgeCollect,
      quiz: (done) => gameRomanticQuiz(dayNum, done),
      hiddenObject: gameFindHiddenObjects,
      wordPuzzle: (done) => gameWordNumberPuzzle(dayNum, done),
      typing: (done) => gameArcadeTyping(dayNum, done),
      flagpole: gameFlagpoleJump
    };
    const runner = map[gameType] || gameMysteryBlock;
    runner(() => completeMiniGameWithBanner(unlockLabel, onWin));
  }

  function completeMiniGameWithBanner(unlockLabel, onWin) {
    sfxGameSuccess();
    spawnPixelFirework(window.innerWidth / 2, window.innerHeight * 0.35, 22, false);

    const statusEl = document.getElementById('mg-status');
    if (statusEl) {
      statusEl.textContent = '★ CHALLENGE COMPLETE! ★';
      statusEl.classList.add('is-success');
    }

    const cardEl = stageBody.querySelector('.minigame-card');
    if (cardEl && !cardEl.querySelector('.mg-unlock-banner')) {
      const banner = document.createElement('div');
      banner.className = 'mg-unlock-banner';
      banner.dir = 'ltr';
      banner.textContent = `🎉 GREAT JOB! ${unlockLabel}...`;
      cardEl.insertBefore(banner, cardEl.querySelector('.mg-footer'));
    }

    setTimeout(onWin, 620);
  }

  function createGameShell(title, instructionAr, initialStatus, onWin) {
    stageBody.innerHTML = `
      <div class="minigame-card">
        <h3 class="mg-title" dir="ltr">${title}</h3>
        <p class="mg-instruction" dir="rtl">${instructionAr}</p>
        <div id="mg-status" class="mg-status" dir="ltr">${initialStatus}</div>
        <div id="mg-content" style="width:100%;display:flex;justify-content:center;align-items:center;flex-direction:column;"></div>
        <div class="mg-footer" dir="ltr">
          <button type="button" id="mg-skip-btn" class="skip-cheat-btn">SKIP ▶</button>
        </div>
      </div>
    `;
    document.getElementById('mg-skip-btn').addEventListener('click', () => {
      sfxCoinJump();
      onWin();
    });
    return {
      content: document.getElementById('mg-content'),
      status: document.getElementById('mg-status')
    };
  }

  /* 1. Scratch the Snow (Full Touch & Mouse Gesture Support) */
  function gameScratchSnow(onWin) {
    const { content, status } = createGameShell(
      '❄ SCRATCH THE FROST ❄',
      'امسحي طبقة التلج بصباعك (أو بالماوس) لحد ما توصلي لـ 40% وتكشفي الكارت المستخبي!',
      'SCRATCHED: 0% / 40%',
      onWin
    );

    content.innerHTML = `
      <div class="scratch-wrap">
        <div class="scratch-under" dir="ltr">
          <span style="font-size:2.4rem;">🎁</span>
          <span>CARD UNLOCKED!</span>
        </div>
        <canvas id="scratch-c" class="scratch-canvas" width="280" height="180"></canvas>
      </div>
    `;

    const c = document.getElementById('scratch-c');
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#E2EEFF';
    ctx.fillRect(0, 0, 280, 180);
    ctx.fillStyle = '#3A72DB';
    ctx.font = 'bold 13px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('❄ RUB SNOW HERE ❄', 140, 96);

    let drawing = false;
    let won = false;
    let strokes = 0;

    function scratchAt(clientX, clientY) {
      if (won) return;
      const rect = c.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * c.width;
      const y = ((clientY - rect.top) / rect.height) * c.height;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fill();

      strokes++;
      if (strokes % 5 === 0) {
        const data = ctx.getImageData(0, 0, 280, 180).data;
        let cleared = 0;
        for (let i = 3; i < data.length; i += 16) {
          if (data[i] === 0) cleared++;
        }
        const pct = Math.min(100, Math.round((cleared / (data.length / 16)) * 100));
        status.textContent = `SCRATCHED: ${pct}% / 40%`;
        if (pct >= 40) {
          won = true;
          onWin();
        }
      }
    }

    const onUp = () => { drawing = false; };
    c.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      drawing = true;
      scratchAt(e.clientX, e.clientY);
    });
    c.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      e.preventDefault();
      scratchAt(e.clientX, e.clientY);
    });
    c.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches[0]) return;
      e.preventDefault();
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    window.addEventListener('pointerup', onUp);
    registerCleanup(() => window.removeEventListener('pointerup', onUp));
  }

  /* 2. Christmas Mystery Block [ 🎁 ] */
  function gameMysteryBlock(onWin) {
    const { content, status } = createGameShell(
      '[ 🎁 ] CHRISTMAS MYSTERY BOX',
      'اضربي صندوق المفاجآت الأحمر 3 مرات عشان تطلعي النجوم وتفتحي الكارت!',
      'HITS: 0 / 3',
      onWin
    );

    content.innerHTML = `
      <div class="mystery-stage">
        <div id="m-coin" class="mystery-coin-pop">⭐</div>
        <button type="button" id="m-block" class="mystery-block-btn">🎁</button>
      </div>
    `;

    let hits = 0;
    const block = document.getElementById('m-block');
    const coin = document.getElementById('m-coin');

    block.addEventListener('click', () => {
      if (hits >= 3) return;
      hits++;
      sfxCoinJump();
      status.textContent = `HITS: ${hits} / 3`;

      block.classList.add('hit');
      setTimeout(() => block.classList.remove('hit'), 120);

      coin.textContent = hits === 3 ? '🎁' : '⭐';
      coin.classList.remove('bounce');
      void coin.offsetWidth;
      coin.classList.add('bounce');

      if (hits >= 3) {
        block.textContent = '★';
        onWin();
      }
    });
  }

  /* 3. 3x3 Sliding Tile Puzzle */
  function gameSlidingPuzzle(onWin) {
    const { content, status } = createGameShell(
      '🧩 3x3 SLIDING PUZZLE',
      'اضغطي على الرقم اللي جنب المربع الفاضي عشان ترتبي الأرقام من 1 لـ 8!',
      'MOVES: 0',
      onWin
    );

    let board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let lastEmpty = -1;
    for (let s = 0; s < 4; s++) {
      const empty = board.indexOf(0);
      const r = Math.floor(empty / 3), col = empty % 3;
      const neighbors = [];
      if (r > 0) neighbors.push(empty - 3);
      if (r < 2) neighbors.push(empty + 3);
      if (col > 0) neighbors.push(empty - 1);
      if (col < 2) neighbors.push(empty + 1);
      const choices = neighbors.filter((n) => n !== lastEmpty);
      const pick = choices[Math.floor(Math.random() * choices.length)];
      lastEmpty = empty;
      [board[empty], board[pick]] = [board[pick], board[empty]];
    }

    let moves = 0;
    let won = false;
    const grid = document.createElement('div');
    grid.className = 'puzzle-3x3';
    grid.dir = 'ltr';
    content.appendChild(grid);

    function draw() {
      grid.innerHTML = '';
      board.forEach((val, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'puzzle-tile ' + (val === 0 ? 'tile-empty' : (val === idx + 1 ? 'tile-ok' : ''));
        b.textContent = val === 0 ? '' : String(val);
        b.addEventListener('click', () => {
          if (won) return;
          const empty = board.indexOf(0);
          const dist = Math.abs(Math.floor(idx / 3) - Math.floor(empty / 3)) + Math.abs((idx % 3) - (empty % 3));
          if (dist !== 1) return;
          sfxCoinJump();
          [board[idx], board[empty]] = [board[empty], board[idx]];
          moves++;
          status.textContent = `MOVES: ${moves}`;
          draw();
          if (board.every((v, i) => (i === 8 ? v === 0 : v === i + 1))) {
            won = true;
            onWin();
          }
        });
        grid.appendChild(b);
      });
    }
    draw();
  }

  /* 4. 3x3 Rotate-the-Tiles Puzzle */
  function gameRotateTiles(onWin) {
    const { content, status } = createGameShell(
      '🔄 ROTATE CHRISTMAS TILES',
      'اضغطي على كل رمز مقلوب عشان تلفيه ويقف معدول لفوق (يتحول للأخضر) 🎄',
      'ALIGNED: 0 / 9',
      onWin
    );

    const icons = ['🎄', '⭐', '🎅', '🎁', '❤️', '⛄', '🔔', '🦌', '🎄'];
    const angles = icons.map((_, i) => (i % 2 === 0 ? 90 : 180));
    let won = false;
    const grid = document.createElement('div');
    grid.className = 'puzzle-3x3';
    grid.dir = 'ltr';
    content.appendChild(grid);

    function draw() {
      grid.innerHTML = '';
      const aligned = angles.filter((a) => a % 360 === 0).length;
      status.textContent = `ALIGNED: ${aligned} / 9`;

      icons.forEach((ic, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        const isOk = angles[idx] % 360 === 0;
        b.className = 'puzzle-tile ' + (isOk ? 'tile-ok' : '');
        b.innerHTML = `<span style="display:inline-block;transform:rotate(${angles[idx]}deg);transition:transform 0.15s;">${ic}</span>`;
        b.addEventListener('click', () => {
          if (won) return;
          sfxCoinJump();
          angles[idx] = (angles[idx] + 90) % 360;
          draw();
          if (angles.every((a) => a % 360 === 0)) {
            won = true;
            onWin();
          }
        });
        grid.appendChild(b);
      });
    }
    draw();
  }

  /* 5. Christmas Memory Match */
  function gameMemoryMatch(onWin) {
    const { content, status } = createGameShell(
      '🃏 CHRISTMAS MEMORY MATCH',
      'اقلبي الكروت وطابقي كل زوجين متشابهين من رموز الكريسماس!',
      'PAIRS: 0 / 4',
      onWin
    );

    const deck = ['🎄', '🎄', '⭐', '⭐', '🎁', '🎁', '❤️', '❤️'].sort(() => Math.random() - 0.5);
    let flipped = [];
    let matchedCount = 0;
    let lock = false;

    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    grid.dir = 'ltr';
    content.appendChild(grid);

    deck.forEach((sym, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card';
      btn.textContent = '❄️';
      btn.addEventListener('click', () => {
        if (lock || btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
        sfxCoinJump();
        btn.classList.add('flipped');
        btn.textContent = sym;
        flipped.push({ btn, sym, idx });

        if (flipped.length === 2) {
          lock = true;
          const [a, b] = flipped;
          if (a.sym === b.sym) {
            a.btn.classList.add('matched');
            b.btn.classList.add('matched');
            matchedCount++;
            status.textContent = `PAIRS: ${matchedCount} / 4`;
            flipped = [];
            lock = false;
            if (matchedCount === 4) onWin();
          } else {
            setTimeout(() => {
              a.btn.classList.remove('flipped');
              b.btn.classList.remove('flipped');
              a.btn.textContent = '❄️';
              b.btn.textContent = '❄️';
              flipped = [];
              lock = false;
            }, 520);
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  /* 6. Catch 8 Falling Christmas Stars & Gifts */
  function gameCatchCoins(onWin) {
    const TARGET = 8;
    const { content, status } = createGameShell(
      '⭐ CATCH FALLING GIFTS',
      'اضغطي بسرعة على 8 هدايا ونجوم كريسماس وهي نازلة قبل ما تقع!',
      `CAUGHT: 0 / ${TARGET}`,
      onWin
    );

    const arena = document.createElement('div');
    arena.className = 'arcade-arena';
    content.appendChild(arena);

    let caught = 0;
    let won = false;
    const spawner = setInterval(() => {
      if (won) return;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'arena-sprite';
      item.textContent = Math.random() < 0.5 ? '🎁' : '⭐';
      item.style.left = `${10 + Math.random() * 76}%`;
      item.style.top = '-32px';
      arena.appendChild(item);

      let y = -32;
      const speed = 2.2 + Math.random() * 1.5;
      const fall = setInterval(() => {
        y += speed;
        item.style.top = `${y}px`;
        if (y > 255) {
          clearInterval(fall);
          item.remove();
        }
      }, 24);
      registerCleanup(() => clearInterval(fall));

      item.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (won) return;
        clearInterval(fall);
        item.remove();
        caught++;
        sfxCoinJump();
        status.textContent = `CAUGHT: ${caught} / ${TARGET}`;
        if (caught >= TARGET) {
          won = true;
          clearInterval(spawner);
          onWin();
        }
      });
    }, 520);

    registerCleanup(() => clearInterval(spawner));
  }

  /* 7. Reaction Challenge: Catch the Running Mushroom (3 Taps) */
  function gameRunningMushroom(onWin) {
    const { content, status } = createGameShell(
      '🍄 REACTION: CATCH MUSHROOM',
      'اختبار سرعة! اضغطي على فطر ماريو الشقي 3 مرات قبل ما يهرب لمكان تاني!',
      'CAUGHT: 0 / 3',
      onWin
    );

    const arena = document.createElement('div');
    arena.className = 'arcade-arena';
    content.appendChild(arena);

    const mush = document.createElement('button');
    mush.type = 'button';
    mush.className = 'arena-sprite';
    mush.textContent = '🍄';
    mush.style.fontSize = '2.6rem';
    mush.style.transition = 'left 0.32s ease, top 0.32s ease';
    arena.appendChild(mush);

    function moveMush() {
      mush.style.left = `${10 + Math.random() * 70}%`;
      mush.style.top = `${12 + Math.random() * 64}%`;
    }
    moveMush();
    const mover = setInterval(moveMush, 860);
    registerCleanup(() => clearInterval(mover));

    let hits = 0;
    mush.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (hits >= 3) return;
      hits++;
      sfxCoinJump();
      status.textContent = `CAUGHT: ${hits} / 3`;
      moveMush();
      if (hits >= 3) {
        clearInterval(mover);
        onWin();
      }
    });
  }

  /* 8. Light Up the Christmas Tree */
  function gameTreeLights(onWin) {
    const { content, status } = createGameShell(
      '🎄 LIGHT UP THE TREE',
      'اضغطي على الـ 7 لمبات المطفية على شجرة الكريسماس عشان تنوريها كلها!',
      'LIT: 0 / 7',
      onWin
    );

    const wrap = document.createElement('div');
    wrap.className = 'tree-game-wrap';
    wrap.innerHTML = '<div class="tree-triangle"></div>';
    content.appendChild(wrap);

    const coords = [
      [101, 52], [78, 98], [124, 100],
      [60, 144], [103, 140], [144, 146],
      [102, 182]
    ];

    let lit = 0;
    coords.forEach(([x, y]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ornament-btn';
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      b.textContent = '●';
      b.addEventListener('click', () => {
        if (b.classList.contains('lit')) return;
        b.classList.add('lit');
        b.textContent = '✨';
        lit++;
        sfxCoinJump();
        status.textContent = `LIT: ${lit} / 7`;
        if (lit >= 7) onWin();
      });
      wrap.appendChild(b);
    });
  }

  /* 9. Pop 6 Floating Balloons */
  function gamePopBalloons(onWin) {
    const { content, status } = createGameShell(
      '🎈 POP 6 BALLOONS',
      'فرقعي 6 بالونات كريسماس طايرة بصباعك قبل ما تطير لفوق!',
      'POPPED: 0 / 6',
      onWin
    );

    const arena = document.createElement('div');
    arena.className = 'arcade-arena';
    content.appendChild(arena);

    let popped = 0;
    let won = false;
    const spawner = setInterval(() => {
      if (won) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'arena-sprite';
      b.textContent = '🎈';
      b.style.fontSize = '2.4rem';
      b.style.left = `${10 + Math.random() * 74}%`;
      b.style.top = '245px';
      arena.appendChild(b);

      let y = 245;
      const rise = setInterval(() => {
        y -= 2.3;
        b.style.top = `${y}px`;
        if (y < -48) {
          clearInterval(rise);
          b.remove();
        }
      }, 24);
      registerCleanup(() => clearInterval(rise));

      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (won) return;
        clearInterval(rise);
        b.remove();
        popped++;
        sfxCoinJump();
        status.textContent = `POPPED: ${popped} / 6`;
        if (popped >= 6) {
          won = true;
          clearInterval(spawner);
          onWin();
        }
      });
    }, 580);
    registerCleanup(() => clearInterval(spawner));
  }

  /* 10. Connect the Mario Pipe */
  function gameConnectPipe(onWin) {
    const { content, status } = createGameShell(
      '🔧 CONNECT THE WINTER PIPE',
      'اضغطي على الـ 4 مواسير عشان تلفيهم في خط أفقي واحد متوصل للنجمة!',
      'ALIGNED: 0 / 4',
      onWin
    );

    const angles = [90, 90, 90, 90];
    let won = false;
    const row = document.createElement('div');
    row.className = 'pipe-row';
    row.dir = 'ltr';
    content.appendChild(row);

    function draw() {
      row.innerHTML = '<span style="font-size:1.4rem;">🟢▶</span>';
      const ok = angles.filter((a) => a % 180 === 0).length;
      status.textContent = `ALIGNED: ${ok} / 4`;

      angles.forEach((ang, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pipe-seg ' + (ang % 180 === 0 ? 'aligned' : '');
        b.innerHTML = `<span style="display:inline-block;transform:rotate(${ang}deg);">━</span>`;
        b.addEventListener('click', () => {
          if (won) return;
          sfxCoinJump();
          angles[i] = (angles[i] + 90) % 360;
          draw();
          if (angles.every((a) => a % 180 === 0)) {
            won = true;
            onWin();
          }
        });
        row.appendChild(b);
      });

      const end = document.createElement('span');
      end.style.fontSize = '1.4rem';
      end.textContent = '★';
      row.appendChild(end);
    }
    draw();
  }

  /* 11. Tap Challenge: Unwrap the Gift Box */
  function gameUnwrapGift(onWin) {
    const { content, status } = createGameShell(
      '🎁 TAP CHALLENGE: UNWRAP GIFT',
      'اضغطي بسرعة 10 مرات على صندوق الهدية عشان تفكي الشريط!',
      'TAPS: 0 / 10',
      onWin
    );

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gift-box-btn';
    btn.textContent = '🎁';
    content.appendChild(btn);

    let taps = 0;
    btn.addEventListener('click', () => {
      if (taps >= 10) return;
      taps++;
      sfxCoinJump();
      status.textContent = `TAPS: ${taps} / 10`;
      if (taps >= 10) {
        btn.textContent = '✨';
        onWin();
      }
    });
  }

  /* 12. Snowman Whack-a-Mole Pipes */
  function gameSnowmanWhack(onWin) {
    const { content, status } = createGameShell(
      '⛄ SNOWMAN PIPES',
      'اضغطي على 5 رجال تلج وهما بيطلعوا فجأة من المواسير الخضراء!',
      'HIT: 0 / 5',
      onWin
    );

    const grid = document.createElement('div');
    grid.className = 'whack-grid';
    grid.dir = 'ltr';
    content.appendChild(grid);

    const moles = [];
    let hits = 0;
    let won = false;

    for (let i = 0; i < 6; i++) {
      const hole = document.createElement('div');
      hole.className = 'mario-pipe-hole';
      const mole = document.createElement('button');
      mole.type = 'button';
      mole.className = 'snowman-mole';
      mole.textContent = '⛄';
      const rim = document.createElement('div');
      rim.className = 'pipe-rim';
      hole.appendChild(mole);
      hole.appendChild(rim);
      grid.appendChild(hole);
      moles.push(mole);

      mole.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (won || !mole.classList.contains('up')) return;
        mole.classList.remove('up');
        hits++;
        sfxCoinJump();
        status.textContent = `HIT: ${hits} / 5`;
        if (hits >= 5) {
          won = true;
          clearInterval(loop);
          onWin();
        }
      });
    }

    const loop = setInterval(() => {
      if (won) return;
      moles.forEach((m) => m.classList.remove('up'));
      const pick = moles[Math.floor(Math.random() * moles.length)];
      pick.classList.add('up');
    }, 780);
    registerCleanup(() => clearInterval(loop));
  }

  /* 13. Santa Hat Shell Game */
  function gameSantaShell(onWin) {
    const { content, status } = createGameShell(
      '🎅 SANTA HAT SHELL GAME',
      'ركزي القلب ❤️ تحت أنهي طاقية وبعد التبديل اختاري الطاقية الصح!',
      'WATCH CLOSELY...',
      onWin
    );

    const row = document.createElement('div');
    row.className = 'shell-row';
    row.dir = 'ltr';
    content.appendChild(row);

    let winningIdx = Math.floor(Math.random() * 3);
    let canPick = false;
    const hats = [];

    for (let i = 0; i < 3; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'santa-hat-btn';
      b.textContent = i === winningIdx ? '❤️' : '🎅';
      row.appendChild(b);
      hats.push(b);

      b.addEventListener('click', () => {
        if (!canPick) return;
        if (i === winningIdx) {
          b.textContent = '❤️';
          sfxCoinJump();
          canPick = false;
          onWin();
        } else {
          sfxPunch();
          b.textContent = '❄️';
          status.textContent = 'TRY ANOTHER HAT!';
        }
      });
    }

    const t1 = setTimeout(() => {
      hats.forEach((h) => { h.textContent = '🎅'; h.classList.add('shuffling'); });
      status.textContent = 'SHUFFLING...';
    }, 900);

    const t2 = setTimeout(() => {
      winningIdx = Math.floor(Math.random() * 3);
      hats.forEach((h) => h.classList.remove('shuffling'));
      status.textContent = 'PICK A SANTA HAT!';
      canPick = true;
    }, 1750);

    registerCleanup(() => { clearTimeout(t1); clearTimeout(t2); });
  }

  /* 14. Sleigh Dodge & Collect 5 Hearts (Touch Drag + Mouse) */
  function gameDodgeCollect(onWin) {
    const { content, status } = createGameShell(
      '🛷 SLEIGH HEART CATCHER',
      'اسحبي الزلاجة بصباعك يمين وشمال عشان تجمعي 5 قلوب ❤️ وتفادي التلج!',
      'HEARTS: 0 / 5',
      onWin
    );

    const arena = document.createElement('div');
    arena.className = 'arcade-arena';
    content.appendChild(arena);

    const player = document.createElement('div');
    player.className = 'player-catcher';
    player.textContent = '🛷';
    let px = 50;
    player.style.left = '50%';
    arena.appendChild(player);

    function moveToClientX(clientX) {
      const rect = arena.getBoundingClientRect();
      px = Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100));
      player.style.left = px + '%';
    }
    arena.addEventListener('pointermove', (e) => { e.preventDefault(); moveToClientX(e.clientX); });
    arena.addEventListener('pointerdown', (e) => { e.preventDefault(); moveToClientX(e.clientX); });
    arena.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        moveToClientX(e.touches[0].clientX);
      }
    }, { passive: false });

    let hearts = 0;
    let won = false;
    const spawner = setInterval(() => {
      if (won) return;
      const isHeart = Math.random() < 0.74;
      const el = document.createElement('div');
      el.className = 'arena-sprite';
      el.style.pointerEvents = 'none';
      el.textContent = isHeart ? '❤️' : '❄️';
      const sx = 10 + Math.random() * 80;
      el.style.left = sx + '%';
      el.style.top = '-28px';
      arena.appendChild(el);

      let y = -28;
      const fall = setInterval(() => {
        y += 3.1;
        el.style.top = y + 'px';
        if (!won && y >= 188 && y <= 232 && Math.abs(sx - px) < 17) {
          clearInterval(fall);
          el.remove();
          if (isHeart) {
            hearts++;
            sfxCoinJump();
            status.textContent = `HEARTS: ${hearts} / 5`;
            if (hearts >= 5) {
              won = true;
              clearInterval(spawner);
              onWin();
            }
          } else {
            sfxPunch();
          }
        } else if (y > 255) {
          clearInterval(fall);
          el.remove();
        }
      }, 24);
      registerCleanup(() => clearInterval(fall));
    }, 560);
    registerCleanup(() => clearInterval(spawner));
  }

  /* 15. NEW: Festive & Romantic Multiple-Choice Quiz */
  function gameRomanticQuiz(dayNum, onWin) {
    const questions = [
      {
        q: 'سؤال الكريسماس السريع: مين أكتر حد بيحبك وبيستنى ضحكتك كل يوم ❤️',
        opts: ['أحححمد طبعاً ❤️', 'بابا نويل 🎅', 'توم وجيري 🐱'],
        ans: 0
      },
      {
        q: 'ليلة الكريسماس أحلى حاجة فيها إيه السنة دي 🎄✨',
        opts: ['السقعة والتلج بس ❄️', 'إننا داخلين سنة جديدة سوا ❤️', 'الأكل بس 🍕'],
        ans: 1
      }
    ];
    const item = questions[dayNum % questions.length];

    const { content, status } = createGameShell(
      '🎄 CHRISTMAS TRIVIA QUIZ',
      item.q,
      'CHOOSE THE RIGHT ANSWER',
      onWin
    );

    const list = document.createElement('div');
    list.className = 'quiz-options-list';
    list.dir = 'rtl';
    content.appendChild(list);

    let done = false;
    item.opts.forEach((optText, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt-btn';
      b.textContent = optText;
      b.addEventListener('click', () => {
        if (done) return;
        if (idx === item.ans) {
          done = true;
          b.classList.add('is-correct');
          onWin();
        } else {
          sfxPunch();
          b.classList.add('is-wrong');
          status.textContent = 'HAHA TRY AGAIN ❤️';
        }
      });
      list.appendChild(b);
    });
  }

  /* 16. NEW: Find-the-Hidden-Object Christmas Village */
  function gameFindHiddenObjects(onWin) {
    const { content, status } = createGameShell(
      '🔍 FIND 3 HIDDEN TREASURES',
      'دوري وسط شجر وبيوت الكريسماس واضغطي على الـ 3 كنوز المستخبية: ( 💌 و 💍 و 🔔 )!',
      'FOUND: 0 / 3',
      onWin
    );

    const scene = document.createElement('div');
    scene.className = 'hidden-obj-scene';
    content.appendChild(scene);

    // Decorative winter village props + 3 target hidden objects
    const props = [
      { ic: '🌲', x: 14, y: 38, target: false },
      { ic: '🏠', x: 34, y: 46, target: false },
      { ic: '🎄', x: 56, y: 40, target: false },
      { ic: '🏡', x: 80, y: 48, target: false },
      { ic: '⛄', x: 24, y: 76, target: false },
      { ic: '🌲', x: 68, y: 78, target: false },
      { ic: '🦌', x: 46, y: 82, target: false },
      { ic: '💌', x: 20, y: 55, target: true },
      { ic: '💍', x: 60, y: 60, target: true },
      { ic: '🔔', x: 86, y: 28, target: true }
    ];

    let found = 0;
    props.forEach((p) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'hidden-obj-item';
      el.style.left = p.x + '%';
      el.style.top = p.y + '%';
      el.textContent = p.ic;
      if (!p.target) {
        el.style.fontSize = '2.1rem';
        el.addEventListener('click', () => {
          sfxPunch();
          status.textContent = `LOOK FOR 💌 💍 🔔 (${found}/3)`;
        });
      } else {
        el.style.fontSize = '1.45rem';
        el.addEventListener('click', () => {
          if (el.classList.contains('is-found')) return;
          el.classList.add('is-found');
          found++;
          sfxCoinJump();
          status.textContent = `FOUND: ${found} / 3`;
          if (found >= 3) onWin();
        });
      }
      scene.appendChild(el);
    });
  }

  /* 17. NEW: Word / Number Pixel Tile Unscramble Puzzle */
  function gameWordNumberPuzzle(dayNum, onWin) {
    const puzzles = [
      { target: '2027', hint: 'رتّبي الأرقام عشان تكوّني رقم السنة الجديدة اللي هنبدأها سوا! 🎆', bank: ['7', '2', '0', '2'] },
      { target: 'XMAS', hint: 'رتّبي الحروف الـ 4 عشان تكوّني كلمة الكريسماس المختصرة (X M A S)! 🎄', bank: ['S', 'X', 'A', 'M'] }
    ];
    const p = puzzles[dayNum % puzzles.length];

    const { content, status } = createGameShell(
      '🔤 CHRISTMAS CODE PUZZLE',
      p.hint,
      `BUILD: _ _ _ _`,
      onWin
    );

    let picked = [];
    let won = false;

    const slotsRow = document.createElement('div');
    slotsRow.className = 'word-slots-row';
    slotsRow.dir = 'ltr';
    const bankRow = document.createElement('div');
    bankRow.className = 'letter-bank-row';
    bankRow.dir = 'ltr';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'pixel-btn pixel-btn-ice btn-xs';
    resetBtn.style.marginTop = '10px';
    resetBtn.textContent = '⌫ RESET';

    content.appendChild(slotsRow);
    content.appendChild(bankRow);
    content.appendChild(resetBtn);

    function draw() {
      slotsRow.innerHTML = '';
      for (let i = 0; i < p.target.length; i++) {
        const s = document.createElement('div');
        s.className = 'word-slot ' + (i < picked.length ? 'is-filled' : '');
        s.textContent = i < picked.length ? p.bank[picked[i]] : '';
        slotsRow.appendChild(s);
      }

      bankRow.innerHTML = '';
      p.bank.forEach((ch, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'letter-tile-btn';
        b.textContent = ch;
        b.disabled = won || picked.includes(idx);
        b.addEventListener('click', () => {
          if (won || picked.includes(idx)) return;
          sfxCoinJump();
          picked.push(idx);
          draw();
          if (picked.length === p.target.length) {
            const word = picked.map((k) => p.bank[k]).join('');
            if (word === p.target) {
              won = true;
              onWin();
            } else {
              sfxPunch();
              status.textContent = 'OOPS! TRY AGAIN!';
              setTimeout(() => { picked = []; draw(); }, 480);
            }
          }
        });
        bankRow.appendChild(b);
      });
    }

    resetBtn.addEventListener('click', () => {
      if (won) return;
      sfxCoinJump();
      picked = [];
      draw();
    });

    draw();
  }

  /* 18. NEW: Arcade Typing Challenge (Touch Keys + Keyboard Support) */
  function gameArcadeTyping(dayNum, onWin) {
    const words = ['YMYM', 'SNOW'];
    const target = words[dayNum % words.length];
    const keys = target === 'YMYM' ? ['Y', 'M', 'A', 'S'] : ['S', 'N', 'O', 'W', 'X'];

    const { content, status } = createGameShell(
      '⌨️ ARCADE TYPING CHALLENGE',
      `اكتبي كلمة السر "${target}" بالضغط على الأزرار تحت (أو من الكيبورد)!`,
      `TYPE: ${target}`,
      onWin
    );

    let typed = '';
    let won = false;

    const slotsRow = document.createElement('div');
    slotsRow.className = 'word-slots-row';
    slotsRow.dir = 'ltr';
    const bankRow = document.createElement('div');
    bankRow.className = 'letter-bank-row';
    bankRow.dir = 'ltr';

    content.appendChild(slotsRow);
    content.appendChild(bankRow);

    function pressChar(ch) {
      if (won) return;
      const expected = target[typed.length];
      if (ch === expected) {
        typed += ch;
        sfxCoinJump();
        drawSlots();
        if (typed === target) {
          won = true;
          onWin();
        }
      } else {
        sfxPunch();
        status.textContent = `PRESS "${expected}" NEXT!`;
      }
    }

    function drawSlots() {
      slotsRow.innerHTML = '';
      for (let i = 0; i < target.length; i++) {
        const s = document.createElement('div');
        s.className = 'word-slot ' + (i < typed.length ? 'is-filled' : '');
        s.textContent = i < typed.length ? typed[i] : target[i];
        if (i >= typed.length) s.style.opacity = '0.45';
        slotsRow.appendChild(s);
      }
    }

    keys.forEach((k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'letter-tile-btn';
      b.textContent = k;
      b.addEventListener('click', () => pressChar(k));
      bankRow.appendChild(b);
    });

    const onKeyDown = (e) => {
      const k = (e.key || '').toUpperCase();
      if (k.length === 1 && k >= 'A' && k <= 'Z') pressChar(k);
    };
    window.addEventListener('keydown', onKeyDown);
    registerCleanup(() => window.removeEventListener('keydown', onKeyDown));

    drawSlots();
  }

  /* 19. Day 17 Timing Challenge: Mario Flagpole Jump */
  function gameFlagpoleJump(onWin) {
    const { content, status } = createGameShell(
      '🚩 TIMING: FLAGPOLE JUMP',
      'اضغطي JUMP أول ما المؤشر الأحمر يوصل للمنطقة الخضراء فوق عشان ترفعي علم الفوز!',
      'AIM FOR THE GREEN ZONE!',
      onWin
    );

    content.innerHTML = `
      <div class="flagpole-arena">
        <div class="flagpole-pole">
          <div class="flagpole-top-ball"></div>
          <span id="mario-jumper" style="position:absolute;bottom:0;left:-38px;font-size:2rem;transition:bottom 0.35s ease;">🎅</span>
        </div>
        <div class="flagpole-meter">
          <div class="flagpole-sweetspot"></div>
          <div id="fp-cursor" class="flagpole-cursor" style="top:140px;"></div>
        </div>
      </div>
      <button type="button" id="fp-jump-btn" class="pixel-btn pixel-btn-red" style="margin-top:12px;" dir="ltr">
        ⬆ JUMP NOW!
      </button>
    `;

    const cursor = document.getElementById('fp-cursor');
    const jumper = document.getElementById('mario-jumper');
    let y = 140;
    let dir = -1;
    let done = false;

    const anim = setInterval(() => {
      if (done) return;
      y += dir * 4.2;
      if (y <= 4) dir = 1;
      if (y >= 158) dir = -1;
      cursor.style.top = y + 'px';
    }, 20);
    registerCleanup(() => clearInterval(anim));

    document.getElementById('fp-jump-btn').addEventListener('click', () => {
      if (done) return;
      if (y >= 6 && y <= 62) {
        done = true;
        clearInterval(anim);
        jumper.style.bottom = '145px';
        onWin();
      } else {
        sfxPunch();
        status.textContent = 'ALMOST! WAIT FOR THE GREEN ZONE!';
      }
    });
  }

  /* ========================================================================
     12. BOOTSTRAP & GLOBAL UI BINDINGS
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    loadState();
    syncMuteButtonUI();
    updateHudAndProgress();
    initCanvases();
    bindSecretAdmin();
    renderWorldMap();
    syncCairoTime();

    setInterval(tickCountdowns, 1000);

    // Show romantic festive Welcome Screen automatically on first visit
    if (!state.welcomeSeen) {
      openWelcomeScreen();
    }

    // Welcome Screen buttons
    const welcomeStartBtn = document.getElementById('welcome-start-btn');
    if (welcomeStartBtn) {
      welcomeStartBtn.addEventListener('click', () => {
        startMusicOnGesture();
        sfxCoinJump();
        closeWelcomeScreen();
      });
    }

    const openWelcomeBtn = document.getElementById('open-welcome-btn');
    if (openWelcomeBtn) {
      openWelcomeBtn.addEventListener('click', () => {
        startMusicOnGesture();
        sfxCoinJump();
        openWelcomeScreen();
      });
    }

    // Sound Mute Toggle (mutes BOTH background music and all Web Audio SFX)
    if (musicToggleBtn) {
      musicToggleBtn.addEventListener('click', () => {
        toggleMuteAll();
      });
    }

    // Card Gallery buttons
    const hudGalleryBtn = document.getElementById('hud-gallery-btn');
    const heroGalleryBtn = document.getElementById('open-gallery-hero-btn');
    const closeGalleryBtn = document.getElementById('gallery-close-btn');
    const galleryModal = document.getElementById('gallery-modal');

    if (hudGalleryBtn) {
      hudGalleryBtn.addEventListener('click', () => {
        startMusicOnGesture();
        sfxCoinJump();
        openCardGallery();
      });
    }
    if (heroGalleryBtn) {
      heroGalleryBtn.addEventListener('click', () => {
        startMusicOnGesture();
        sfxCoinJump();
        openCardGallery();
      });
    }
    if (closeGalleryBtn) {
      closeGalleryBtn.addEventListener('click', () => {
        sfxCoinJump();
        closeCardGallery();
      });
    }
    if (galleryModal) {
      galleryModal.addEventListener('click', (e) => {
        if (e.target === galleryModal) closeCardGallery();
      });
    }

    // Single Card Viewer backdrop close
    const cardViewerModal = document.getElementById('card-viewer-modal');
    if (cardViewerModal) {
      cardViewerModal.addEventListener('click', (e) => {
        if (e.target === cardViewerModal) cardViewerModal.classList.add('is-hidden');
      });
    }

    // Friendly Locked-Day Modal close
    const lockedModal = document.getElementById('locked-day-modal');
    const lockedCloseBtn = document.getElementById('locked-modal-close-btn');
    if (lockedCloseBtn) {
      lockedCloseBtn.addEventListener('click', () => {
        sfxCoinJump();
        closeLockedDayModal();
      });
    }
    if (lockedModal) {
      lockedModal.addEventListener('click', (e) => {
        if (e.target === lockedModal) closeLockedDayModal();
      });
    }

    // Re-open 2027 Grand Prize Ticket anytime once unlocked
    const openPrizeHeroBtn = document.getElementById('open-prize-hero-btn');
    if (openPrizeHeroBtn) {
      openPrizeHeroBtn.addEventListener('click', () => {
        startMusicOnGesture();
        sfxPrizeReveal();
        worldMapScreen.classList.add('is-hidden');
        stageScreen.classList.remove('is-hidden');
        stageDayBadge.textContent = '★ 2027 GRAND PRIZE ★';
        stageStepLabel.textContent = 'REWARD UNLOCKED';
        renderStepProgress(7, 7);
        renderGrandPrizeScreen();
      });
    }

    // Back to World Map button
    const backMapBtn = document.getElementById('stage-back-map-btn');
    if (backMapBtn) {
      backMapBtn.addEventListener('click', () => {
        sfxCoinJump();
        showWorldMap();
      });
    }

    // Back to Previous Challenge button
    const prevStepBtn = document.getElementById('stage-prev-step-btn');
    if (prevStepBtn) {
      prevStepBtn.addEventListener('click', () => {
        if (typeof prevStepHandler === 'function') {
          sfxCoinJump();
          prevStepHandler();
        }
      });
    }

    // Start background song after first real user interaction (respecting mute state & mobile audio policy)
    const onFirstGesture = (e) => {
      hasUserInteracted = true;
      getAudioCtx();
      if (!e.target || !e.target.closest('#music-toggle-btn')) {
        startMusicOnGesture();
      }
      document.removeEventListener('pointerdown', onFirstGesture);
      document.removeEventListener('click', onFirstGesture);
    };
    document.addEventListener('pointerdown', onFirstGesture);
    document.addEventListener('click', onFirstGesture);
  });
})();
