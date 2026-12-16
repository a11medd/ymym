/* ==========================================================================
   ymym — for نن عين احمد 🎄🎮
   17-Day Super Mario Bros. "Winter World" Christmas & New Year Advent Arcade
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. 17-DAY ADVENT DATA (ALL 34 EXACT CARDS & MEME SLOTS)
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
      games: ['catchCoins', 'treeLights'],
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
      games: ['mushroom', 'balloons'],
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
      games: ['rotate', 'unwrap'],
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
      games: ['whack', 'pipe'],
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
      games: ['memory', 'catchCoins'],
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
      games: ['balloons', 'sliding'],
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
      games: ['mushroom', 'pipe'],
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
      games: ['whack', 'dodge'],
      cards: [
        {
          id: 25, img: 'memes/meme-25.jpg',
          memeDesc: 'ميم: قط بيشاور بصباعه ويقول قفشتك',
          text: 'تحدي الكريسماس: لو قدرتي متبتسميش وانتي بتقري الكارت ده هجبلك اللي تطلبيه.. ها ابتسمتي صح؟'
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
      games: ['memory', 'balloons'],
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
      games: ['catchCoins', 'unwrap'],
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
      games: ['flagpole'],
      cards: [
        {
          id: 33, img: 'memes/meme-33.jpg',
          memeDesc: '',
          text: 'كنت عايز بس اقولك خشخشخ😂❤️'
        }
      ]
    }
  ];

  const PUNCH_TEXT = 'اضربي و طلعي الطاقة اللي جواكي رحرحي كده';
  const KISS_TEXTS = [
    'اتفضلي صالحيني بقى عشان ايدك التقيلة دي',
    'ما تجيبي شفايفك دي اقولك سر'
  ];
  const NYE_TARGET_MS = new Date('2027-01-01T00:00:00+02:00').getTime();
  const STORAGE_KEY = 'ymym_mario_winter_world_v1';

  /* ========================================================================
     2. STATE & PERSISTENCE
     ======================================================================== */
  let state = {
    completedDays: [],
    coins: 0,
    adminUnlockAll: false
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (Array.isArray(saved.completedDays)) state.completedDays = saved.completedDays;
      if (typeof saved.coins === 'number') state.coins = saved.coins;
    } catch (_e) {
      // ignore corrupted storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedDays: state.completedDays,
          coins: state.coins
        })
      );
    } catch (_e) {
      // ignore quota error
    }
    updateHud();
  }

  function addCoins(amount) {
    state.coins += amount;
    saveState();
  }

  function markDayCompleted(dayNum) {
    if (!state.completedDays.includes(dayNum)) {
      state.completedDays.push(dayNum);
      state.coins += 100;
    }
    saveState();
  }

  function updateHud() {
    const clearedEl = document.getElementById('hud-cleared');
    const coinsEl = document.getElementById('hud-coins');
    if (clearedEl) clearedEl.textContent = String(state.completedDays.length);
    if (coinsEl) coinsEl.textContent = String(state.coins).padStart(3, '0');
  }

  /* ========================================================================
     3. DUAL-LAYER AUDIO (Local HTML5 snowman.mp3 + Web Audio 8-Bit Synth)
     ======================================================================== */
  const bgAudio = document.getElementById('bg-audio');
  const musicToggleBtn = document.getElementById('music-toggle-btn');

  const BG_AUDIO_VOL = 0.28; // Soft background level so 8-bit SFX pop clearly
  const DUCKED_AUDIO_VOL = 0.09; // Auto-ducked level during clicks & game SFX
  const SONG_START_SEC = 34; // Start snowman.mp3 at 0:34
  let isMusicPlaying = false;
  let hasStartedAtOffset = false;
  let audioFileAvailable = true;
  let duckTimer = null;
  let winterChimeTimer = null;

  if (bgAudio) {
    bgAudio.volume = BG_AUDIO_VOL;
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
      if (isMusicPlaying) {
        bgAudio.currentTime = SONG_START_SEC;
        bgAudio.play().catch(() => { });
      }
    });
  }

  function syncMusicButton() {
    if (!musicToggleBtn) return;
    musicToggleBtn.textContent = isMusicPlaying ? '⏸ PAUSE' : '🎵 PLAY';
  }

  // Gentle 8-bit winter music-box loop used ONLY if snowman.mp3 hasn't been added yet
  function startChimeFallback() {
    if (winterChimeTimer) return;
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 659.25, 523.25];
    let step = 0;
    winterChimeTimer = setInterval(() => {
      if (!isMusicPlaying) return;
      playTone(notes[step % notes.length], 0, 0.26, 'triangle', 0.10);
      step++;
    }, 520);
  }

  function stopChimeFallback() {
    if (winterChimeTimer) {
      clearInterval(winterChimeTimer);
      winterChimeTimer = null;
    }
  }

  function startMusicOnGesture() {
    if (isMusicPlaying) return;
    isMusicPlaying = true;
    syncMusicButton();

    if (bgAudio && audioFileAvailable) {
      bgAudio.volume = BG_AUDIO_VOL;
      if (!hasStartedAtOffset && bgAudio.readyState >= 1 && bgAudio.duration > SONG_START_SEC) {
        try {
          bgAudio.currentTime = SONG_START_SEC;
          hasStartedAtOffset = true;
        } catch (_e) { }
      }
      const playPromise = bgAudio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!hasStartedAtOffset && bgAudio.duration > SONG_START_SEC && bgAudio.currentTime < SONG_START_SEC - 1) {
              bgAudio.currentTime = SONG_START_SEC;
              hasStartedAtOffset = true;
            }
          })
          .catch(() => {
            audioFileAvailable = false;
            startChimeFallback();
          });
      }
    } else {
      startChimeFallback();
    }
  }

  function toggleMusic() {
    if (!isMusicPlaying) {
      startMusicOnGesture();
      return;
    }
    isMusicPlaying = false;
    if (bgAudio) bgAudio.pause();
    stopChimeFallback();
    syncMusicButton();
  }

  // Auto-duck background music smoothly while 8-bit SFX & gameplay taps play
  function duckMusic(durationMs = 520) {
    if (!isMusicPlaying || !bgAudio || bgAudio.paused) return;
    bgAudio.volume = DUCKED_AUDIO_VOL;
    clearTimeout(duckTimer);
    duckTimer = setTimeout(() => {
      if (bgAudio && isMusicPlaying) bgAudio.volume = BG_AUDIO_VOL;
    }, durationMs);
  }

  // Web Audio 8-Bit Retro Synthesizer (Zero External Audio Files)
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = 'square', volume = 0.12, slideTo = null) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxCoinJump() {
    duckMusic(420);
    playTone(987.77, 0, 0.08, 'square', 0.16); // B5
    playTone(1318.51, 0.08, 0.22, 'square', 0.16); // E6
  }

  function sfxPunch() {
    duckMusic(320);
    playTone(160, 0, 0.13, 'sawtooth', 0.24, 45);
    playTone(95, 0.02, 0.1, 'triangle', 0.20, 38);
  }

  function sfxKiss1Up() {
    duckMusic(480);
    const notes = [659.25, 783.99, 1318.51, 1046.5, 1174.66, 1567.98];
    notes.forEach((f, idx) => playTone(f, idx * 0.055, 0.075, 'square', 0.14));
  }

  function sfxStageClear() {
    duckMusic(1050);
    const melody = [
      [523.25, 0, 0.1],
      [659.25, 0.1, 0.1],
      [783.99, 0.2, 0.1],
      [1046.5, 0.3, 0.16],
      [783.99, 0.48, 0.1],
      [1046.5, 0.6, 0.32]
    ];
    melody.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.16));
  }

  function sfxSantaLaugh() {
    duckMusic(1200);
    // 8-bit Ho-Ho-Ho deep square cadence: G3 -> E3 -> C3
    const hoHoHo = [
      [196.0, 0.0, 0.14],
      [196.0, 0.18, 0.12],
      [164.81, 0.36, 0.15],
      [164.81, 0.55, 0.12],
      [130.81, 0.74, 0.24]
    ];
    hoHoHo.forEach(([f, t, d]) => playTone(f, t, d, 'square', 0.20));
  }

  /* ========================================================================
     4. CAIRO ONLINE TIME SYNC & LIVE NYE COUNTDOWN
     ======================================================================== */
  let syncedCairoBaseMs = Date.now();
  let syncedPerfAnchor = Date.now();

  function getNowCairoMs() {
    return syncedCairoBaseMs + (Date.now() - syncedPerfAnchor);
  }

  function getCairoDateStr(ms) {
    // Convert timestamp to Africa/Cairo YYYY-MM-DD (UTC+2 in Dec/Jan)
    const cairoDate = new Date(ms + 2 * 60 * 60 * 1000);
    const y = cairoDate.getUTCFullYear();
    const m = String(cairoDate.getUTCMonth() + 1).padStart(2, '0');
    const d = String(cairoDate.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatCairoClock(ms) {
    const c = new Date(ms + 2 * 60 * 60 * 1000);
    const mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][c.getUTCMonth()];
    const day = String(c.getUTCDate()).padStart(2, '0');
    const hh = String(c.getUTCHours()).padStart(2, '0');
    const mm = String(c.getUTCMinutes()).padStart(2, '0');
    const ss = String(c.getUTCSeconds()).padStart(2, '0');
    return `${mon} ${day}, ${c.getUTCFullYear()} • ${hh}:${mm}:${ss}`;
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
      // Graceful fallback to local device time
      syncedCairoBaseMs = Date.now();
      syncedPerfAnchor = Date.now();
    }
    renderWorldMap();
    tickClockAndCountdown();
  }

  function isDayUnlocked(dayObj) {
    if (state.adminUnlockAll) return true;
    if (state.completedDays.includes(dayObj.day)) return true;

    const nowMs = getNowCairoMs();
    if (dayObj.isFinale) {
      return nowMs >= NYE_TARGET_MS;
    }
    const todayCairoStr = getCairoDateStr(nowMs);
    return todayCairoStr >= dayObj.date;
  }

  function tickClockAndCountdown() {
    const nowMs = getNowCairoMs();
    const clockEl = document.getElementById('cairo-time-display');
    if (clockEl) clockEl.textContent = formatCairoClock(nowMs);

    const diff = Math.max(0, NYE_TARGET_MS - nowMs);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');
    if (dEl) dEl.textContent = String(days).padStart(2, '0');
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(mins).padStart(2, '0');
    if (sEl) sEl.textContent = String(secs).padStart(2, '0');
  }

  /* ========================================================================
     5. PIXEL SNOWFALL & FIREWORKS FX CANVASES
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

    const flakeCount = window.innerWidth < 720 ? 20 : 36;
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

  function spawnPixelFirework(x, y, count = 26) {
        const colors = ['#E52521', '#FBD000', '#1B7A3D', '#FFFDF7', '#FF69B4'];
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
        f.y += f.vy * 1.4;
        f.x += f.vx * 1.4;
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
          p.life -= 0.024;
          if (p.life <= 0) {
            fxParticles.splice(i, 1);
            continue;
          }
          fxCtx.globalAlpha = p.life;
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
                 6. TOAST NOTIFICATIONS & SECRET ADMIN CHEAT (10 CLICKS ON YMYM LOGO)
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

              function bindSecretAdmin() {
                const logoBtn = document.getElementById('hud-logo');
                const panel = document.getElementById('admin-panel');
                const closeBtn = document.getElementById('admin-close-btn');
                const unlockBtn = document.getElementById('admin-unlock-btn');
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
                      sfxStageClear();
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
                  });
                }

                if (resetBtn) {
                  resetBtn.addEventListener('click', () => {
                    state.completedDays = [];
                    state.coins = 0;
                    saveState();
                    renderWorldMap();
                    showToast('تم إعادة ضبط التقدم بنجاح! 🔄');
                  });
                }

                if (jumpGrid) {
                  jumpGrid.innerHTML = '';
                  DAYS_DATA.forEach((d) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'pixel-btn pixel-btn-gold btn-xs';
                    b.textContent = 'D' + d.day;
                    b.addEventListener('click', () => {
                      startMusicOnGesture();
                      sfxCoinJump();
                      openDayStage(d.day);
                    });
                    jumpGrid.appendChild(b);
                  });
                }
              }

              /* ========================================================================
                 7. WORLD MAP RENDERING (17 NODES)
                 ======================================================================== */
              const worldMapScreen = document.getElementById('world-map-screen');
              const stageScreen = document.getElementById('stage-screen');
              const stageBody = document.getElementById('stage-body');
              const stageDayBadge = document.getElementById('stage-day-badge');
              const stageStepLabel = document.getElementById('stage-step-label');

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

              // 17 Winding Winter City Road Coordinates (x%, y%) matching the SVG S-curve road
              const CITY_NODE_POSITIONS = [
                [25, 5],   // Day 1 (Dec 16) - Town Gate
                [62, 10],  // Day 2
                [76, 15],  // Day 3
                [45, 20],  // Day 4
                [24, 25],  // Day 5
                [32, 31],  // Day 6
                [62, 36],  // Day 7
                [78, 42],  // Day 8
                [52, 47],  // Day 9
                [24, 52],  // Day 10 (Dec 25 - Christmas Plaza)
                [26, 58],  // Day 11
                [54, 63],  // Day 12
                [76, 69],  // Day 13
                [68, 75],  // Day 14
                [34, 80],  // Day 15
                [50, 85],  // Day 16 (Dec 31)
                [50, 93.5] // Day 17 (Jan 1 - Grand 2027 Castle with NYE Countdown)
              ];

              function renderWorldMap() {
                const grid = document.getElementById('world-map-grid');
                if (!grid) return;
                grid.innerHTML = '';

                DAYS_DATA.forEach((d, idx) => {
                  const unlocked = isDayUnlocked(d);
                  const cleared = state.completedDays.includes(d.day);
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
                      ? (d.isFinale ? '🏰 ENTER CASTLE ▶' : '▶ PLAY')
                      : '🔒 LOCKED';

                  if (d.isFinale) {
                    node.innerHTML = `
          <span class="node-finale-title">🏰 DAY 17 • JAN 1 FINAL CASTLE 🎆</span>
          ${!unlocked ? `
            <span class="node-nye-notice" dir="rtl">🔒 مقفولة بأمر بابا نويل! هتفتح يوم 1/1 الساعة 12:00 منتصف الليل</span>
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
                    node.innerHTML = `
          <span class="node-day-num">STAGE ${d.day}</span>
          <span class="node-date">${d.label}</span>
          <span class="node-status">${statusText}</span>
        `;
                  }

                  node.addEventListener('click', () => {
                    startMusicOnGesture();
                    if (!unlocked) {
                      sfxPunch();
                      if (d.isFinale) {
                        showToast('🔒 مرحلة السنة الجديدة مقفولة بأمر بابا نويل! هتفتح تلقائياً يوم 1/1 الساعة 12:00 منتصف الليل');
                      } else {
                        showToast(`🔒 المرحلة دي هتفتح يوم ${d.label} الساعة 12:00 بالليل بتوقيت القاهرة!`);
                      }
                      return;
                    }
                    sfxCoinJump();
                    openDayStage(d.day);
                  });

                  grid.appendChild(node);
                });

                tickClockAndCountdown();
              }

              function showWorldMap() {
                runCleanups();
                stageScreen.classList.add('is-hidden');
                worldMapScreen.classList.remove('is-hidden');
                renderWorldMap();
                window.scrollTo({ top: 0, behavior: 'instant' });
              }

              /* ========================================================================
                 8. STAGE ORCHESTRATOR (DAYS 1–16 vs DAY 17 GRAND FINALE)
                 ======================================================================== */
              function openDayStage(dayNum) {
                const dayObj = DAYS_DATA.find((x) => x.day === dayNum);
                if (!dayObj) return;

                runCleanups();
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
              // Mini-Game 1 -> Card A -> Mini-Game 2 -> Card B -> 100 Punches -> 100 Kisses -> Clear!
              function runRegularDay(dayObj) {
                const step1 = () => {
                  stageStepLabel.textContent = 'MINI-GAME 1';
                  renderMiniGame(dayObj.games[0], () => {
                    addCoins(15);
                    sfxStageClear();
                    stepCardA();
                  });
                };

                const stepCardA = () => {
                  stageStepLabel.textContent = `CARD ${dayObj.cards[0].id}`;
                  renderMemeCard(dayObj.cards[0], 'NEXT MINI-GAME ▶', () => {
                    sfxCoinJump();
                    step2();
                  });
                };

                const step2 = () => {
                  stageStepLabel.textContent = 'MINI-GAME 2';
                  renderMiniGame(dayObj.games[1], () => {
                    addCoins(15);
                    sfxStageClear();
                    stepCardB();
                  });
                };

                const stepCardB = () => {
                  stageStepLabel.textContent = `CARD ${dayObj.cards[1].id}`;
                  renderMemeCard(dayObj.cards[1], 'DAILY BOSS ▶', () => {
                    sfxCoinJump();
                    stepPunch();
                  });
                };

                const stepPunch = () => {
                  stageStepLabel.textContent = 'BOSS: 10 PUNCHES';
                  renderBossPunch(() => {
                    sfxStageClear();
                    stepKiss();
                  });
                };

                const stepKiss = () => {
                  stageStepLabel.textContent = 'FINALE: 10 KISSES';
                  renderBossKiss(dayObj.day, () => {
                    markDayCompleted(dayObj.day);
                    sfxStageClear();
                    spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 3, 42);
                    renderDayCompleteCard(dayObj);
                  });
                };

                step1();
              }

              // Day 17 (Jan 1) Grand Finale Flow:
              // 10 Punches -> 10 Kisses -> Mario Flagpole Jump -> Final Card + Santa Laugh + VIP 2027 Pass
              function runDay17Finale(dayObj) {
                stageStepLabel.textContent = 'FINAL BOSS: 10 PUNCHES';
                renderBossPunch(() => {
                  sfxStageClear();
                  stageStepLabel.textContent = 'FINAL LOVE: 10 KISSES';
                  renderBossKiss(17, () => {
                    sfxStageClear();
                    stageStepLabel.textContent = 'FLAGPOLE JUMP!';
                    renderMiniGame('flagpole', () => {
                      markDayCompleted(17);
                      stageStepLabel.textContent = '★ 2027 GRAND FINALE ★';
                      renderGrandFinaleCard(dayObj.cards[0]);
                    });
                  });
                });
              }

              /* ========================================================================
                 9. MEME CARD & BOSS PUNCH / KISS RENDERERS (NO TYPEWRITER!)
                 ======================================================================== */
              function buildMemeFrameHtml(card) {
                if (!card.img) return '';
                return `
      <div class="meme-frame">
        <img
          src="${card.img}"
          alt="${card.memeDesc || 'meme'}"
          class="meme-img"
          decoding="async"
          onerror="this.parentElement.style.display='none';"
        />
      </div>
    `;
              }

              function renderMemeCard(card, btnLabel, onNext) {
                runCleanups();
                stageBody.innerHTML = `
      <article class="story-card">
        <span class="card-badge" dir="ltr">★ CARD #${card.id} UNLOCKED ★</span>
        ${buildMemeFrameHtml(card)}
        <div class="card-arabic-text" dir="rtl">${card.text}</div>
        <button type="button" id="card-next-btn" class="pixel-btn pixel-btn-green" dir="ltr">
          ${btnLabel}
        </button>
      </article>
    `;
                document.getElementById('card-next-btn').addEventListener('click', onNext);
              }

              function renderDayCompleteCard(dayObj) {
                runCleanups();
                stageBody.innerHTML = `
      <article class="story-card">
        <span class="card-badge" dir="ltr">🚩 STAGE ${dayObj.day} CLEAR! 🚩</span>
        <div class="card-arabic-text" dir="rtl">
          عاش يا نن عين احمد! خلصتي مرحلة يوم ${dayObj.label} وكسبتي العلم الأخضر 🚩🎄❤️
        </div>
        <button type="button" id="back-to-map-clear" class="pixel-btn pixel-btn-gold" dir="ltr">
          ◀ BACK TO WORLD MAP
        </button>
      </article>
    `;
                document.getElementById('back-to-map-clear').addEventListener('click', () => {
                  sfxCoinJump();
                  showWorldMap();
                });
              }

              // Mandatory Daily Finale Step 3A: 10 Punches Boss HP Bar
              function renderBossPunch(onComplete) {
                runCleanups();
                const TARGET = 10;
                let count = 0;

                stageBody.innerHTML = `
      <div id="boss-punch-box" class="boss-card pixel-box box-red">
        <div class="boss-header" dir="ltr">🥊 BOSS BATTLE • PUNCH 10 TIMES!</div>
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
          <button type="button" id="boss-punch-btn" class="boss-action-btn" aria-label="Punch">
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
                    addCoins(25);
                    spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 2, 32);
                    setTimeout(onComplete, 350);
                  }
                });
              }

              // Mandatory Daily Finale Step 3B: 10 Kisses Love Meter Bar
              function renderBossKiss(dayNum, onComplete) {
                runCleanups();
                const TARGET = 10;
                let count = 0;
                let textIdx = dayNum % 2;

                stageBody.innerHTML = `
      <div id="boss-kiss-box" class="boss-card pixel-box box-green">
        <div class="boss-header" dir="ltr">💋 LOVE METER • KISS 10 TIMES!</div>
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
          <button type="button" id="boss-kiss-btn" class="boss-action-btn" aria-label="Kiss">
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
                const promptEl = document.getElementById('kiss-prompt-text');
                const popHost = document.getElementById('kiss-popups');

                document.getElementById('kiss-skip-btn').addEventListener('click', () => {
                  sfxCoinJump();
                  onComplete();
                });

                btn.addEventListener('click', () => {
                  if (count >= TARGET) return;
                  count++;
                  if (count % 4 === 1 || count === TARGET) sfxKiss1Up();
                  else playTone(1174.66, 0, 0.06, 'square', 0.08);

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
                    addCoins(25);
                    spawnPixelFirework(window.innerWidth / 2, window.innerHeight / 2, 36);
                    setTimeout(onComplete, 350);
                  }
                });
              }

              // Day 17 Grand Finale Card + 8-Bit Santa Laugh + Fireworks + Downloadable VIP 2027 Pass
              function renderGrandFinaleCard(card) {
                runCleanups();
                sfxSantaLaugh();

                // Launch celebratory pixel fireworks sequence
                const fwInterval = setInterval(() => {
                  spawnPixelFirework(
                    80 + Math.random() * (window.innerWidth - 160),
                    80 + Math.random() * (window.innerHeight * 0.55),
                    34
                  );
                }, 650);
                registerCleanup(() => clearInterval(fwInterval));
                setTimeout(() => clearInterval(fwInterval), 7000);

                stageBody.innerHTML = `
      <article class="story-card">
        <span class="card-badge" dir="ltr">🎅 HAPPY NEW YEAR 2027! 🎆</span>
        ${buildMemeFrameHtml(card)}
        <div class="card-arabic-text" dir="rtl">${card.text}</div>
        <p class="finale-signature" dir="ltr">With love, your <span dir="rtl">احححمدد</span> ❤️</p>

        <div class="vip-ticket" dir="ltr">
          <div class="vip-ticket-head">★ 2027 VIP CHRISTMAS PASS ★</div>
          <div class="vip-ticket-name" dir="rtl">نن عين احمد — ymym</div>
          <div class="vip-ticket-meta">
            WORLD 12-25 CHAMPION • 17/17 STAGES<br />
            VALID: ALL OF 2027 &amp; FOREVER ❤️<br />
            PERKS: UNLIMITED HUGS, TEA &amp; KHASHKHASH
          </div>
          <button type="button" id="download-vip-btn" class="pixel-btn pixel-btn-red btn-sm">
            ⬇ DOWNLOAD VIP TICKET
          </button>
        </div>

        <button type="button" id="finale-map-btn" class="pixel-btn pixel-btn-green" dir="ltr">
          ◀ BACK TO WORLD MAP
        </button>
      </article>
    `;

                document.getElementById('download-vip-btn').addEventListener('click', () => {
                  sfxCoinJump();
                  downloadVipPassPng();
                });
                document.getElementById('finale-map-btn').addEventListener('click', () => {
                  sfxCoinJump();
                  showWorldMap();
                });
              }

              function downloadVipPassPng() {
                const c = document.createElement('canvas');
                c.width = 760;
                c.height = 420;
                const ctx = c.getContext('2d');

                ctx.fillStyle = '#FBD000';
                ctx.fillRect(0, 0, c.width, c.height);
                ctx.strokeStyle = '#141414';
                ctx.lineWidth = 14;
                ctx.strokeRect(7, 7, c.width - 14, c.height - 14);

                ctx.fillStyle = '#E52521';
                ctx.fillRect(36, 32, c.width - 72, 70);
                ctx.strokeStyle = '#141414';
                ctx.lineWidth = 6;
                ctx.strokeRect(36, 32, c.width - 72, 70);

                ctx.fillStyle = '#FFFDF7';
                ctx.font = 'bold 26px monospace';
                ctx.textAlign = 'center';
                ctx.fillText('★ 2027 VIP CHRISTMAS PASS ★', c.width / 2, 76);

                ctx.fillStyle = '#141414';
                ctx.font = 'bold 38px sans-serif';
                ctx.fillText('ymym — نن عين احمد', c.width / 2, 172);

                ctx.fillStyle = '#1B7A3D';
                ctx.font = 'bold 22px monospace';
                ctx.fillText('WORLD 12-25 GRAND CHAMPION • 17/17', c.width / 2, 232);

                ctx.fillStyle = '#141414';
                ctx.font = 'bold 26px sans-serif';
                ctx.fillText('كنت عايز بس اقولك خشخشخ 😂❤️', c.width / 2, 294);

                ctx.fillStyle = '#E52521';
                ctx.font = 'bold 24px sans-serif';
                ctx.fillText('With love, your احححمدد', c.width / 2, 358);

                const a = document.createElement('a');
                a.download = 'ymym-2027-vip-christmas-pass.png';
                a.href = c.toDataURL('image/png');
                a.click();
              }

              /* ========================================================================
                 10. MINI-GAMES ENGINE (14+ DISTINCT 10–15s RETRO ARCADE GAMES)
                 ======================================================================== */
              function renderMiniGame(gameType, onWin) {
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
                  flagpole: gameFlagpoleJump
                };
                const runner = map[gameType] || gameMysteryBlock;
                runner(onWin);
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

              /* 1. DAY 1 GAME 1: Scratch the Snow */
              function gameScratchSnow(onWin) {
                const { content, status } = createGameShell(
                  '❄ SCRATCH THE SNOW ❄',
                  'امسحي التلج بصباعك او بالماوس عشان تكشفي الكارت!',
                  'SCRATCHED: 0%',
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
                ctx.fillStyle = '#5C94FC';
                ctx.font = 'bold 14px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.fillText('❄ SCRATCH ME ❄', 140, 96);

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
                  ctx.arc(x, y, 24, 0, Math.PI * 2);
                  ctx.fill();

                  strokes++;
                  if (strokes % 6 === 0) {
                    const data = ctx.getImageData(0, 0, 280, 180).data;
                    let cleared = 0;
                    for (let i = 3; i < data.length; i += 16) {
                      if (data[i] === 0) cleared++;
                    }
                    const pct = Math.min(100, Math.round((cleared / (data.length / 16)) * 100));
                    status.textContent = `SCRATCHED: ${pct}%`;
                    if (pct >= 42) {
                      won = true;
                      status.textContent = 'CLEARED! ★';
                      setTimeout(onWin, 250);
                    }
                  }
                }

                c.addEventListener('pointerdown', (e) => { drawing = true; scratchAt(e.clientX, e.clientY); });
                c.addEventListener('pointermove', (e) => { if (drawing) scratchAt(e.clientX, e.clientY); });
                window.addEventListener('pointerup', () => { drawing = false; });
              }

              /* 2. DAY 1 GAME 2: Mario Mystery Block [ ? ] */
              function gameMysteryBlock(onWin) {
                const { content, status } = createGameShell(
                  '[ ? ] MYSTERY BLOCK',
                  'اضربي صندوق ماريو 3 مرات عشان تطلع الكوينز والكارت!',
                  'HITS: 0 / 3',
                  onWin
                );

                content.innerHTML = `
      <div class="mystery-stage">
        <div id="m-coin" class="mystery-coin-pop">🪙</div>
        <button type="button" id="m-block" class="mystery-block-btn">?</button>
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

                  coin.textContent = hits === 3 ? '⭐' : '🪙';
                  coin.classList.remove('bounce');
                  void coin.offsetWidth;
                  coin.classList.add('bounce');

                  if (hits >= 3) {
                    block.textContent = '★';
                    setTimeout(onWin, 380);
                  }
                });
              }

              /* 3. 3x3 Sliding Tile Puzzle (Easy 4-move shuffle) */
              function gameSlidingPuzzle(onWin) {
                const { content, status } = createGameShell(
                  '🧩 3x3 SLIDING PUZZLE',
                  'رتّبي الأرقام من 1 لـ 8 بضغطة على الرقم اللي جنب الفراغ!',
                  'MOVES: 0',
                  onWin
                );

                // Start solved and apply 4 valid random non-backtracking moves so it's always quick & solvable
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
                      const empty = board.indexOf(0);
                      const dist = Math.abs(Math.floor(idx / 3) - Math.floor(empty / 3)) + Math.abs((idx % 3) - (empty % 3));
                      if (dist !== 1) return;
                      sfxCoinJump();
                      [board[idx], board[empty]] = [board[empty], board[idx]];
                      moves++;
                      status.textContent = `MOVES: ${moves}`;
                      draw();
                      if (board.every((v, i) => (i === 8 ? v === 0 : v === i + 1))) {
                        setTimeout(onWin, 280);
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
                  '🔄 ROTATE THE TILES',
                  'لفّي كل الرموز المقلوبة عشان تقف معدولة لفوق 🎄',
                  'ALIGNED: 0 / 9',
                  onWin
                );

                const icons = ['🎄', '⭐', '🎅', '🎁', '❤️', '⛄', '🔔', '🍄', '🎄'];
                const angles = icons.map((_, i) => (i % 2 === 0 ? 90 : 180));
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
                      sfxCoinJump();
                      angles[idx] = (angles[idx] + 90) % 360;
                      draw();
                      if (angles.every((a) => a % 360 === 0)) {
                        setTimeout(onWin, 260);
                      }
                    });
                    grid.appendChild(b);
                  });
                }
                draw();
              }

              /* 5. Mario Memory Match */
              function gameMemoryMatch(onWin) {
                const { content, status } = createGameShell(
                  '🃏 MARIO MEMORY MATCH',
                  'افتحي الكروت وطابقي كل زوجين متشابهين!',
                  'PAIRS: 0 / 4',
                  onWin
                );

                const deck = ['🎄', '🎄', '⭐', '⭐', '🍄', '🍄', '❤️', '❤️'].sort(() => Math.random() - 0.5);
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
                  btn.textContent = '?';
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
                        if (matchedCount === 4) setTimeout(onWin, 320);
                      } else {
                        setTimeout(() => {
                          a.btn.classList.remove('flipped');
                          b.btn.classList.remove('flipped');
                          a.btn.textContent = '?';
                          b.btn.textContent = '?';
                          flipped = [];
                          lock = false;
                        }, 520);
                      }
                    }
                  });
                  grid.appendChild(btn);
                });
              }

              /* 6. Catch 10 Falling Christmas Coins & Stars */
              function gameCatchCoins(onWin) {
                const { content, status } = createGameShell(
                  '🪙 CATCH 10 COINS',
                  'امسكي 10 كوينز ونجوم كريسماس قبل ما يقعوا!',
                  'CAUGHT: 0 / 10',
                  onWin
                );

                const arena = document.createElement('div');
                arena.className = 'arcade-arena';
                content.appendChild(arena);

                let caught = 0;
                const spawner = setInterval(() => {
                  const item = document.createElement('button');
                  item.type = 'button';
                  item.className = 'arena-sprite';
                  item.textContent = Math.random() < 0.5 ? '🪙' : '⭐';
                  item.style.left = `${10 + Math.random() * 80}%`;
                  item.style.top = '-32px';
                  arena.appendChild(item);

                  let y = -32;
                  const speed = 2.4 + Math.random() * 1.8;
                  const fall = setInterval(() => {
                    y += speed;
                    item.style.top = `${y}px`;
                    if (y > 260) {
                      clearInterval(fall);
                      item.remove();
                    }
                  }, 24);
                  registerCleanup(() => clearInterval(fall));

                  item.addEventListener('pointerdown', () => {
                    clearInterval(fall);
                    item.remove();
                    caught++;
                    sfxCoinJump();
                    status.textContent = `CAUGHT: ${caught} / 10`;
                    if (caught >= 10) {
                      clearInterval(spawner);
                      setTimeout(onWin, 240);
                    }
                  });
                }, 520);

                registerCleanup(() => clearInterval(spawner));
              }

              /* 7. Catch the Running Christmas Mushroom (3 taps) */
              function gameRunningMushroom(onWin) {
                const { content, status } = createGameShell(
                  '🍄 CATCH THE MUSHROOM',
                  'امسكي فطر ماريو الهارب 3 مرات!',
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
                  mush.style.left = `${10 + Math.random() * 72}%`;
                  mush.style.top = `${12 + Math.random() * 68}%`;
                }
                moveMush();
                const mover = setInterval(moveMush, 820);
                registerCleanup(() => clearInterval(mover));

                let hits = 0;
                mush.addEventListener('pointerdown', () => {
                  hits++;
                  sfxCoinJump();
                  status.textContent = `CAUGHT: ${hits} / 3`;
                  moveMush();
                  if (hits >= 3) {
                    clearInterval(mover);
                    setTimeout(onWin, 250);
                  }
                });
              }

              /* 8. Light Up the Christmas Tree */
              function gameTreeLights(onWin) {
                const { content, status } = createGameShell(
                  '🎄 LIGHT UP THE TREE',
                  'نوّري كل كرات شجرة الكريسماس السبعة!',
                  'LIT: 0 / 7',
                  onWin
                );

                const wrap = document.createElement('div');
                wrap.className = 'tree-game-wrap';
                wrap.innerHTML = '<div class="tree-triangle"></div>';
                content.appendChild(wrap);

                const coords = [
                  [103, 56], [82, 100], [126, 102],
                  [64, 146], [105, 142], [146, 148],
                  [104, 182]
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
                    if (lit >= 7) setTimeout(onWin, 280);
                  });
                  wrap.appendChild(b);
                });
              }

              /* 9. Pop 6 Floating Christmas Balloons */
              function gamePopBalloons(onWin) {
                const { content, status } = createGameShell(
                  '🎈 POP 6 BALLOONS',
                  'فرقعي 6 بالونات كريسماس طايرة!',
                  'POPPED: 0 / 6',
                  onWin
                );

                const arena = document.createElement('div');
                arena.className = 'arcade-arena';
                content.appendChild(arena);

                let popped = 0;
                const spawner = setInterval(() => {
                  const b = document.createElement('button');
                  b.type = 'button';
                  b.className = 'arena-sprite';
                  b.textContent = '🎈';
                  b.style.fontSize = '2.4rem';
                  b.style.left = `${10 + Math.random() * 76}%`;
                  b.style.top = '250px';
                  arena.appendChild(b);

                  let y = 250;
                  const rise = setInterval(() => {
                    y -= 2.4;
                    b.style.top = `${y}px`;
                    if (y < -48) {
                      clearInterval(rise);
                      b.remove();
                    }
                  }, 24);
                  registerCleanup(() => clearInterval(rise));

                  b.addEventListener('pointerdown', () => {
                    clearInterval(rise);
                    b.remove();
                    popped++;
                    sfxCoinJump();
                    status.textContent = `POPPED: ${popped} / 6`;
                    if (popped >= 6) {
                      clearInterval(spawner);
                      setTimeout(onWin, 240);
                    }
                  });
                }, 580);
                registerCleanup(() => clearInterval(spawner));
              }

              /* 10. Connect the Mario Pipe */
              function gameConnectPipe(onWin) {
                const { content, status } = createGameShell(
                  '🔧 CONNECT THE PIPE',
                  'لفّي مواسير ماريو عشان توصل الخط من البداية للنهاية!',
                  'ALIGNED: 0 / 4',
                  onWin
                );

                const angles = [90, 90, 90, 90];
                const row = document.createElement('div');
                row.className = 'pipe-row';
                row.dir = 'ltr';
                content.appendChild(row);

                function draw() {
                  row.innerHTML = '<span style="font-size:1.5rem;">🟢▶</span>';
                  const ok = angles.filter((a) => a % 180 === 0).length;
                  status.textContent = `ALIGNED: ${ok} / 4`;

                  angles.forEach((ang, i) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'pipe-seg ' + (ang % 180 === 0 ? 'aligned' : '');
                    b.innerHTML = `<span style="display:inline-block;transform:rotate(${ang}deg);">━</span>`;
                    b.addEventListener('click', () => {
                      sfxCoinJump();
                      angles[i] = (angles[i] + 90) % 360;
                      draw();
                      if (angles.every((a) => a % 180 === 0)) setTimeout(onWin, 260);
                    });
                    row.appendChild(b);
                  });

                  const end = document.createElement('span');
                  end.style.fontSize = '1.5rem';
                  end.textContent = '★';
                  row.appendChild(end);
                }
                draw();
              }

              /* 11. Unwrap the Gift Box */
              function gameUnwrapGift(onWin) {
                const { content, status } = createGameShell(
                  '🎁 UNWRAP THE GIFT',
                  'اضغطي بسرعة 10 مرات عشان تفكي شريط الهدية!',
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
                    setTimeout(onWin, 280);
                  }
                });
              }

              /* 12. Snowman Whack-a-Mole (Mario Green Pipes) */
              function gameSnowmanWhack(onWin) {
                const { content, status } = createGameShell(
                  '⛄ SNOWMAN PIPES',
                  'اضغطي على 6 رجال تلج وهما بيطلعوا من مواسير ماريو!',
                  'HIT: 0 / 6',
                  onWin
                );

                const grid = document.createElement('div');
                grid.className = 'whack-grid';
                grid.dir = 'ltr';
                content.appendChild(grid);

                const moles = [];
                let hits = 0;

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

                  mole.addEventListener('pointerdown', () => {
                    if (!mole.classList.contains('up')) return;
                    mole.classList.remove('up');
                    hits++;
                    sfxCoinJump();
                    status.textContent = `HIT: ${hits} / 6`;
                    if (hits >= 6) {
                      clearInterval(loop);
                      setTimeout(onWin, 260);
                    }
                  });
                }

                const loop = setInterval(() => {
                  moles.forEach((m) => m.classList.remove('up'));
                  const pick = moles[Math.floor(Math.random() * moles.length)];
                  pick.classList.add('up');
                }, 760);
                registerCleanup(() => clearInterval(loop));
              }

              /* 13. Santa Hat Shell Game */
              function gameSantaShell(onWin) {
                const { content, status } = createGameShell(
                  '🎅 SANTA HAT SHELL GAME',
                  'ركزي القلب ❤️ استخبى تحت أنهي طاقية بابا نويل!',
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
                      status.textContent = 'FOUND IT! ★';
                      canPick = false;
                      setTimeout(onWin, 320);
                    } else {
                      sfxPunch();
                      b.textContent = '❄️';
                      status.textContent = 'TRY AGAIN!';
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
                  status.textContent = 'PICK A HAT!';
                  canPick = true;
                }, 1750);

                registerCleanup(() => { clearTimeout(t1); clearTimeout(t2); });
              }

              /* 14. Dodge Snowballs & Collect 5 Hearts */
              function gameDodgeCollect(onWin) {
                const { content, status } = createGameShell(
                  '❤️ COLLECT 5 HEARTS',
                  'حرّكي السلة يمين وشمال عشان تجمعي 5 قلوب وتفادي التلج!',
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
                arena.addEventListener('pointermove', (e) => moveToClientX(e.clientX));
                arena.addEventListener('pointerdown', (e) => moveToClientX(e.clientX));

                let hearts = 0;
                const spawner = setInterval(() => {
                  const isHeart = Math.random() < 0.72;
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
                    y += 3.2;
                    el.style.top = y + 'px';
                    if (y >= 190 && y <= 232 && Math.abs(sx - px) < 16) {
                      clearInterval(fall);
                      el.remove();
                      if (isHeart) {
                        hearts++;
                        sfxCoinJump();
                        status.textContent = `HEARTS: ${hearts} / 5`;
                        if (hearts >= 5) {
                          clearInterval(spawner);
                          setTimeout(onWin, 240);
                        }
                      } else {
                        sfxPunch();
                      }
                    } else if (y > 260) {
                      clearInterval(fall);
                      el.remove();
                    }
                  }, 24);
                  registerCleanup(() => clearInterval(fall));
                }, 560);
                registerCleanup(() => clearInterval(spawner));
              }

              /* 15. DAY 17 SPECIAL: Mario Flagpole Jump */
              function gameFlagpoleJump(onWin) {
                const { content, status } = createGameShell(
                  '🚩 MARIO FLAGPOLE JUMP',
                  'اضغطي JUMP لما المؤشر يوصل للمنطقة الذهبية فوق عشان تنطي على العلم!',
                  'AIM FOR THE GOLD TOP!',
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
        ⬆ JUMP!
      </button>
    `;

                const cursor = document.getElementById('fp-cursor');
                const jumper = document.getElementById('mario-jumper');
                let y = 140;
                let dir = -1;
                let done = false;

                const anim = setInterval(() => {
                  if (done) return;
                  y += dir * 4.5;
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
                    sfxStageClear();
                    jumper.style.bottom = '145px';
                    status.textContent = '★ TOP OF THE FLAGPOLE! ★';
                    setTimeout(onWin, 600);
                  } else {
                    sfxPunch();
                    status.textContent = 'ALMOST! TRY AGAIN!';
                  }
                });
              }

              /* ========================================================================
                 11. BOOTSTRAP
                 ======================================================================== */
              document.addEventListener('DOMContentLoaded', () => {
                loadState();
                updateHud();
                initCanvases();
                bindSecretAdmin();
                renderWorldMap();
                syncCairoTime();

                setInterval(tickClockAndCountdown, 1000);

                if (musicToggleBtn) {
                  musicToggleBtn.addEventListener('click', () => {
                    sfxCoinJump();
                    toggleMusic();
                  });
                }

                const backMapBtn = document.getElementById('stage-back-map-btn');
                if (backMapBtn) {
                  backMapBtn.addEventListener('click', () => {
                    sfxCoinJump();
                    showWorldMap();
                  });
                }

                // Auto-start local background audio on the very first click/tap anywhere
                document.body.addEventListener(
                  'click',
                  (e) => {
                    getAudioCtx();
                    if (!e.target.closest('#music-toggle-btn')) {
                      startMusicOnGesture();
                    }
                  },
                  { once: true }
                );
              });
            })();
