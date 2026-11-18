(() => {
  "use strict";

  const STORAGE_KEY = "questar.local.v1";
  const AVATARS = ["🧙", "🧝", "🧑‍🚀", "🦊", "🐉", "🦉"];
  const CATEGORIES = ["Addition", "Subtraction", "Multiplication", "Division", "Fractions", "Decimals", "Mixed operations", "Real-life word problems"];
  const DEFAULT_SETTINGS = {
    rewards: { reading: 10, basaCorrect: 10, mathCorrect: 8, quest: 20, monster: 20, achievement: 15 },
    streakThreshold: 3,
    streakBonus: 10,
    animations: true,
    reducedMotion: false,
    celebrationEffects: true,
    confetti: true,
    screenEffects: true,
    largeText: false,
    soundEffects: true,
    backgroundMusic: true,
    masterVolume: 0.55,
    effectsVolume: 0.7,
    musicVolume: 0.25
  };
  const STORIES = [
    {
      id: "whispering-library",
      title: "The Whispering Library",
      theme: "Horror & mystery",
      monster: "The Ink Wisp",
      monsterIcon: "👻",
      passage: "The school library was supposed to close at five, but Mara stayed to finish her research. As rain tapped the windows, a book slid from the highest shelf and landed open beside her. Its pages were blank except for one sentence: “Return what the storm borrowed.”\n\nA faint blue light drifted between the shelves. Mara followed it to an old class photograph. One face had been scratched away. Behind the frame, she found a damp envelope addressed to a student named Lito, dated twenty years earlier. The note inside said he had hidden his poem in the library before transferring schools.\n\nMara searched the poetry shelf and found a folded page. When she placed it beneath the photograph, the missing face appeared again. The blue light became warm, and the library clock began ticking. At the door, Mara looked back. The open book now held a poem about a boy who wanted his words to be remembered.",
      questions: [
        { prompt: "Why did Mara stay in the library?", choices: ["To finish her research", "To wait for a friend", "To return a photograph", "To avoid the rain"], answer: 0, explanation: "The first paragraph says Mara stayed to finish her research." },
        { prompt: "What clue led Mara to Lito's story?", choices: ["A damp envelope behind the photograph", "A note on the library door", "A message on the clock", "A poem in her notebook"], answer: 0, explanation: "The envelope behind the class photograph was addressed to Lito." },
        { prompt: "What happened after Mara placed the poem under the photograph?", choices: ["The missing face appeared again", "The shelves disappeared", "The rain stopped at once", "The photograph caught fire"], answer: 0, explanation: "The passage directly says the missing face appeared again." }
      ]
    },
    {
      id: "last-jeepney",
      title: "The Last Jeepney Home",
      theme: "Hugot & heart",
      monster: "The Gloom Collector",
      monsterIcon: "🌑",
      passage: "After the recognition program, Nico waited alone beside the school gate. His best friend, Paolo, had promised to ride home with him, but Paolo left early with the honor students. Nico stared at the medal in his bag. He had worked hard, yet he felt invisible beside everyone else's applause.\n\nThe last jeepney was almost full when Aling Tess, their science teacher, stepped down and noticed him. She asked about the medal instead of his grades. Nico admitted that he wished Paolo had waited. Aling Tess listened, then reminded him that feeling disappointed did not erase his achievement.\n\nOn the ride, Nico sent Paolo a message: “I’m proud of us, but I missed you today.” Paolo replied with an apology and a photo of the class medal he had saved from an earlier project. By the time the jeepney reached Nico's street, his sadness had softened. The medal still mattered, but being honest mattered too.",
      questions: [
        { prompt: "Why was Nico waiting by the school gate?", choices: ["He hoped to ride home with Paolo", "He lost his science book", "He was waiting for a medal", "He had missed the recognition program"], answer: 0, explanation: "Nico expected Paolo to ride home with him." },
        { prompt: "What did Aling Tess ask Nico about?", choices: ["The medal in his bag", "His next exam", "The jeepney route", "Paolo's grades"], answer: 0, explanation: "She noticed the medal and asked about it rather than his grades." },
        { prompt: "What helped Nico feel better by the end?", choices: ["He shared his feelings and received an apology", "He won another medal", "He decided to stop talking to Paolo", "The jeepney reached school"], answer: 0, explanation: "Nico was honest with Paolo, who apologized and replied warmly." }
      ]
    },
    {
      id: "seat-by-window",
      title: "The Seat by the Window",
      theme: "School life",
      monster: "The Quiz Gremlin",
      monsterIcon: "👾",
      passage: "On Monday, Bea found a new student sitting in her usual seat by the classroom window. His name was Jun, and he spoke softly while arranging pencils by color. Bea wanted to ask him to move, but she noticed his hands shaking when the teacher announced a group activity.\n\nInstead, Bea invited Jun to join her team. Their task was to build a simple paper bridge that could hold a stack of books. Bea drew a plan, Jun measured the paper strips, and their classmate Rafi tested each fold. The first bridge sagged. Jun suggested adding triangle supports, something he had learned at his old school.\n\nTheir bridge held six books. During the presentation, Jun explained the supports while Bea described the design. After class, Bea offered him the window seat the next day. Jun smiled and said they could share it during group work. Bea realized a changed seat had made room for a new teammate.",
      questions: [
        { prompt: "Why did Bea invite Jun to her group?", choices: ["She noticed he seemed nervous", "He asked to leave class", "He had taken her books", "The teacher assigned them together"], answer: 0, explanation: "Bea saw Jun's hands shaking before the group activity." },
        { prompt: "What change helped the paper bridge hold more books?", choices: ["Adding triangle supports", "Using fewer paper strips", "Moving it to the window", "Removing the design"], answer: 0, explanation: "Jun suggested triangle supports, and the bridge held six books." },
        { prompt: "What is a fitting lesson from Bea's experience?", choices: ["A small welcome can create a new friendship", "Group tasks should be done alone", "Changing seats always causes problems", "Presentations matter more than teamwork"], answer: 0, explanation: "Bea's invitation helped Jun contribute and become a teammate." }
      ]
    },
    {
      id: "bell-after-dark",
      title: "The Bell After Dark",
      theme: "Horror & mystery",
      monster: "The Corridor Shade",
      monsterIcon: "🦇",
      passage: "Tomas returned to the school laboratory to collect his forgotten notebook. The corridors were empty, but a bell rang from the old science wing. He remembered that the wing had been locked since a storm damaged its wiring. A small silver moth fluttered near the doorway, then vanished through the gap beneath it.\n\nTomas used his phone light and saw no broken lock. On the floor lay a trail of wet footprints leading to a cabinet. Inside, he found a battery-powered desk bell and a leaking bottle of water. The moth was trapped behind a glass jar, beating its wings against the side.\n\nHe carefully opened the jar and carried the moth to a window. A janitor arrived and explained that the bell had been stored there for tomorrow's experiment. Tomas wrote a note about the leak so it could be repaired. The hallway grew quiet again, and the moth disappeared into the rainy garden.",
      questions: [
        { prompt: "What made Tomas investigate the old science wing?", choices: ["A bell rang from it", "His phone stopped working", "A teacher called him", "He saw a broken window"], answer: 0, explanation: "The bell from the locked wing caught Tomas's attention." },
        { prompt: "What caused the wet footprints?", choices: ["A leaking bottle of water", "The moth's wings", "The storm outside", "A janitor's shoes"], answer: 0, explanation: "Tomas found a leaking bottle inside the cabinet." },
        { prompt: "How did Tomas help the moth?", choices: ["He opened the jar and carried it to a window", "He left it in the cabinet", "He rang the bell again", "He brought it to the laboratory"], answer: 0, explanation: "He carefully released the moth through a window." }
      ]
    },
    {
      id: "unread-message",
      title: "The Unread Message",
      theme: "Hugot & heart",
      monster: "The Doubt Sprite",
      monsterIcon: "🧚",
      passage: "Lia practiced her class speech every evening, but she still froze when she saw the microphone. The day before her presentation, her cousin sent a message: “You don't have to sound perfect. Just tell them why the river clean-up matters to you.” Lia had helped collect plastic near their barangay bridge and remembered how the water looked afterward.\n\nAt school, her hands trembled as she placed her notes on the desk. She took one slow breath and began with a story about the river. She forgot one sentence, paused, and found her place again. Her classmates listened. When she finished, nobody laughed; one classmate asked how to join the next clean-up.\n\nLia read her cousin's message after class and sent a thank-you. She realized courage did not mean having no fear. It meant choosing to share something important even while her voice shook. The next presentation still made her nervous, but now she knew she could begin with one honest sentence.",
      questions: [
        { prompt: "What advice did Lia's cousin give?", choices: ["Explain why the river clean-up matters to her", "Memorize every word perfectly", "Avoid speaking in class", "Ask a classmate to present instead"], answer: 0, explanation: "The cousin encouraged Lia to speak about her personal reason." },
        { prompt: "What did Lia do when she forgot a sentence?", choices: ["She paused and found her place again", "She left the room", "She stopped the presentation", "She asked the teacher to read"], answer: 0, explanation: "The passage says she paused and found her place again." },
        { prompt: "Which idea best expresses the story's message?", choices: ["Courage can mean speaking while still feeling nervous", "People must never make mistakes", "Presentations are easy for everyone", "Helping others requires perfect confidence"], answer: 0, explanation: "Lia learned that courage can exist alongside fear." }
      ]
    },
    {
      id: "class-project",
      title: "The Paper Moon Project",
      theme: "School life",
      monster: "The Deadline Dragon",
      monsterIcon: "🐲",
      passage: "For the school fair, Amir's group planned a model of the moon's phases. On the first day, they argued about who would draw, cut, and explain. Their chart remained blank while the deadline came closer. Their adviser asked them to list the tasks before choosing roles.\n\nAmir wrote three jobs on scrap paper. Nessa volunteered to draw the phases, Carlo gathered black and yellow paper, and Amir prepared the explanation. They agreed to check in after lunch instead of waiting until the night before. When Carlo discovered they had no glue, Nessa suggested paper tabs that could hold the moon shapes in place.\n\nThe model was not perfect, but it clearly showed the changing phases. During the fair, each student explained one part. Another group asked how the paper tabs worked, and Carlo showed them. Amir realized their best idea was not the moon itself: it was making room for everyone's skills and solving small problems together.",
      questions: [
        { prompt: "Why did the group first make little progress?", choices: ["They argued about roles and left the chart blank", "They forgot the date of the fair", "Their adviser canceled the project", "They had already finished the model"], answer: 0, explanation: "The group argued about tasks and the chart stayed blank." },
        { prompt: "How did they solve the missing-glue problem?", choices: ["Nessa suggested paper tabs", "They canceled the presentation", "Amir bought a new chart", "Carlo used a moon-shaped box"], answer: 0, explanation: "Nessa's paper tabs held the moon shapes in place." },
        { prompt: "What helped the project succeed?", choices: ["Sharing tasks and combining everyone's skills", "One student doing all the work", "Making a perfect model immediately", "Avoiding check-ins"], answer: 0, explanation: "Each student took a role and worked together to solve problems." }
      ]
    }
  ];

  const root = document.getElementById("app-root");
  const topbarPlayer = document.getElementById("topbar-player");
  const state = loadDatabase();
  let game = null;
  let activeTimer = null;
  let toastTimer = null;
  let groupResult = "";
  let questChoice = "";
  let toastNode;
  let audioContext = null;
  let masterGain = null;
  let effectsGain = null;
  let musicGain = null;
  let musicTimer = null;
  let musicScene = "";
  let musicStep = 0;
  let audioUnavailable = false;
  let confettiTimer = null;
  let screenPulseTimer = null;
  let answerSubmissionInProgress = false;
  let deferredAnswerCoinReward = 0;
  let queuedCoinSoundAmount = 0;
  let answerCoinSoundTimer = null;
  let lastCelebrationMessage = "";
  const soundCooldowns = new Map();

  const MUSIC_PATTERNS = {
    menu: [196, 294, 392, 294],
    explore: [261.63, 329.63, 392, 329.63],
    quiz: [220, 329.63, 293.66, 329.63],
    battle: [196, 246.94, 293.66, 369.99],
    victory: [392, 493.88, 587.33, 783.99],
    defeat: [220, 196, 164.81, 196]
  };

  function initializeAudio() {
    if (audioContext || audioUnavailable) return Boolean(audioContext);
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      audioUnavailable = true;
      return false;
    }
    try {
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      effectsGain = audioContext.createGain();
      musicGain = audioContext.createGain();
      effectsGain.connect(masterGain);
      musicGain.connect(masterGain);
      masterGain.connect(audioContext.destination);
      applyAudioLevels();
      return true;
    } catch (error) {
      audioUnavailable = true;
      console.warn("QUESTAR audio is unavailable in this browser.", error);
      return false;
    }
  }

  function applyAudioLevels() {
    if (!audioContext || !masterGain || !effectsGain || !musicGain) return;
    const settings = currentProfile()?.settings || DEFAULT_SETTINGS;
    const now = audioContext.currentTime;
    masterGain.gain.setTargetAtTime(settings.masterVolume, now, .04);
    effectsGain.gain.setTargetAtTime(settings.soundEffects ? settings.effectsVolume : 0, now, .04);
    musicGain.gain.setTargetAtTime(settings.backgroundMusic ? settings.musicVolume : 0, now, .08);
    if (settings.backgroundMusic) startMusicLoop();
    else stopMusicLoop(false);
  }

  function unlockAudio() {
    if (!initializeAudio()) return;
    const ready = () => {
      applyAudioLevels();
      setMusicScene(screen);
    };
    if (audioContext.state === "suspended") audioContext.resume().then(ready).catch(() => {});
    else ready();
  }

  function scheduleTone(frequency, delay, duration, volume, wave = "sine", bus = effectsGain, endFrequency = frequency) {
    if (!audioContext || !bus) return;
    const start = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency !== frequency) oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), start + duration);
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.linearRampToValueAtTime(volume, start + Math.min(.025, duration / 3));
    envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(bus);
    oscillator.start(start);
    oscillator.stop(start + duration + .02);
  }

  function playSound(name, amount = 0) {
    if (!initializeAudio()) return;
    const settings = currentProfile()?.settings || DEFAULT_SETTINGS;
    if (!settings.soundEffects) return;
    if (audioContext.state === "suspended") {
      audioContext.resume().then(() => playSound(name, amount)).catch(() => {});
      return;
    }
    if (audioContext.state !== "running") return;
    const now = audioContext.currentTime;
    if (now - (soundCooldowns.get(name) || 0) < .09) return;
    soundCooldowns.set(name, now);
    const sequence = {
      select: [[660, 0, .055, .07, "sine"]],
      confirm: [[440, 0, .1, .08, "triangle"], [660, .06, .12, .07, "sine"]],
      correct: [[130.81, 0, .14, .09, "triangle", 98], [523.25, .035, .17, .1, "sine"], [659.25, .11, .19, .1, "triangle"], [783.99, .19, .26, .11, "sine"], [1046.5, .31, .23, .07, "sine"]],
      combo: [[392, 0, .13, .08, "triangle"], [523.25, .075, .16, .1, "sine"], [783.99, .16, .24, .1, "triangle"]],
      epic: [[261.63, 0, .16, .08, "triangle"], [523.25, .09, .18, .1, "sine"], [659.25, .18, .2, .11, "triangle"], [987.77, .3, .32, .12, "sine"]],
      legendary: [[196, 0, .16, .09, "triangle", 146.83], [523.25, .09, .18, .1, "sine"], [659.25, .18, .2, .1, "triangle"], [783.99, .29, .22, .12, "sine"], [1046.5, .4, .38, .13, "triangle"]],
      incorrect: [[196, 0, .2, .08, "triangle", 138.59], [146.83, .06, .24, .07, "sine", 110]],
      next: [[392, 0, .11, .065, "sine"], [523.25, .07, .14, .065, "triangle"]],
      quest: [[392, 0, .21, .1, "triangle"], [523.25, .12, .23, .1, "sine"], [659.25, .24, .31, .11, "sine"]],
      battle: [[110, 0, .22, .1, "triangle", 73.42], [220, .12, .18, .07, "sine"]],
      victory: [[392, 0, .25, .12, "triangle"], [523.25, .1, .27, .13, "sine"], [659.25, .2, .3, .14, "triangle"], [783.99, .31, .48, .15, "sine"]],
      defeat: [[220, 0, .3, .09, "triangle", 164.81], [164.81, .14, .4, .08, "sine", 110]],
      achievement: [[523.25, 0, .16, .11, "sine"], [659.25, .1, .17, .11, "triangle"], [783.99, .2, .2, .12, "sine"], [1046.5, .31, .42, .13, "triangle"]]
    }[name];
    if (name === "coin") {
      const notes = amount >= 20 ? [783.99, 987.77, 1174.66, 1567.98] : [987.77, 1318.51, 1567.98];
      notes.forEach((note, index) => scheduleTone(note, index * .055, .23, .09, index % 2 ? "triangle" : "sine"));
      return;
    }
    sequence?.forEach(([frequency, delay, duration, volume, wave, endFrequency]) =>
      scheduleTone(frequency, delay, duration, volume, wave, effectsGain, endFrequency || frequency));
  }

  function stopMusicLoop(resetScene = true) {
    if (musicTimer) window.clearTimeout(musicTimer);
    musicTimer = null;
    if (resetScene) musicScene = "";
  }

  function setMusicScene(nextScreen) {
    if (!audioContext || audioContext.state !== "running") return;
    const scene = nextScreen === "battle" ? "battle"
      : nextScreen === "victory" || nextScreen === "completion" ? "victory"
        : nextScreen === "defeat" ? "defeat"
          : ["opening", "menu"].includes(nextScreen) ? "menu"
            : ["quest", "story-read", "stories"].includes(nextScreen) ? "explore" : "quiz";
    if (scene === musicScene) return;
    stopMusicLoop();
    musicScene = scene;
    musicStep = 0;
    applyAudioLevels();
  }

  function startMusicLoop() {
    if (!audioContext || audioContext.state !== "running" || musicTimer) return;
    const scene = musicScene || "menu";
    const pattern = MUSIC_PATTERNS[scene] || MUSIC_PATTERNS.menu;
    const note = pattern[musicStep % pattern.length];
    scheduleTone(note, 0, .72, .035, "sine", musicGain);
    scheduleTone(note * 1.5, .025, .64, .012, "triangle", musicGain);
    musicStep += 1;
    musicTimer = window.setTimeout(() => {
      musicTimer = null;
      startMusicLoop();
    }, 780);
  }

  function readAudioSettings(form) {
    const profile = currentProfile();
    if (!profile) return;
    const value = (name) => Number(form.elements.namedItem(name)?.value);
    profile.settings.soundEffects = form.elements.namedItem("soundEffects").checked;
    profile.settings.backgroundMusic = form.elements.namedItem("backgroundMusic").checked;
    profile.settings.masterVolume = Math.min(1, Math.max(0, value("masterVolume") / 100));
    profile.settings.effectsVolume = Math.min(1, Math.max(0, value("effectsVolume") / 100));
    profile.settings.musicVolume = Math.min(1, Math.max(0, value("musicVolume") / 100));
    applyAudioLevels();
  }

  if (state.currentId && state.profiles[state.currentId]) {
    game = state.profiles[state.currentId].activeGame || null;
  }
  let learningQuiz = currentProfile()?.learning?.activeQuiz || null;
  let learningView = learningQuiz ? "quiz" : "grades";
  let learningContext = {
    grade: currentProfile()?.learning?.selectedGrade || 7,
    mode: "basa",
    subject: "",
    difficulty: "easy",
    topicId: ""
  };
  if (learningQuiz) updateLearningContextFromQuiz(learningQuiz);
  let screen = game ? "battle" : learningQuiz ? "learning" : (currentProfile() ? "menu" : "opening");

  function loadDatabase() {
    const defaults = { currentId: "", profiles: {} };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.profiles || typeof parsed.profiles !== "object") return defaults;
      const profiles = {};
      Object.entries(parsed.profiles).forEach(([id, profile]) => {
        if (profile && typeof profile === "object" && profile.profile && typeof profile.profile.name === "string") {
          profiles[id] = normalizeProfile(profile);
        }
      });
      return { currentId: profiles[parsed.currentId] ? parsed.currentId : "", profiles };
    } catch (error) {
      console.warn("QUESTAR could not read saved progress; starting with a fresh local profile.", error);
      return defaults;
    }
  }

  function normalizeProfile(saved) {
    const fresh = createProfileData(saved.profile.name, saved.profile.avatar, saved.profile.grade, saved.profile.difficulty);
    const validArray = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
    return {
      ...fresh,
      ...saved,
      profile: { ...fresh.profile, ...saved.profile },
      coins: Number.isFinite(saved.coins) && saved.coins >= 0 ? Math.floor(saved.coins) : 0,
      settings: { ...DEFAULT_SETTINGS, ...(saved.settings || {}), rewards: { ...DEFAULT_SETTINGS.rewards, ...((saved.settings || {}).rewards || {}) } },
      completedStories: validArray(saved.completedStories),
      completedMath: validArray(saved.completedMath),
      completedQuests: validArray(saved.completedQuests),
      defeatedMonsters: validArray(saved.defeatedMonsters),
      defeatedMonsters: validArray(saved.defeatedMonsters),
      achievements: validArray(saved.achievements),
      claimedRewards: validArray(saved.claimedRewards),
      learning: normalizeLearning(saved.learning, saved.profile.grade),
      totalCorrect: nonNegativeInt(saved.totalCorrect),
      basaCorrect: nonNegativeInt(saved.basaCorrect),
      mathCorrect: nonNegativeInt(saved.mathCorrect),
      totalAnswers: nonNegativeInt(saved.totalAnswers),
      currentStreak: nonNegativeInt(saved.currentStreak),
      bestStreak: nonNegativeInt(saved.bestStreak),
      bestScore: nonNegativeInt(saved.bestScore),
      score: nonNegativeInt(saved.score),
      activeGame: isValidSavedGame(saved.activeGame) ? saved.activeGame : null
    };
  }

  function isValidSavedGame(value) {
    return Boolean(value && ["basa", "math"].includes(value.mode) && Array.isArray(value.questions) && Number.isInteger(value.questionIndex) && value.questionIndex >= 0 && value.questionIndex < value.questions.length);
  }

  function nonNegativeInt(value) {
    return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  }

  function normalizeLearning(saved, profileGrade) {
    const gradeFromProfile = Number(String(profileGrade || "").match(/\d+/)?.[0]);
    const selectedGrade = Number(saved?.selectedGrade);
    const grade = [7, 8, 9, 10, 11, 12].includes(selectedGrade)
      ? selectedGrade
      : [7, 8, 9, 10, 11, 12].includes(gradeFromProfile) ? gradeFromProfile : 7;
    return {
      selectedGrade: grade,
      xp: nonNegativeInt(saved?.xp),
      reviewed: Array.isArray(saved?.reviewed) ? saved.reviewed.filter((item) => typeof item === "string") : [],
      completedReviewers: Array.isArray(saved?.completedReviewers) ? saved.completedReviewers.filter((item) => typeof item === "string") : [],
      progress: saved?.progress && typeof saved.progress === "object" && !Array.isArray(saved.progress) ? saved.progress : {},
      activeQuiz: isValidLearningQuiz(saved?.activeQuiz) ? saved.activeQuiz : null,
      lastResult: saved?.lastResult && typeof saved.lastResult === "object" ? saved.lastResult : null
    };
  }

  function isValidLearningQuiz(value) {
    return Boolean(value && [7, 8, 9, 10, 11, 12].includes(value.grade)
      && ["basa", "bilang"].includes(value.mode)
      && ["easy", "medium", "hard"].includes(value.difficulty)
      && typeof value.topicId === "string"
      && Array.isArray(value.questions) && value.questions.length > 0
      && Number.isInteger(value.questionIndex) && value.questionIndex >= 0 && value.questionIndex < value.questions.length
      && value.questions.every((item) => item && Array.isArray(item.choices) && item.choices.length === 4 && item.choices.some((choice) => choice.id === item.correctId)));
  }

  function createProfileData(name, avatar, grade, difficulty) {
    return {
      profile: { name, avatar, grade, difficulty },
      coins: 0,
      learning: normalizeLearning(null, grade),
      settings: structuredCloneSafe(DEFAULT_SETTINGS),
      completedStories: [],
      completedMath: [],
      completedQuests: [],
      defeatedMonsters: [],
      achievements: [],
      claimedRewards: [],
      totalCorrect: 0,
      basaCorrect: 0,
      mathCorrect: 0,
      totalAnswers: 0,
      currentStreak: 0,
      bestStreak: 0,
      bestScore: 0,
      score: 0,
      activeGame: null
    };
  }

  function structuredCloneSafe(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function currentProfile() {
    return state.currentId ? state.profiles[state.currentId] : null;
  }

  function save() {
    const profile = currentProfile();
    if (profile) profile.activeGame = game && !game.terminal ? game : null;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("QUESTAR could not save local progress.", error);
      showToast("Progress could not be saved. Check this browser's storage settings.");
    }
    updateHeader();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function updateHeader() {
    const profile = currentProfile();
    topbarPlayer.innerHTML = profile
      ? `<span>${escapeHtml(profile.profile.avatar)} <strong>${escapeHtml(profile.profile.name)}</strong> · 🪙 ${profile.coins}</span>`
      : "";
    document.querySelectorAll(".quick-nav [data-action]").forEach((button) => {
      button.disabled = !profile;
      button.title = profile ? button.title : "Create or choose a local profile first";
    });
  }

  function showToast(message) {
    if (!toastNode) {
      toastNode = document.createElement("div");
      toastNode.className = "toast";
      toastNode.setAttribute("role", "status");
      document.body.append(toastNode);
    }
    toastNode.textContent = message;
    toastNode.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toastNode.hidden = true; }, 3200);
  }

  function go(nextScreen) {
    const previousScreen = screen;
    clearTimer();
    clearCelebrationEffects();
    screen = nextScreen;
    if (previousScreen !== nextScreen) {
      const screenSound = { quest: "quest", battle: "battle", victory: "victory", defeat: "defeat", completion: "quest" }[nextScreen];
      if (screenSound) playSound(screenSound);
    }
    render();
    root.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: currentProfile()?.settings.reducedMotion ? "auto" : "smooth" });
  }

  function setDifficulty(value) {
    const profile = currentProfile();
    if (!profile || !["easy", "hard", "ultra"].includes(value)) return;
    profile.profile.difficulty = value;
    save();
  }

  function difficultyName(value) {
    return ({ easy: "Grade 7–8 · Easy", hard: "Grade 9–10 · Hard", ultra: "Grade 11–12 · Ultra" })[value] || "Grade 7–8 · Easy";
  }

  function render() {
    updateHeader();
    document.documentElement.classList.toggle("large-text", Boolean(currentProfile()?.settings.largeText));
    const renderer = {
      opening: renderOpening,
      entry: renderEntry,
      "create-profile": renderCreateProfile,
      menu: renderMenu,
      "mode-select": renderModeSelect,
      difficulty: renderDifficulty,
      stories: renderStories,
      "story-read": renderStoryRead,
      quest: renderQuest,
      categories: renderCategories,
      battle: renderBattle,
      victory: renderVictory,
      defeat: renderDefeat,
      completion: renderCompletion,
      learning: renderLearningScreen,
      dashboard: renderDashboard,
      profile: renderProfile,
      achievements: renderAchievements,
      settings: renderSettings,
      leaderboard: renderLeaderboard,
      barkada: renderBarkada,
      "group-result": renderGroupResult
    }[screen] || renderOpening;
    const settings = currentProfile()?.settings;
    document.documentElement.classList.toggle("no-animations", Boolean(settings && (!settings.animations || settings.reducedMotion)));
    root.innerHTML = renderer();
    setMusicScene(screen);
    if (screen === "battle") startTimer();
  }

  function renderOpening() {
    const p = currentProfile();
    return `<section class="screen hero">
      <div class="hero-content">
        <div class="hero-emblem" aria-hidden="true">✦</div>
        <div class="eyebrow">A Filipino learning adventure</div>
        <h1>QUESTAR</h1>
        <p class="hero-subtitle">Follow the lantern through stories, solve the riddles of the realm, and discover that every brave answer moves you forward.</p>
        <div class="adventurer" aria-hidden="true"><span class="cloak"></span><span class="hood"></span><span class="lantern">🏮</span></div>
        <div class="actions">
          <button class="btn btn-primary" type="button" data-action="${p ? "resume" : "entry"}">${p ? "CONTINUE QUEST" : "START QUEST"} <span aria-hidden="true">→</span></button>
          ${p ? `<button class="btn" type="button" data-action="entry">Switch local profile</button>` : ""}
        </div>
        <p class="small muted" style="margin-top:16px">No account or internet required. Your progress is saved only in this browser.</p>
      </div>
    </section>
    <section class="panel panel-pad center" aria-labelledby="why-questar">
      <div class="eyebrow">Why this adventure exists</div>
      <h2 id="why-questar">Learning, without the fear of getting stuck</h2>
      <p class="muted">Project-provided research figures (not independently verified here): 62.4% of students struggle with long reading passages; 70.40% experience mind-blanking during learning or assessment; 65.6% experience anxiety. BASA offers short original stories, gentle feedback, and time to try again.</p>
    </section>`;
  }

  function renderEntry() {
    const profileEntries = Object.entries(state.profiles);
    return `<section class="screen panel panel-pad">
      <div class="eyebrow">Choose your path</div><h1 class="serif">Enter the Realm</h1>
      <p class="muted">Choose a saved local profile or enter as a guest. These are browser-local profiles, not secure accounts.</p>
      ${profileEntries.length ? `<h2 class="serif">Saved on this browser</h2><div class="grid grid-two">${profileEntries.map(([id, item]) =>
        `<button class="card tile" type="button" data-action="select-profile" data-id="${escapeHtml(id)}"><span class="card-icon">${escapeHtml(item.profile.avatar)}</span><h3>${escapeHtml(item.profile.name)}</h3><p>${escapeHtml(difficultyName(item.profile.difficulty))} · 🪙 ${item.coins} coins</p></button>`
      ).join("")}</div>` : ""}
      <div class="grid grid-two" style="margin-top:18px">
        <button class="card tile" type="button" data-action="new-profile"><span class="card-icon">🧭</span><h3>Create a local profile</h3><p>Choose a nickname, avatar, grade level, and preferred challenge.</p></button>
        <button class="card tile" type="button" data-action="guest"><span class="card-icon">🏕️</span><h3>Guest Login — No Internet</h3><p>Play both modes offline. Progress is saved locally as “Guest”.</p></button>
      </div>
      <div class="notice warm" style="margin-top:20px">No passwords are collected or stored. Local profiles do not verify identity, provide account recovery, or sync across devices.</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="opening">Back</button></div>
    </section>`;
  }

  function renderCreateProfile() {
    return `<section class="screen panel panel-pad">
      <div class="eyebrow">A profile for this browser</div><h1 class="serif">Create Your Adventurer</h1>
      <form id="profile-form" class="stack">
        <div class="field"><label for="profile-name">Nickname</label><input id="profile-name" name="name" maxlength="24" minlength="1" autocomplete="nickname" required placeholder="e.g. Moon Scout"></div>
        <div class="field"><span class="field-help">Choose an avatar</span><div class="avatar-picker" role="group" aria-label="Choose an avatar">        ${AVATARS.map((avatar, index) => `<button class="avatar-option" type="button" data-action="avatar" data-avatar="${avatar}" aria-label="Avatar ${index + 1}" aria-pressed="${selectedAvatarForForm === avatar}">${avatar}</button>`).join("")}</div></div>
        <div class="field-grid">
          <div class="field"><label for="profile-grade">Grade level</label><select id="profile-grade" name="grade"><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select></div>
          <div class="field"><label for="profile-difficulty">Preferred challenge</label><select id="profile-difficulty" name="difficulty"><option value="easy">Grade 7–8 · Easy</option><option value="hard">Grade 9–10 · Hard</option><option value="ultra">Grade 11–12 · Ultra</option></select></div>
        </div>
        <p class="field-help">Use a nickname rather than sensitive personal information. This is not a secure account.</p>
        <div class="actions"><button class="btn btn-quiet" type="button" data-action="entry">Back</button><button class="btn btn-primary" type="submit">Create profile</button></div>
      </form>
    </section>`;
  }

  function renderMenu() {
    const p = currentProfile();
    if (!p) return renderOpening();
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">Welcome back, ${escapeHtml(p.profile.name)}</div><h1 class="serif">The Realm Awaits</h1></div><span class="badge">🪙 ${p.coins} shared coins</span></div>
      ${game ? `<div class="notice warm row spread"><span>Your ${game.mode === "basa" ? "BASA" : "MATH"} battle is saved and ready to resume.</span><button class="btn btn-small btn-primary" type="button" data-action="resume-battle">Resume battle</button></div>` : ""}
      <div class="grid grid-two" style="margin-top:18px">
        <button class="card tile" type="button" data-action="quest"><span class="card-icon">🕯️</span><h3>Enter the Story Quest</h3><p>Make choices in the old school and uncover a clue before your challenge.</p></button>
        <button class="card tile" type="button" data-action="learning-paths"><span class="card-icon">🎓</span><h3>Grade Learning Paths</h3><p>Study grade-specific BASA and BILANG lessons, quizzes, and progress for Grades 7–12.</p></button>
        <button class="card tile" type="button" data-action="mode-select"><span class="card-icon">🗺️</span><h3>Choose a Learning Mode</h3><p>Play a short reading adventure or a mathematics monster battle.</p></button>
        <button class="card tile" type="button" data-action="dashboard"><span class="card-icon">📜</span><h3>Progress Dashboard</h3><p>Review your learning journey, accuracy, scores, and streaks.</p></button>
        <button class="card tile" type="button" data-action="profile"><span class="card-icon">🧑‍🚀</span><h3>Adventurer Profile</h3><p>See your grade, shared wallet, and achievements.</p></button>
        <button class="card tile" type="button" data-action="achievements"><span class="card-icon">🏅</span><h3>Achievements</h3><p>Celebrate milestones earned through practice.</p></button>
        <button class="card tile" type="button" data-action="leaderboard"><span class="card-icon">🏆</span><h3>Leaderboard & Barkada</h3><p>Explore clearly labeled offline sample rankings and a local group challenge.</p></button>
      </div>
      <div class="actions"><button class="btn" type="button" data-action="settings">⚙ Settings</button><button class="btn btn-quiet" type="button" data-action="entry">Switch profile</button></div>
    </section>`;
  }

  function learningCatalog() {
    if (!window.QUESTAR_LEARNING) throw new Error("QUESTAR learning content did not load.");
    return window.QUESTAR_LEARNING;
  }

  function learningData() {
    return currentProfile().learning;
  }

  function learningProgressKey(grade, mode, difficulty, topicId) {
    return `${grade}:${mode}:${difficulty}:${topicId}`;
  }

  function learningReviewKey(grade, mode, difficulty, topicId) {
    return learningProgressKey(grade, mode, difficulty, topicId);
  }

  function getLearningTopic(grade = learningContext.grade, mode = learningContext.mode, topicId = learningContext.topicId) {
    return learningCatalog().getTopic(grade, mode, topicId);
  }

  function learningTopicStats(grade, mode, topicId) {
    const records = learningCatalog().difficulties.map((difficulty) =>
      learningData().progress[learningProgressKey(grade, mode, difficulty, topicId)] || null);
    const answers = records.reduce((sum, record) => sum + (record?.answers || 0), 0);
    const correct = records.reduce((sum, record) => sum + (record?.correct || 0), 0);
    const accuracy = answers ? Math.round(correct / answers * 100) : 0;
    const mastered = records.every((record) => record?.completed && record.bestAccuracy >= 80);
    return { records, answers, correct, accuracy, mastered };
  }

  function learningTopicStatus(grade, mode, topicId) {
    const stats = learningTopicStats(grade, mode, topicId);
    if (stats.mastered) return "Mastered";
    if (stats.answers >= 3 && stats.accuracy < 60) return "Needs practice";
    if (stats.answers) return "In progress";
    return "Not started";
  }

  function learningRecommendation(grade) {
    const topics = learningCatalog().catalog.filter((topic) => topic.grade === grade);
    for (const topic of topics) {
      const stats = learningTopicStats(grade, topic.mode, topic.id);
      if (stats.answers >= 3 && stats.accuracy < 60) {
        return { topic, difficulty: "easy", reason: "Recent accuracy suggests reviewing the basics first." };
      }
    }
    for (const topic of topics) {
      const stats = learningTopicStats(grade, topic.mode, topic.id);
      if (!stats.answers) return { topic, difficulty: "easy", reason: "Start with a short lesson and guided practice." };
      if (!stats.mastered && stats.accuracy >= 80) {
        const nextDifficulty = stats.records.findIndex((record) => !record?.completed || record.bestAccuracy < 80);
        const difficulty = learningCatalog().difficulties[Math.max(0, nextDifficulty)];
        return { topic, difficulty, reason: "Your recent work is strong; try the next level of challenge." };
      }
    }
    return { topic: topics[0], difficulty: "medium", reason: "Keep practicing a different skill to build a balanced grade profile." };
  }

  function learningGradeSummary(grade) {
    const prefix = `${grade}:`;
    const records = Object.entries(learningData().progress)
      .filter(([key]) => key.startsWith(prefix))
      .map(([, record]) => record);
    const answers = records.reduce((sum, record) => sum + (record.answers || 0), 0);
    const correct = records.reduce((sum, record) => sum + (record.correct || 0), 0);
    return {
      answers,
      correct,
      accuracy: answers ? Math.round(correct / answers * 100) : 0,
      quizzes: records.reduce((sum, record) => sum + (record.attempts || 0), 0),
      completed: records.filter((record) => record.completed).length,
      reviewers: learningData().completedReviewers.filter((key) => key.startsWith(prefix)).length
    };
  }

  function renderLearningScreen() {
    if (!currentProfile()) return renderEntry();
    if (!learningCatalog()) return renderMenu();
    if (learningView === "grades") return renderLearningGrades();
    if (learningView === "dashboard") return renderLearningDashboard();
    if (learningView === "progress") return renderLearningProgress();
    if (learningView === "subjects") return renderLearningSubjects();
    if (learningView === "difficulty") return renderLearningDifficulty();
    if (learningView === "topics") return renderLearningTopics();
    if (learningView === "lesson") return renderLearningLesson();
    if (learningView === "quiz") return renderLearningQuiz();
    if (learningView === "results") return renderLearningResults();
    return renderLearningGrades();
  }

  function renderLearningGrades() {
    const catalog = learningCatalog();
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">Choose your learning realm</div><h1 class="serif">Select Your Grade</h1></div><span class="badge">🪙 ${currentProfile().coins}</span></div>
      <p class="muted">Each grade keeps its own BASA, BILANG, lesson, quiz, and mastery records.</p>
      ${learningQuiz ? `<div class="notice warm row spread"><span>Grade ${learningQuiz.grade} ${learningQuiz.mode.toUpperCase()} quiz in progress.</span><button class="btn btn-small btn-primary" type="button" data-action="learning-resume-quiz">Resume quiz</button></div>` : ""}
      <div class="grid grid-two learning-grade-grid">${catalog.grades.map((grade) => {
        const summary = learningGradeSummary(grade);
        const selected = learningData().selectedGrade === grade;
        return `<button class="card tile learning-grade-card" type="button" data-action="learning-select-grade" data-grade="${grade}" aria-pressed="${selected}">
          <span class="card-icon">📘</span><h2>Grade ${grade}</h2><p>${selected ? "Current learning grade" : "Separate saved learning path"}</p>
          <span class="badge">${summary.accuracy}% accuracy · ${summary.quizzes} quizzes</span>
        </button>`;
      }).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  function renderLearningDashboard() {
    const grade = learningData().selectedGrade;
    const summary = learningGradeSummary(grade);
    const topics = learningCatalog().catalog.filter((topic) => topic.grade === grade);
    const recommendation = learningRecommendation(grade);
    const strong = topics.filter((topic) => {
      const stats = learningTopicStats(grade, topic.mode, topic.id);
      return stats.answers >= 3 && stats.accuracy >= 80;
    });
    const weak = topics.filter((topic) => {
      const stats = learningTopicStats(grade, topic.mode, topic.id);
      return stats.answers >= 3 && stats.accuracy < 60;
    });
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">Personal learning dashboard</div><h1 class="serif">Grade ${grade} Learning Path</h1></div><span class="badge">🪙 ${currentProfile().coins} · ✨ ${learningData().xp} XP</span></div>
      <div class="stats-strip">
        <div class="stat-card"><strong>${summary.accuracy}%</strong><span>Grade ${grade} accuracy</span></div>
        <div class="stat-card"><strong>${summary.quizzes}</strong><span>Quiz attempts</span></div>
        <div class="stat-card"><strong>${summary.completed}</strong><span>Topic difficulty levels completed</span></div>
      </div>
      ${learningQuiz ? `<div class="notice warm row spread" style="margin-top:16px"><span>Your ${learningQuiz.difficulty} ${learningQuiz.mode.toUpperCase()} quiz is saved.</span><button class="btn btn-small btn-primary" type="button" data-action="learning-resume-quiz">Resume quiz</button></div>` : ""}
      <div class="grid grid-two learning-mode-grid">
        ${[
          ["basa", "📖", "BASA Mode", "Reading, literacy, interpretation, and evidence."],
          ["bilang", "🔢", "BILANG Mode", "Grade-specific mathematics, reasoning, and applications."]
        ].map(([mode, icon, title, description]) => `<article class="card learning-mode-card">
          <span class="card-icon">${icon}</span><h2>${title}</h2><p>${description}</p>
          <div class="row learning-level-links">${learningCatalog().difficulties.map((difficulty) => `<button class="btn btn-small" type="button" data-action="learning-choose-mode-level" data-mode="${mode}" data-difficulty="${difficulty}">${learningCatalog().levelInfo[difficulty].label}</button>`).join("")}</div>
          <button class="btn btn-primary" type="button" data-action="learning-pick-mode" data-mode="${mode}">Choose ${title} topics</button>
        </article>`).join("")}
      </div>
      <section class="panel panel-pad learning-recommendation"><div class="eyebrow">Recommended next</div><h2>${escapeHtml(recommendation.topic.title)}</h2><p>${escapeHtml(recommendation.reason)} Recommended difficulty: <strong>${learningCatalog().levelInfo[recommendation.difficulty].label}</strong>.</p>
        <button class="btn btn-primary" type="button" data-action="learning-open-recommendation" data-mode="${recommendation.topic.mode}" data-topic="${recommendation.topic.id}" data-subject="${escapeHtml(recommendation.topic.subject || "")}" data-difficulty="${recommendation.difficulty}">Review recommended lesson</button>
      </section>
      <section class="panel panel-pad" style="margin-top:16px"><h2 class="serif">Skill snapshot</h2><div class="grid grid-two">
        <div><h3>Strong topics</h3>${strong.length ? strong.map((topic) => `<p class="small learning-skill-row"><span>${escapeHtml(topic.title)}</span><strong>${learningTopicStats(grade, topic.mode, topic.id).accuracy}%</strong></p>`).join("") : `<p class="muted small">Keep practicing to identify your strongest topics.</p>`}</div>
        <div><h3>Topics to practice</h3>${weak.length ? weak.map((topic) => `<p class="small learning-skill-row"><span>${escapeHtml(topic.title)}</span><strong>${learningTopicStats(grade, topic.mode, topic.id).accuracy}%</strong></p>`).join("") : `<p class="muted small">No topic is currently flagged for extra practice.</p>`}</div>
      </div></section>
      <div class="actions"><button class="btn" type="button" data-action="learning-progress">View grade progress</button><button class="btn btn-quiet" type="button" data-action="learning-grades">Switch grade</button><button class="btn btn-quiet" type="button" data-action="menu">Main menu</button></div>
    </section>`;
  }

  function renderLearningProgress() {
    const grade = learningData().selectedGrade;
    const topics = learningCatalog().catalog.filter((topic) => topic.grade === grade);
    return `<section class="screen"><div class="eyebrow">Saved separately for Grade ${grade}</div><h1 class="serif">Grade Progress</h1>
      <p class="muted">Accuracy, topic status, reviewer completion, and quiz attempts are tracked independently for each mode and difficulty.</p>
      <div class="grid learning-progress-grid">${topics.map((topic) => {
        const stats = learningTopicStats(grade, topic.mode, topic.id);
        const rows = learningCatalog().difficulties.map((difficulty) => {
          const key = learningProgressKey(grade, topic.mode, difficulty, topic.id);
          const record = learningData().progress[key];
          return `<div class="learning-progress-level"><span>${learningCatalog().levelInfo[difficulty].label}</span><span>${record?.completed ? `${record.bestAccuracy || 0}% best` : "Not completed"}</span><span>${record?.attempts || 0} attempts</span><span>${learningData().completedReviewers.includes(key) ? "Reviewer ✓" : "Reviewer not completed"}</span></div>`;
        }).join("");
        return `<article class="card learning-progress-card"><div class="row spread"><h2>${escapeHtml(topic.title)}</h2><span class="badge">${topic.mode.toUpperCase()}${topic.subject ? ` · ${escapeHtml(topic.subject)}` : ""}</span></div>
          <p>${learningTopicStatus(grade, topic.mode, topic.id)} · ${stats.answers ? `${stats.accuracy}% overall (${stats.correct}/${stats.answers})` : "No answers yet"}</p>${rows}</article>`;
      }).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="learning-dashboard">Back to grade dashboard</button></div>
    </section>`;
  }

  function renderLearningSubjects() {
    const subjects = learningCatalog().getSubjects(learningContext.grade);
    return `<section class="screen"><div class="eyebrow">Grade ${learningContext.grade} · BILANG Mode</div><h1 class="serif">Choose a Subject</h1>
      <p class="muted">Grade 12 BILANG separates Chemistry and Physics into their own learning paths.</p>
      <div class="grid grid-two">${subjects.map((subject) => `<button class="card tile" type="button" data-action="learning-select-subject" data-subject="${escapeHtml(subject)}"><span class="card-icon">${subject === "Chemistry" ? "🧪" : "⚛️"}</span><h2>${escapeHtml(subject)}</h2><p>${subject === "Chemistry" ? "Gas relationships, formulas, and unit conversions." : "Measurement, units, and experimental data."}</p></button>`).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="learning-dashboard">Back to Grade ${learningContext.grade}</button></div>
    </section>`;
  }

  function renderLearningDifficulty() {
    const modeName = learningContext.mode === "basa" ? "BASA" : "BILANG";
    const descriptions = {
      easy: "Introductory ideas, guided examples, direct questions, and useful hints.",
      medium: "More connections, interpretation, and multi-step application.",
      hard: "Grade-level mastery, deeper reasoning, unfamiliar applications, and minimal guidance."
    };
    return `<section class="screen"><div class="eyebrow">Grade ${learningContext.grade} · ${modeName}${learningContext.subject ? ` · ${escapeHtml(learningContext.subject)}` : ""}</div><h1 class="serif">Choose a Difficulty</h1>
      <p class="muted">Difficulty changes the reviewer examples and the work required by the quiz.</p>
      <div class="grid grid-three">${learningCatalog().difficulties.map((difficulty) => `<button class="card tile learning-level-card" type="button" data-action="learning-select-difficulty" data-difficulty="${difficulty}">
        <span class="badge">${learningCatalog().levelInfo[difficulty].reward} coins per first-correct question</span><h2>${learningCatalog().levelInfo[difficulty].label} Mode</h2><p>${descriptions[difficulty]}</p><p class="small muted">${learningCatalog().levelInfo[difficulty].guide}</p>
      </button>`).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="learning-dashboard">Back to Grade ${learningContext.grade}</button></div>
    </section>`;
  }

  function renderLearningTopics() {
    const topics = learningCatalog().getTopics(learningContext.grade, learningContext.mode, learningContext.subject);
    const modeName = learningContext.mode === "basa" ? "BASA" : "BILANG";
    if (!topics.length) return `<section class="screen"><h1 class="serif">No topics available</h1><p class="muted">Choose another learning path.</p><button class="btn btn-quiet" type="button" data-action="learning-dashboard">Back</button></section>`;
    return `<section class="screen"><div class="eyebrow">Grade ${learningContext.grade} · ${modeName}${learningContext.subject ? ` · ${escapeHtml(learningContext.subject)}` : ""} · ${learningCatalog().levelInfo[learningContext.difficulty].label}</div><h1 class="serif">Choose a Topic</h1>
      <p class="muted">Every quiz opens with a topic reviewer. Reviewers and quiz progress are saved for this grade, mode, topic, and difficulty.</p>
      <div class="grid grid-two learning-topic-grid">${topics.map((topic) => {
        const stats = learningTopicStats(learningContext.grade, topic.mode, topic.id);
        const progressKey = learningProgressKey(learningContext.grade, topic.mode, learningContext.difficulty, topic.id);
        const record = learningData().progress[progressKey];
        const reviewed = learningData().completedReviewers.includes(progressKey);
        return `<button class="card tile learning-topic-card" type="button" data-action="learning-open-topic" data-topic="${topic.id}">
          <div class="row spread"><span class="card-icon">${topic.mode === "basa" ? "📖" : topic.subject === "Chemistry" ? "🧪" : topic.subject === "Physics" ? "⚛️" : "🔢"}</span><span class="badge">${learningTopicStatus(learningContext.grade, topic.mode, topic.id)}</span></div>
          <h2>${escapeHtml(topic.title)}</h2>${topic.subject ? `<p class="small gold">${escapeHtml(topic.subject)}</p>` : ""}
          <p>${escapeHtml(topic.skill || topic.lesson.intro)}</p>
          <p class="small muted">${escapeHtml(topic.topicList.join(" · "))}</p>
          <span class="badge">${reviewed ? "✓ Reviewer completed" : "Reviewer available"} · ${record?.attempts || 0} ${record?.attempts === 1 ? "quiz" : "quizzes"} · ${stats.answers ? `${stats.accuracy}% accuracy` : "Not attempted"}</span>
        </button>`;
      }).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="learning-back-difficulty">Back to difficulties</button><button class="btn btn-quiet" type="button" data-action="learning-dashboard">Grade dashboard</button></div>
    </section>`;
  }

  function renderLearningLesson() {
    const topic = getLearningTopic();
    if (!topic) return `<section class="screen"><h1 class="serif">Lesson unavailable</h1><button class="btn btn-quiet" type="button" data-action="learning-topics">Back to topics</button></section>`;
    const lesson = learningCatalog().getLesson(topic, learningContext.difficulty);
    const key = learningReviewKey(learningContext.grade, learningContext.mode, learningContext.difficulty, topic.id);
    const completed = learningData().completedReviewers.includes(key);
    const passage = learningCatalog().getReadingPassage(topic, learningContext.difficulty);
    return `<section class="screen learning-lesson">
      <div class="eyebrow">Grade ${lesson.grade} · ${lesson.mode.toUpperCase()}${lesson.subject ? ` · ${escapeHtml(lesson.subject)}` : ""} · ${escapeHtml(lesson.difficulty)} reviewer</div>
      <h1 class="serif">${escapeHtml(lesson.title)}</h1>
      <p class="muted">Use this reviewer before beginning the topic quiz. ${escapeHtml(lesson.guidance)}</p>
      ${passage ? `<section class="panel panel-pad learning-passage"><h2 class="serif">Reading Passage</h2><p class="story-text">${escapeHtml(passage)}</p><p class="small muted">As you read, underline the detail that best supports each conclusion.</p></section>` : ""}
      <section class="panel panel-pad"><h2 class="serif">Learning objectives</h2><ul>${lesson.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        <h2 class="serif">Introduction</h2><p>${escapeHtml(lesson.introduction)}</p>
        <h2 class="serif">Key ideas and rules</h2><p>${escapeHtml(lesson.explanation)}</p>
        <h3>Key terms</h3><dl class="learning-terms">${lesson.keyTerms.map(([term, definition]) => `<div><dt>${escapeHtml(term)}</dt><dd>${escapeHtml(definition)}</dd></div>`).join("")}</dl>
        <h3>Worked example</h3><p class="notice warm">${escapeHtml(lesson.example)}</p>
        <h3>Real-life use</h3><p>${escapeHtml(lesson.realLife)}</p>
        <h3>Common mistakes to avoid</h3><ul>${lesson.commonMistakes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        <h3>Quick recap</h3><p>${escapeHtml(lesson.recap)}</p>
        <details class="learning-hint"><summary>Study hint</summary><p>${escapeHtml(lesson.hint)}</p></details>
      </section>
      <section class="panel panel-pad learning-practice"><h2 class="serif">Try before the quiz</h2>${topic.mode === "basa"
        ? `<p>In the passage, point to one detail that supports a conclusion. Ask whether it is directly stated or inferred.</p>`
        : `<p>${escapeHtml(lesson.example)} Explain why the rule fits before calculating.</p>`}</section>
      <div class="actions"><button class="btn btn-primary" type="button" data-action="learning-begin-quiz">Begin ${escapeHtml(lesson.difficulty)} quiz →</button>
        <button class="btn" type="button" data-action="learning-mark-review">${completed ? "Reviewer completed ✓" : "Mark reviewer complete"}</button>
        <button class="btn btn-quiet" type="button" data-action="learning-topics">Back to topics</button></div>
    </section>`;
  }

  function renderLearningQuiz() {
    const quiz = learningQuiz;
    if (!quiz) return `<section class="screen"><h1 class="serif">No saved quiz</h1><button class="btn btn-primary" type="button" data-action="learning-dashboard">Return to dashboard</button></section>`;
    const topic = learningCatalog().getTopic(quiz.grade, quiz.mode, quiz.topicId);
    if (!topic) return `<section class="screen"><h1 class="serif">Quiz unavailable</h1><button class="btn btn-primary" type="button" data-action="learning-dashboard">Return to dashboard</button></section>`;
    const question = quiz.questions[quiz.questionIndex];
    const passage = learningCatalog().getReadingPassage(topic, quiz.difficulty);
    return `<section class="screen learning-quiz">
      <div class="row spread"><div><div class="eyebrow">Grade ${quiz.grade} · ${quiz.mode.toUpperCase()} · ${learningCatalog().levelInfo[quiz.difficulty].label}${topic.subject ? ` · ${escapeHtml(topic.subject)}` : ""}</div><h1 class="serif">${escapeHtml(topic.title)}</h1></div>
        <span class="badge">Question ${quiz.questionIndex + 1} / ${quiz.questions.length}</span></div>
      <div class="row learning-quiz-meta"><span class="badge">🪙 ${currentProfile().coins}</span><span class="badge">✨ ${learningData().xp} XP</span><span class="badge">🔥 Streak ${currentProfile().currentStreak}</span></div>
      ${passage ? `<details class="panel panel-pad learning-passage"><summary class="gold">Reopen the reading passage</summary><p class="story-text">${escapeHtml(passage)}</p></details>` : ""}
      <article class="panel panel-pad learning-question"><p class="small muted">${escapeHtml(question.skill || `Question ${quiz.questionIndex + 1}`)}</p><h2>${escapeHtml(question.prompt)}</h2>
        <div class="choice-grid" role="group" aria-label="Answer choices">${question.choices.map((choice) => {
          const stateClass = question.submitted && choice.id === question.correctId ? " correct"
            : question.submitted && choice.id === question.selectedId && !question.wasCorrect ? " incorrect" : "";
          return `<button class="choice-button${stateClass}" type="button" data-action="learning-select-answer" data-id="${escapeHtml(choice.id)}" aria-pressed="${question.selectedId === choice.id}" ${question.submitted ? "disabled" : ""}>${escapeHtml(choice.label)}</button>`;
        }).join("")}</div>
        ${question.submitted ? `<div class="feedback ${question.wasCorrect ? "notice" : "notice support"}" role="status"><strong>${question.wasCorrect ? "Correct!" : "Not quite!"}</strong> ${question.wasCorrect ? "Your reasoning is on track." : "Use the explanation to learn from this question."}</div><p class="learning-explanation">${escapeHtml(question.explanation)}</p>
          <div class="actions"><button class="btn btn-primary" type="button" data-action="learning-next-question">${quiz.questionIndex === quiz.questions.length - 1 ? "See quiz results →" : "Next question →"}</button></div>` :
          `<p class="small muted">${learningCatalog().levelInfo[quiz.difficulty].hint}</p><div class="actions"><button class="btn btn-primary" type="button" data-action="learning-submit-answer" ${question.selectedId ? "" : "disabled"}>Submit answer</button><button class="btn btn-quiet" type="button" data-action="learning-pause-quiz">Save & return to dashboard</button></div>`}
      </article>
    </section>`;
  }

  function renderLearningResults() {
    const result = learningData().lastResult;
    if (!result || !Array.isArray(result.questions)) return renderLearningDashboard();
    const topic = learningCatalog().getTopic(result.grade, result.mode, result.topicId);
    if (!topic) return renderLearningDashboard();
    const correct = result.questions.filter((question) => question.wasCorrect).length;
    const percent = Math.round(correct / result.questions.length * 100);
    const progressKey = learningProgressKey(result.grade, result.mode, result.difficulty, result.topicId);
    const record = learningData().progress[progressKey] || {};
    const missed = result.questions.filter((question) => !question.wasCorrect);
    return `<section class="screen learning-results center">
      <div class="hero-emblem" aria-hidden="true">✦</div><div class="eyebrow">Grade ${result.grade} · ${result.mode.toUpperCase()} · ${learningCatalog().levelInfo[result.difficulty].label}</div>
      <h1 class="serif">${percent >= 80 ? "Lantern Lit!" : "Practice Makes Progress"}</h1>
      <p class="muted">${escapeHtml(topic.title)} · ${correct}/${result.questions.length} correct</p>
      <div class="stats-strip">
        <div class="stat-card"><strong>${percent}%</strong><span>This quiz accuracy</span></div>
        <div class="stat-card"><strong>${record.bestAccuracy || percent}%</strong><span>Best topic accuracy</span></div>
        <div class="stat-card"><strong>+${result.coinsEarned || 0} 🪙</strong><span>Coins earned this quiz</span></div>
      </div>
      <div class="notice warm" style="margin-top:16px">You earned ${result.xpEarned || 0} XP. Overall wallet: ${currentProfile().coins} coins · ${learningData().xp} XP.</div>
      ${missed.length ? `<section class="panel panel-pad learning-review-missed"><h2 class="serif">Review questions to practice</h2>${missed.map((question) => `<article class="learning-missed-question"><h3>${escapeHtml(question.prompt)}</h3><p><strong>Answer:</strong> ${escapeHtml(question.correctAnswer)}</p><p>${escapeHtml(question.explanation)}</p></article>`).join("")}</section>` : `<p class="notice" style="margin-top:16px">Excellent work—you answered every question correctly.</p>`}
      <div class="actions"><button class="btn btn-primary" type="button" data-action="learning-retry">Try this topic again</button><button class="btn" type="button" data-action="learning-topics">Choose another topic</button><button class="btn" type="button" data-action="learning-dashboard">Grade dashboard</button></div>
    </section>`;
  }

  function updateLearningContextFromQuiz(quiz = learningQuiz) {
    if (!quiz) return;
    learningContext = { grade: quiz.grade, mode: quiz.mode, subject: quiz.subject || "", difficulty: quiz.difficulty, topicId: quiz.topicId };
  }

  function openLearningPath() {
    const savedQuiz = learningData().activeQuiz;
    learningQuiz = savedQuiz;
    learningView = savedQuiz ? "quiz" : "grades";
    if (savedQuiz) updateLearningContextFromQuiz(savedQuiz);
    else learningContext.grade = learningData().selectedGrade;
    screen = "learning";
    render();
  }

  function beginLearningQuiz() {
    const topic = getLearningTopic();
    if (!topic) return showToast("Choose an available topic before starting a quiz.");
    if (learningQuiz && !(learningQuiz.grade === learningContext.grade && learningQuiz.mode === learningContext.mode
      && learningQuiz.difficulty === learningContext.difficulty && learningQuiz.topicId === topic.id)) {
      if (!window.confirm("Replace your saved in-progress quiz? Its answers will not be kept.")) return;
    }
    if (learningQuiz && learningQuiz.grade === learningContext.grade && learningQuiz.mode === learningContext.mode
      && learningQuiz.difficulty === learningContext.difficulty && learningQuiz.topicId === topic.id) {
      learningView = "quiz";
      screen = "learning";
      render();
      return;
    }
    const questions = learningCatalog().buildQuestions(topic, learningContext.difficulty);
    if (!questions.length || questions.some((question) => question.choices.length !== 4
      || new Set(question.choices.map((choice) => choice.label)).size !== 4
      || !question.choices.some((choice) => choice.id === question.correctId))) {
      throw new Error(`The ${topic.title} quiz contains an invalid question.`);
    }
    learningQuiz = {
      grade: learningContext.grade,
      mode: learningContext.mode,
      subject: topic.subject || "",
      difficulty: learningContext.difficulty,
      topicId: topic.id,
      questions,
      questionIndex: 0,
      coinsEarned: 0,
      xpEarned: 0,
      correctCount: 0,
      startedAt: Date.now()
    };
    learningData().activeQuiz = learningQuiz;
    learningView = "quiz";
    screen = "learning";
    save();
    render();
  }

  function learningSubmitAnswer() {
    const quiz = learningQuiz;
    const question = quiz?.questions[quiz.questionIndex];
    if (!quiz || !question || question.submitted || !question.selectedId) return;
    const profile = currentProfile();
    const key = learningProgressKey(quiz.grade, quiz.mode, quiz.difficulty, quiz.topicId);
    const record = learningData().progress[key] || { attempts: 0, answers: 0, correct: 0, bestAccuracy: 0, lastAccuracy: 0, completed: false };
    learningData().progress[key] = record;
    const coinsBefore = profile.coins;
    answerSubmissionInProgress = true;
    deferredAnswerCoinReward = 0;
    question.submitted = true;
    question.wasCorrect = question.selectedId === question.correctId;
    const correctChoice = question.choices.find((choice) => choice.id === question.correctId);
    question.correctAnswer = correctChoice.label;
    record.answers += 1;
    if (question.wasCorrect) {
      record.correct += 1;
      quiz.correctCount += 1;
      const rewardId = `learning-answer:${key}:${question.id}`;
      const reward = learningCatalog().levelInfo[quiz.difficulty].reward;
      claimReward(rewardId, reward, `${quiz.difficulty} learning answer`, null);
      learningData().xp += 10;
      quiz.xpEarned += 10;
      profile.score += 10;
      profile.bestScore = Math.max(profile.bestScore, profile.score);
      profile.totalCorrect += 1;
      profile.totalAnswers += 1;
      if (quiz.mode === "basa") profile.basaCorrect += 1;
      else profile.mathCorrect += 1;
      profile.currentStreak += 1;
      profile.bestStreak = Math.max(profile.bestStreak, profile.currentStreak);
      const threshold = Math.max(2, profile.settings.streakThreshold || 3);
      if (profile.currentStreak % threshold === 0) {
        claimReward(`learning-streak:${profile.currentStreak}`, profile.settings.streakBonus, "learning streak bonus", null);
      }
    } else {
      profile.totalAnswers += 1;
      profile.currentStreak = 0;
    }
    quiz.coinsEarned += profile.coins - coinsBefore;
    const coinCue = deferredAnswerCoinReward;
    deferredAnswerCoinReward = 0;
    answerSubmissionInProgress = false;
    playSound(question.wasCorrect ? "correct" : "incorrect");
    if (coinCue > 0) {
      queuedCoinSoundAmount += coinCue;
      window.clearTimeout(answerCoinSoundTimer);
      answerCoinSoundTimer = window.setTimeout(() => {
        const amount = queuedCoinSoundAmount;
        queuedCoinSoundAmount = 0;
        answerCoinSoundTimer = null;
        playSound("coin", amount);
      }, 520);
    }
    learningData().activeQuiz = quiz;
    save();
    render();
  }

  function finishLearningQuiz() {
    const quiz = learningQuiz;
    if (!quiz || quiz.questionIndex !== quiz.questions.length - 1 || !quiz.questions.at(-1)?.submitted) return;
    const profile = currentProfile();
    const coinsBeforeCompletion = profile.coins;
    const key = learningProgressKey(quiz.grade, quiz.mode, quiz.difficulty, quiz.topicId);
    const record = learningData().progress[key];
    const accuracy = Math.round(quiz.correctCount / quiz.questions.length * 100);
    record.attempts += 1;
    record.completed = true;
    record.lastAccuracy = accuracy;
    record.bestAccuracy = Math.max(record.bestAccuracy, accuracy);
    record.lastPlayedAt = new Date().toISOString();
    claimReward(`learning-complete:${key}`, 5, "topic quiz completion", null);
    const topic = learningCatalog().getTopic(quiz.grade, quiz.mode, quiz.topicId);
    if (topic && learningTopicStats(quiz.grade, quiz.mode, quiz.topicId).mastered) {
      claimReward(`learning-mastery:${quiz.grade}:${quiz.mode}:${quiz.topicId}`, 15, "topic mastery", null);
    }
    quiz.coinsEarned += profile.coins - coinsBeforeCompletion;
    learningData().lastResult = JSON.parse(JSON.stringify(quiz));
    learningData().lastResult.accuracy = accuracy;
    learningData().activeQuiz = null;
    learningQuiz = null;
    learningView = "results";
    screen = "learning";
    save();
    render();
  }

  function handleLearningAction(action, target) {
    const profile = currentProfile();
    if (!profile) return go("entry");
    const data = learningData();
    if (action === "learning-paths" || action === "learning-grades") {
      learningView = "grades";
      screen = "learning";
    } else if (action === "learning-dashboard") {
      learningContext.grade = data.selectedGrade;
      learningView = "dashboard";
      screen = "learning";
    } else if (action === "learning-progress") {
      learningView = "progress";
      screen = "learning";
    } else if (action === "learning-select-grade") {
      const grade = Number(target.dataset.grade);
      if (!learningCatalog().grades.includes(grade)) return showToast("Choose a grade from 7 to 12.");
      data.selectedGrade = grade;
      profile.profile.grade = `Grade ${grade}`;
      learningContext = { grade, mode: "basa", subject: "", difficulty: "easy", topicId: "" };
      learningView = "dashboard";
      screen = "learning";
    } else if (action === "learning-pick-mode") {
      learningContext.mode = target.dataset.mode === "basa" ? "basa" : "bilang";
      learningContext.subject = "";
      learningView = learningContext.grade === 12 && learningContext.mode === "bilang" ? "subjects" : "difficulty";
      screen = "learning";
    } else if (action === "learning-choose-mode-level") {
      learningContext.mode = target.dataset.mode === "basa" ? "basa" : "bilang";
      learningContext.difficulty = learningCatalog().difficulties.includes(target.dataset.difficulty) ? target.dataset.difficulty : "easy";
      learningContext.subject = "";
      learningView = learningContext.grade === 12 && learningContext.mode === "bilang" ? "subjects" : "topics";
      screen = "learning";
    } else if (action === "learning-select-subject") {
      if (!learningCatalog().getSubjects(learningContext.grade).includes(target.dataset.subject)) return showToast("Choose Chemistry or Physics.");
      learningContext.subject = target.dataset.subject;
      learningView = "difficulty";
      screen = "learning";
    } else if (action === "learning-select-difficulty") {
      if (!learningCatalog().difficulties.includes(target.dataset.difficulty)) return showToast("Choose Easy, Medium, or Hard.");
      if (learningContext.grade === 12 && learningContext.mode === "bilang" && !learningContext.subject) {
        learningView = "subjects";
      } else {
        learningContext.difficulty = target.dataset.difficulty;
        learningView = "topics";
      }
      screen = "learning";
    } else if (action === "learning-back-difficulty") {
      learningView = learningContext.grade === 12 && learningContext.mode === "bilang" && learningContext.subject ? "difficulty" : "difficulty";
      screen = "learning";

    } else if (action === "learning-open-topic") {
      const topic = learningCatalog().getTopic(learningContext.grade, learningContext.mode, target.dataset.topic);
      if (!topic || (topic.subject || "") !== (learningContext.subject || "")) return showToast("That topic is not available in this learning path.");
      learningContext.topicId = topic.id;
      learningView = "lesson";
      const key = learningReviewKey(learningContext.grade, learningContext.mode, learningContext.difficulty, topic.id);
      if (!data.reviewed.includes(key)) data.reviewed.push(key);
      screen = "learning";
    } else if (action === "learning-open-recommendation") {
      const topic = learningCatalog().getTopic(learningContext.grade, target.dataset.mode, target.dataset.topic);
      if (!topic) return showToast("That recommendation is no longer available.");
      learningContext.mode = topic.mode;
      learningContext.subject = topic.subject || "";
      learningContext.topicId = topic.id;
      learningContext.difficulty = learningCatalog().difficulties.includes(target.dataset.difficulty) ? target.dataset.difficulty : "easy";
      const key = learningReviewKey(learningContext.grade, topic.mode, learningContext.difficulty, topic.id);
      if (!data.reviewed.includes(key)) data.reviewed.push(key);
      learningView = "lesson";
      screen = "learning";
    } else if (action === "learning-topics") {
      learningView = "topics";
      screen = "learning";
    } else if (action === "learning-begin-quiz") {
      beginLearningQuiz();
      return;
    } else if (action === "learning-mark-review") {
      const topic = getLearningTopic();
      if (!topic) return showToast("Choose a topic before completing its reviewer.");
      const key = learningReviewKey(learningContext.grade, learningContext.mode, learningContext.difficulty, topic.id);
      if (!data.completedReviewers.includes(key)) {
        data.completedReviewers.push(key);
        claimReward(`learning-review:${key}`, 2, "reviewer completion", null);
      }
    } else if (action === "learning-resume-quiz") {
      learningQuiz = data.activeQuiz;
      if (!learningQuiz) return showToast("There is no saved quiz to resume.");
      updateLearningContextFromQuiz(learningQuiz);
      learningView = "quiz";
      screen = "learning";
    } else if (action === "learning-select-answer") {
      const question = learningQuiz?.questions[learningQuiz.questionIndex];
      if (!question || question.submitted || !question.choices.some((choice) => choice.id === target.dataset.id)) return;
      question.selectedId = target.dataset.id;
    } else if (action === "learning-submit-answer") {
      learningSubmitAnswer();
      return;
    } else if (action === "learning-next-question") {
      const quiz = learningQuiz;
      const question = quiz?.questions[quiz.questionIndex];
      if (!question?.submitted) return;
      if (quiz.questionIndex === quiz.questions.length - 1) {
        finishLearningQuiz();
        return;
      }
      quiz.questionIndex += 1;
      data.activeQuiz = quiz;
    } else if (action === "learning-pause-quiz") {
      learningView = "dashboard";
      screen = "learning";
    } else if (action === "learning-retry") {
      const result = data.lastResult;
      if (!result) return;
      learningContext = { grade: result.grade, mode: result.mode, subject: result.subject || "", difficulty: result.difficulty, topicId: result.topicId };
      beginLearningQuiz();
      return;
    } else {
      return;
    }
    save();
    render();
  }

  function renderModeSelect() {
    return `<section class="screen">
      <div class="eyebrow">One realm, two ways to grow</div><h1 class="serif">Choose Your Learning Mode</h1>
      <div class="grid grid-two">
        <button class="card tile" type="button" data-action="choose-mode" data-mode="basa"><span class="card-icon">📖</span><h2>BASA Mode</h2><p>Read original short stories, find details, and face a monster with three lives. The passage stays available while you answer.</p><span class="badge" style="margin-top:16px">Story · Comprehension · Encouragement</span></button>
        <button class="card tile" type="button" data-action="choose-mode" data-mode="math"><span class="card-icon">🔢</span><h2>MATH Mode</h2><p>Practice eight math categories, explain your thinking, build a streak, and earn shared coins.</p><span class="badge" style="margin-top:16px">Practice · Battles · Streaks</span></button>
      </div>
      <section class="panel panel-pad" style="margin-top:18px"><h2 class="serif">Difficulty paths</h2><div class="grid grid-three">
        <div><h3>Grade 7–8 · Easy</h3><p class="muted small">Gentler questions and supportive Taglish prompts. No forced timer.</p></div>
        <div><h3>Grade 9–10 · Hard</h3><p class="muted small">More challenging questions with a 60-second timer per question.</p></div>
        <div><h3>Grade 11–12 · Ultra</h3><p class="muted small">Complex but answerable challenges with a 50-second timer per question.</p></div>
      </div></section>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  function renderDifficulty() {
    const mode = pendingMode || "basa";
    return `<section class="screen panel panel-pad">
      <div class="eyebrow">${mode === "basa" ? "BASA Mode" : "MATH Mode"}</div><h1 class="serif">Set Your Challenge</h1>
      <p class="muted">You can change this anytime. Easy mode has no forced timer; Hard uses 60 seconds; Ultra uses 50 seconds per question.</p>
      <div class="grid grid-three">
        ${[
          ["easy", "Grade 7–8 · Easy", "Clear prompts, simpler vocabulary, visual hints, and Taglish support where useful."],
          ["hard", "Grade 9–10 · Hard", "More challenging questions, full English, and a 60-second challenge timer."],
          ["ultra", "Grade 11–12 · Ultra", "Complex English, harder but answerable questions, and a 50-second timer."]
        ].map(([id, label, description]) => `<button class="card tile" type="button" data-action="set-difficulty" data-value="${id}" data-mode="${mode}"><h2>${label}</h2><p>${description}</p>${currentProfile().profile.difficulty === id ? `<span class="badge" style="margin-top:14px">Current choice</span>` : ""}</button>`).join("")}
      </div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="mode-select">Back</button></div>
    </section>`;
  }

  let pendingMode = "basa";

  function renderStories() {
    return `<section class="screen"><div class="eyebrow">BASA · Choose a tale</div><h1 class="serif">Stories of the Realm</h1>
      <p class="muted">Each passage is short, original, and stays available during the challenge. Completed stories can be replayed for practice; their protected completion rewards are one-time.</p>
      <div class="grid grid-two">${STORIES.map((story) => {
        const done = currentProfile().completedStories.includes(story.id);
        return `<button class="card tile" type="button" data-action="read-story" data-id="${story.id}"><span class="row spread"><span class="card-icon">${story.monsterIcon}</span>${done ? `<span class="badge">✓ Practiced</span>` : ""}</span><h2>${story.title}</h2><span class="eyebrow">${story.theme}</span><p>${story.passage.split("\n\n")[0]}</p></button>`;
      }).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="mode-select">Back to modes</button><button class="btn btn-quiet" type="button" data-action="menu">Menu</button></div>
    </section>`;
  }

  function getStory(id) {
    return STORIES.find((story) => story.id === id);
  }

  function renderStoryRead() {
    const story = getStory(selectedStoryId);
    if (!story) return renderStories();
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">${story.theme} · BASA quest</div><h1 class="serif">${story.title}</h1></div><span class="badge">🪙 ${currentProfile().coins}</span></div>
      <article class="panel panel-pad"><p class="story-text">${escapeHtml(story.passage)}</p><div class="notice warm">Mission: Read at your own pace, then answer clues to help the lantern-bearer face ${story.monster}. You may revisit the passage while answering.</div></article>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="stories">Choose another story</button><button class="btn btn-primary" type="button" data-action="start-basa" data-id="${story.id}">I’m ready · Start challenge</button></div>
    </section>`;
  }

  let selectedStoryId = STORIES[0].id;

  function renderQuest() {
    const response = questChoice ? questResponses[questChoice] : null;
    return `<section class="screen">
      <div class="eyebrow">Quest 01 · The Moonlit Classroom</div><h1 class="serif">A Clue in the Quiet School</h1>
      <div class="grid grid-two">
        <article class="panel panel-pad"><div class="card-icon">🏫</div><h2 class="serif">The bell rings after dusk</h2><p class="muted">A silver lantern has gone dark in the old classroom. The hooded adventurer hears a whisper from the hallway: “Find the story that remembers.” Three paths may reveal a clue.</p>
          ${response ? `<div class="notice support" aria-live="polite">${response}</div><div class="actions"><button class="btn btn-primary" type="button" data-action="quest-continue">Continue to a learning challenge →</button></div>` : ""}
        </article>
        <div class="panel panel-pad"><div class="eyebrow">Choose what to investigate</div><div class="stack" style="margin-top:14px">
          <button class="choice-button" type="button" data-action="quest-choice" data-choice="blackboard">🖍️ Check the blackboard for clues</button>
          <button class="choice-button" type="button" data-action="quest-choice" data-choice="cabinet">🗄️ Look inside a cabinet carefully</button>
          <button class="choice-button" type="button" data-action="quest-choice" data-choice="hallway">🚪 Leave the room to find the hallway</button>
        </div><p class="field-help" style="margin-top:14px">Every choice reveals a different clue. None can block your learning adventure.</p></div>
      </div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  const questResponses = {
    blackboard: "Beneath the chalk dust, you discover a poem with a missing final line. The rhythm points toward a story waiting to be read.",
    cabinet: "Inside the cabinet is a lantern-shaped bookmark and a note: “Look closely; the small detail opens the way.” Your next challenge will reward careful reading.",
    hallway: "The hallway's moonlight reveals three footprints leading to a book cart. A friendly wisp points you toward a tale—and leaves the classroom door open."
  };

  function renderCategories() {
    return `<section class="screen"><div class="eyebrow">MATH · Select a challenge</div><h1 class="serif">Choose a Skill to Practice</h1>
      <p class="muted">Questions are generated and checked before display. Answer options are shuffled as complete choices; one answer is correct.</p>
      <div class="grid grid-two">${CATEGORIES.map((category, index) => `<button class="card tile" type="button" data-action="start-math" data-category="${escapeHtml(category)}"><span class="card-icon">${["➕", "➖", "✖️", "➗", "🍰", "🔹", "🧩", "🛒"][index]}</span><h2>${category}</h2><p>${mathCategoryHint(category)}</p></button>`).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="mode-select">Back to modes</button><button class="btn btn-quiet" type="button" data-action="menu">Menu</button></div>
    </section>`;
  }

  function mathCategoryHint(category) {
    return ({
      Addition: "Combine quantities and check your sums.",
      Subtraction: "Compare amounts and find the difference.",
      Multiplication: "Use multiplication facts and larger products.",
      Division: "Share equally; division by zero is never used.",
      Fractions: "Compare and calculate with equivalent fractions.",
      Decimals: "Work with money-style decimal values.",
      "Mixed operations": "Apply the correct order of operations.",
      "Real-life word problems": "Use math to solve everyday situations."
    })[category];
  }

  function renderBattle() {
    if (!game || !game.questions.length) return `<section class="screen panel panel-pad"><h1>Challenge unavailable</h1><p class="muted">This saved challenge could not be restored.</p><button class="btn btn-primary" data-action="menu">Return to menu</button></section>`;
    const question = currentQuestion();
    if (!question) return `<section class="screen"><h1>Challenge complete</h1><button class="btn btn-primary" data-action="menu">Return to menu</button></section>`;
    const isBasa = game.mode === "basa";
    const story = isBasa ? getStory(game.storyId) : null;
    const healthPercent = Math.max(0, Math.round(game.health / game.maxHealth * 100));
    const timerLimit = timerForDifficulty(currentProfile().profile.difficulty);
    const showCelebration = question.wasCorrect && celebrationsEnabled(currentProfile().settings);
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">${isBasa ? "BASA · Reading battle" : `MATH · ${escapeHtml(game.category)}`}</div><h1 class="serif">${isBasa ? escapeHtml(story?.title || "Story quest") : "The Challenge Arena"}</h1></div>
        <div class="row"><span class="badge coin-badge ${question.wasCorrect && question.coinReward > 0 ? "coin-earned" : ""}">🪙 ${currentProfile().coins}${question.wasCorrect && question.coinReward > 0 ? `<span class="coin-gain" aria-hidden="true">+${question.coinReward}</span>` : ""}</span>${isBasa ? `<span class="badge">💛 ${game.lives} ${game.lives === 1 ? "life" : "lives"}</span>` : `<span class="badge">🔥 Streak ${currentProfile().currentStreak}</span>`}</div>
      </div>
      <div class="panel panel-pad quiz-panel">
        <div class="row spread"><span class="badge">${difficultyName(currentProfile().profile.difficulty)}</span><span class="small muted">Question ${game.questionIndex + 1} · ${isBasa ? "Monster battle" : `Category: ${escapeHtml(game.category)}`}</span>${timerLimit ? `<span class="timer" id="timer-display" aria-live="polite">⏱ ${game.timeLeft ?? timerLimit}s</span>` : ""}</div>
        <div class="battle-arena">
          <div class="creature"><span class="creature-icon">${isBasa ? story?.monsterIcon : game.monsterIcon}</span><span class="creature-name">${isBasa ? escapeHtml(story?.monster || "Story wisp") : escapeHtml(game.monsterName)}</span></div>
          <div class="versus">✦ LANTERN DUEL ✦<div class="meter-label"><span>Monster energy</span><strong>${game.health} / ${game.maxHealth}</strong></div><div class="meter" role="progressbar" aria-label="Monster health" aria-valuenow="${game.health}" aria-valuemin="0" aria-valuemax="${game.maxHealth}"><span style="width:${healthPercent}%"></span></div></div>
          <div class="creature"><span class="creature-icon">🧙</span><span class="creature-name">${escapeHtml(currentProfile().profile.name)} · Lantern-bearer</span></div>
        </div>
        ${isBasa ? `<details class="panel panel-pad" style="padding:14px 18px;margin:12px 0"><summary class="gold" style="cursor:pointer">Revisit the story passage</summary><p class="story-text" style="margin:12px 0 0">${escapeHtml(story.passage)}</p></details>` : `<div class="row spread small muted"><span>Next streak bonus: ${Math.max(1, currentProfile().settings.streakThreshold - currentProfile().currentStreak % currentProfile().settings.streakThreshold)} correct</span><span>🎯 Best ${currentProfile().bestStreak}</span></div>`}
        <h2 class="question">${escapeHtml(question.prompt)}</h2>
        ${game.mode === "math" ? `<p class="muted center small">${currentProfile().profile.difficulty === "easy" ? "Hinga muna—basahin nang mabuti, piliin ang sagot. Kaya mo ’yan!" : "Choose the result that matches the question. Your answer is checked after submission."}</p>` : ""}
        <div class="choice-grid" role="group" aria-label="Answer choices">${question.choices.map((choice) => {
          const submitted = question.submitted;
          let stateClass = "";
          if (submitted && choice.id === question.correctId) stateClass = `correct${showCelebration ? " answer-pop" : ""}`;
          else if (submitted && choice.id === question.selectedId && !question.wasCorrect) stateClass = "incorrect answer-shake";
          return `<button class="choice-button ${stateClass}" type="button" data-action="select-choice" data-id="${escapeHtml(choice.id)}" aria-pressed="${question.selectedId === choice.id}" ${submitted ? "disabled" : ""}>${escapeHtml(choice.label)}</button>`;
        }).join("")}</div>
        ${question.submitted ? `${showCelebration ? `<div class="answer-callout" aria-hidden="true">${escapeHtml(question.celebrationMessage || "Nice!")}${question.coinReward > 0 ? `<span>✨ CORRECT! +${question.coinReward} COINS ✨</span>` : "<span>✨ CORRECT! ✨</span>"}</div>` : ""}
          <div class="feedback ${question.wasCorrect ? "notice" : "notice support"}" role="status"><strong>${question.wasCorrect ? "Correct!" : "Not quite!"}</strong> ${escapeHtml(question.feedback)}</div>${question.explanation ? `<p class="small muted" style="margin:10px 0 0">${escapeHtml(question.explanation)}</p>` : ""}
          <div class="actions"><button class="btn btn-primary" type="button" data-action="next-question">${game.terminal ? "See results →" : "Next question →"}</button></div>` :
          `<div class="actions"><button class="btn btn-primary" type="button" data-action="submit-answer" ${question.selectedId ? "" : "disabled"}>Submit answer</button><button class="btn btn-quiet" type="button" data-action="menu">Save & return to menu</button></div>`}
      </div>
      ${isBasa ? `<p class="small muted center" style="margin-top:12px">Mistakes never take away coins. Take your time—your passage is here whenever you need it.</p>` : ""}
    </section>`;
  }

  function renderVictory() {
    const entries = game?.earned || [];
    const total = entries.reduce((sum, item) => sum + item.amount, 0);
    return `<section class="screen panel panel-pad center victory-panel">
      <div class="hero-emblem" aria-hidden="true">✦</div><div class="eyebrow">QUESTAR • VICTORY!</div><h1 class="hero-glow">The lantern shines brighter</h1>
      <p class="muted">You defeated ${escapeHtml(game?.mode === "basa" ? getStory(game.storyId)?.monster || "the story monster" : game?.monsterName || "the challenge monster")} through practice and persistence.</p>
      <div class="grid grid-two" style="max-width:680px;margin:22px auto">
        <div class="stat-card"><strong>+${total} 🪙</strong><span>Actual coins earned this session</span></div>
        <div class="stat-card"><strong>${currentProfile().coins} 🪙</strong><span>Updated shared wallet balance</span></div>
        <div class="stat-card"><strong>${game?.correctCount || 0}</strong><span>Correct answers</span></div>
        <div class="stat-card"><strong>${game?.earned.filter((item) => item.label.includes("streak")).reduce((sum, item) => sum + item.amount, 0) || 0} 🪙</strong><span>Streak bonus earned</span></div>
        <div class="stat-card"><strong>25 × 4 = 100</strong><span>Illustrative math example only</span></div>
        <div class="stat-card"><strong>50 🪙</strong><span>Illustrative attack reward only</span></div>
        <div class="stat-card"><strong>170 🪙</strong><span>Illustrative sample total only</span></div>
      </div>
      <p class="small muted">The example values (50 attack coins; 25 × 4 = 100; 170 total) are illustrative only, not added to your wallet. Your actual rewards above follow your settings and protected reward history.</p>
      <div class="actions"><button class="btn btn-primary" type="button" data-action="continue-victory">CONTINUE</button><button class="btn" type="button" data-action="dashboard">View progress</button></div>
    </section>`;
  }

  function renderDefeat() {
    const isBasa = game?.mode === "basa";
    return `<section class="screen panel panel-pad center">
      <div class="hero-emblem" aria-hidden="true">🏮</div><div class="eyebrow">A pause in the adventure</div><h1 class="serif">The path is still yours</h1>
      <p class="muted">${isBasa ? "Your lantern needs a moment to recharge. Mistakes did not take any coins, and every answer helped you practice." : "This round is over, but each attempt builds your skill. Review the explanation and try again when you're ready."}</p>
      <div class="notice support">${isBasa ? `You used your three lives. Take a breath, revisit the story, and return whenever you're ready.` : "Your progress and shared wallet are safe. No correct-answer reward was granted for missed questions."}</div>
      <div class="actions"><button class="btn btn-primary" type="button" data-action="retry">Try this challenge again</button><button class="btn" type="button" data-action="${isBasa ? "stories" : "categories"}">Choose another ${isBasa ? "story" : "challenge"}</button><button class="btn btn-quiet" type="button" data-action="menu">Return to menu</button></div>
    </section>`;
  }

  function renderCompletion() {
    const profile = currentProfile();
    return `<section class="screen panel panel-pad center">
      <div class="eyebrow">Quest record updated</div><h1 class="serif">A Chapter Completed</h1>
      <p class="muted">Your practice is part of the journey. Protected completion rewards are granted once; question practice can continue on future visits.</p>
      <div class="stats-strip">
        <div class="stat-card"><strong>${profile.completedStories.length}/${STORIES.length}</strong><span>BASA stories practiced</span></div>
        <div class="stat-card"><strong>${profile.completedMath.length}</strong><span>MATH rounds completed</span></div>
        <div class="stat-card"><strong>${profile.coins}</strong><span>Shared coins</span></div>
      </div>
      <div class="actions"><button class="btn btn-primary" type="button" data-action="${completedMode === "basa" ? "stories" : "categories"}">Continue learning</button><button class="btn" type="button" data-action="dashboard">Progress dashboard</button><button class="btn btn-quiet" type="button" data-action="menu">Main menu</button></div>
    </section>`;
  }

  function renderDashboard() {
    const p = currentProfile();
    if (!p) return renderEntry();
    const totalBasa = p.completedStories.length;
    const mathRounds = p.completedMath.length;
    const accuracy = p.totalAnswers ? Math.round(p.totalCorrect / p.totalAnswers * 100) : 0;
    const completedAchievementCount = p.achievements.length;
    return `<section class="screen">
      <div class="row spread"><div><div class="eyebrow">Your learning journey</div><h1 class="serif">Progress Dashboard</h1></div><span class="badge">🪙 ${p.coins} shared coins</span></div>
      <div class="stats-strip">
        <div class="stat-card"><strong>${totalBasa}/${STORIES.length}</strong><span>BASA stories completed</span></div>
        <div class="stat-card"><strong>${mathRounds}</strong><span>MATH rounds completed</span></div>
        <div class="stat-card"><strong>${accuracy}%</strong><span>Overall accuracy</span></div>
      </div>
      <section class="panel panel-pad" style="margin-top:18px"><h2 class="serif">Skills practiced</h2>
        <div class="stack">
          ${progressRow("BASA stories", totalBasa, STORIES.length)}
          ${progressRow("Math questions", p.mathCorrect, Math.max(10, Math.ceil(p.mathCorrect / 10) * 10))}
          ${progressRow("Correct answers", p.totalCorrect, Math.max(10, Math.ceil(p.totalCorrect / 10) * 10))}
          ${progressRow("Achievements", completedAchievementCount, ACHIEVEMENTS.length)}
        </div>
      </section>
      <div class="grid grid-two" style="margin-top:18px">
        <article class="card"><h2>Reading</h2><p>${p.basaCorrect} correct comprehension answers · ${totalBasa} stories practiced.</p></article>
        <article class="card"><h2>Mathematics</h2><p>${p.mathCorrect} correct math answers · current streak ${p.currentStreak} · best streak ${p.bestStreak}.</p></article>
      </div>
      <section class="panel panel-pad" style="margin-top:18px"><div class="row spread"><h2 class="serif">Grade ${p.learning.selectedGrade} learning path</h2><span class="badge">✨ ${p.learning.xp} XP</span></div>
        <p class="muted">${learningGradeSummary(p.learning.selectedGrade).accuracy}% accuracy across ${learningGradeSummary(p.learning.selectedGrade).quizzes} grade-specific quiz attempts. BASA and BILANG topic progress is tracked separately.</p>
        <button class="btn btn-primary" type="button" data-action="learning-paths">Open Grade Learning Paths</button>
      </section>
      <div class="actions"><button class="btn btn-primary" type="button" data-action="mode-select">Keep learning</button><button class="btn" type="button" data-action="profile">View profile</button><button class="btn btn-quiet" type="button" data-action="menu">Menu</button></div>
    </section>`;
  }

  function progressRow(label, current, total) {
    const percent = total ? Math.min(100, Math.round(current / total * 100)) : 0;
    return `<div class="progress-row"><span>${label}</span><div class="progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${current}"><span style="width:${percent}%"></span></div><strong>${percent}%</strong></div>`;
  }

  function renderProfile() {
    const p = currentProfile();
    if (!p) return renderEntry();
    const accuracy = p.totalAnswers ? Math.round(p.totalCorrect / p.totalAnswers * 100) : 0;
    return `<section class="screen"><div class="eyebrow">Local adventurer card</div><h1 class="serif">Player Profile</h1>
      <div class="panel panel-pad">
        <div class="row"><span style="font-size:3.5rem">${escapeHtml(p.profile.avatar)}</span><div><h2>${escapeHtml(p.profile.name)}</h2><p class="muted">${escapeHtml(p.profile.grade)} · ${difficultyName(p.profile.difficulty)}</p></div><span class="badge push">🪙 ${p.coins}</span></div>
        <div class="stats-strip">
          <div class="stat-card"><strong>${p.completedQuests.length}</strong><span>Quests completed</span></div>
          <div class="stat-card"><strong>${p.completedStories.length}</strong><span>BASA stories</span></div>
          <div class="stat-card"><strong>${p.completedMath.length}</strong><span>MATH rounds</span></div>
          <div class="stat-card"><strong>${p.totalCorrect}</strong><span>Correct answers</span></div>
          <div class="stat-card"><strong>${p.currentStreak} / ${p.bestStreak}</strong><span>Current / best streak</span></div>
          <div class="stat-card"><strong>${accuracy}%</strong><span>Answer accuracy</span></div>
        </div>
      </div>
      <form id="profile-preferences-form" class="panel panel-pad" style="margin-top:18px">
        <h2 class="serif">Update preferences</h2><div class="field-grid">
          <div class="field"><label for="edit-grade">Grade level</label><select id="edit-grade" name="grade">${Array.from({ length: 6 }, (_, index) => `Grade ${index + 7}`).map((grade) => `<option ${p.profile.grade === grade ? "selected" : ""}>${grade}</option>`).join("")}</select></div>
          <div class="field"><label for="edit-difficulty">Difficulty</label><select id="edit-difficulty" name="difficulty"><option value="easy" ${p.profile.difficulty === "easy" ? "selected" : ""}>Grade 7–8 · Easy</option><option value="hard" ${p.profile.difficulty === "hard" ? "selected" : ""}>Grade 9–10 · Hard</option><option value="ultra" ${p.profile.difficulty === "ultra" ? "selected" : ""}>Grade 11–12 · Ultra</option></select></div>
        </div><div class="actions"><button class="btn btn-primary" type="submit">Save preferences</button></div>
      </form>
      <p class="small muted" style="margin-top:14px">Local profiles are stored in this browser. They are not verified accounts and do not sync across browsers or devices.</p>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  const ACHIEVEMENTS = [
    { id: "first-steps", title: "First Steps", icon: "👣", description: "Complete your first learning activity.", test: (p) => p.completedStories.length + p.completedMath.length >= 1 },
    { id: "book-explorer", title: "Book Explorer", icon: "📚", description: "Practice three different BASA stories.", test: (p) => p.completedStories.length >= 3 },
    { id: "reading-champion", title: "Reading Champion", icon: "🔎", description: "Answer ten BASA questions correctly.", test: (p) => p.basaCorrect >= 10 },
    { id: "math-adventurer", title: "Math Adventurer", icon: "🧮", description: "Answer ten math questions correctly.", test: (p) => p.mathCorrect >= 10 },
    { id: "streak-master", title: "Streak Master", icon: "🔥", description: "Reach a best streak of five correct answers.", test: (p) => p.bestStreak >= 5 },
    { id: "monster-slayer", title: "Monster Slayer", icon: "🐉", description: "Defeat a challenge monster.", test: (p) => p.defeatedMonsters.length >= 1 },
    { id: "quest-champion", title: "Quest Champion", icon: "🏆", description: "Complete five learning rounds.", test: (p) => p.completedStories.length + p.completedMath.length >= 5 }
  ];

  function renderAchievements() {
    const p = currentProfile();
    return `<section class="screen"><div class="eyebrow">Every step counts</div><h1 class="serif">Achievements</h1><p class="muted">Unlocked achievements are saved once per local profile. Keep practicing at your own pace.</p>
      <div class="grid grid-two">${ACHIEVEMENTS.map((item) => {
        const unlocked = p.achievements.includes(item.id);
        return `<article class="card"><div class="row spread"><span class="card-icon">${item.icon}</span><span class="badge">${unlocked ? "✓ Unlocked" : "In progress"}</span></div><h2>${item.title}</h2><p>${item.description}</p></article>`;
      }).join("")}</div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  function renderSettings() {
    const p = currentProfile();
    if (!p) return renderEntry();
    const s = p.settings;
    return `<section class="screen"><div class="eyebrow">Make the realm comfortable</div><h1 class="serif">Settings</h1>
      <form id="settings-form" class="panel panel-pad stack">
        <h2>Accessibility & display</h2>
        <label class="check-line"><input type="checkbox" name="animations" ${s.animations ? "checked" : ""}> Enable subtle animations</label>
        <label class="check-line"><input type="checkbox" name="reducedMotion" ${s.reducedMotion ? "checked" : ""}> Prefer reduced motion</label>
        <label class="check-line"><input type="checkbox" name="largeText" ${s.largeText ? "checked" : ""}> Use larger text</label>
        <label class="check-line"><input type="checkbox" name="celebrationEffects" ${s.celebrationEffects ? "checked" : ""}> Celebration feedback</label>
        <label class="check-line"><input type="checkbox" name="confetti" ${s.confetti ? "checked" : ""}> Confetti bursts</label>
        <label class="check-line"><input type="checkbox" name="screenEffects" ${s.screenEffects ? "checked" : ""}> Screen glow effects</label>
        <div class="divider"></div><h2>Audio</h2>
        <label class="check-line"><input type="checkbox" name="soundEffects" data-audio-setting ${s.soundEffects ? "checked" : ""}> Sound effects</label>
        <label class="check-line"><input type="checkbox" name="backgroundMusic" data-audio-setting ${s.backgroundMusic ? "checked" : ""}> Background music</label>
        ${audioSlider("Master volume", "masterVolume", s.masterVolume)}
        ${audioSlider("Sound effects volume", "effectsVolume", s.effectsVolume)}
        ${audioSlider("Music volume", "musicVolume", s.musicVolume)}
        <div class="divider"></div><h2>Reward rules</h2>
        <p class="field-help">These values affect future rewards. Wrong BASA answers never remove coins. Protected story, quest, and achievement rewards are one-time per profile; correct answer rewards are protected once per stable question ID.</p>
        <div class="field-grid">
          ${rewardField("Reading completion", "reading", s.rewards.reading)}
          ${rewardField("Correct BASA answer", "basaCorrect", s.rewards.basaCorrect)}
          ${rewardField("Correct MATH answer", "mathCorrect", s.rewards.mathCorrect)}
          ${rewardField("Quest completion", "quest", s.rewards.quest)}
          ${rewardField("Monster defeat", "monster", s.rewards.monster)}
          ${rewardField("Achievement unlock", "achievement", s.rewards.achievement)}
          <div class="field"><label for="streak-threshold">Streak bonus threshold</label><input id="streak-threshold" name="streakThreshold" type="number" min="2" max="20" value="${s.streakThreshold}" required></div>
          <div class="field"><label for="streak-bonus">Streak bonus coins</label><input id="streak-bonus" name="streakBonus" type="number" min="0" max="500" value="${s.streakBonus}" required></div>
        </div>
        <div class="actions"><button class="btn btn-primary" type="submit">Save settings</button></div>
      </form>
      <section class="panel panel-pad" style="margin-top:18px"><h2>Local progress and privacy</h2><p class="muted">Progress is stored in this browser's localStorage. Browser data can be cleared, and data does not sync across devices. This client-side prototype is not a secure account or production score validation system.</p><button class="btn btn-danger" type="button" data-action="reset">Reset this local profile's progress</button></section>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  function rewardField(label, name, value) {
    return `<div class="field"><label for="reward-${name}">${label} · coins</label><input id="reward-${name}" name="${name}" type="number" min="0" max="1000" value="${value}" required></div>`;
  }

  function audioSlider(label, name, value) {
    const percent = Math.round(value * 100);
    return `<div class="field audio-slider"><label for="audio-${name}">${label} <output id="${name}-value" for="audio-${name}">${percent}%</output></label><input id="audio-${name}" name="${name}" type="range" min="0" max="100" value="${percent}" data-audio-setting></div>`;
  }

  const DEMO_PLAYERS = [
    { name: "Sample player • Tala", avatar: "🌟", score: 920, progress: 82 },
    { name: "Sample player • Kiko", avatar: "🦊", score: 760, progress: 68 },
    { name: "Sample player • Amihan", avatar: "🦉", score: 610, progress: 54 }
  ];

  function renderLeaderboard() {
    const p = currentProfile();
    const players = [...DEMO_PLAYERS, { name: `${p.profile.name} · this browser`, avatar: p.profile.avatar, score: p.score, progress: Math.min(100, Math.round(p.totalCorrect / 20 * 100)) }].sort((a, b) => b.score - a.score);
    return `<section class="screen"><div class="eyebrow">Offline demonstration data</div><h1 class="serif">Weekly Leaderboard</h1>
      <div class="notice warm">These sample rankings are local prototype data, not a live or shared online leaderboard.</div>
      <div class="panel panel-pad" style="margin-top:16px"><h2>Sample weekly scores</h2>${players.map((player, index) => `<div class="list-row"><span class="rank">#${index + 1}</span><span>${player.avatar}</span><strong>${escapeHtml(player.name)}</strong><span class="push badge">${player.score} pts</span></div>`).join("")}</div>
      <div class="grid grid-two" style="margin-top:18px">
        <article class="card"><h2>My Barkada • Tutor Dashboard</h2><p>Example group members and progress, shown only on this device.</p><div class="list-row"><span>🦋</span><strong>Sample member • Nami</strong><span class="push">76%</span></div><div class="list-row"><span>🐢</span><strong>Sample member • Santi</strong><span class="push">61%</span></div><div class="list-row"><span>🌿</span><strong>You · ${escapeHtml(p.profile.name)}</strong><span class="push">${Math.min(100, Math.round(p.totalCorrect / 20 * 100))}%</span></div><button class="btn btn-primary" type="button" data-action="barkada" style="margin-top:14px">Open Barkada dashboard</button></article>
        <article class="card"><h2>Current local score</h2><p>Your score is stored only in this browser profile.</p><div class="stat-card"><strong>${p.score} points</strong><span>Best score: ${p.bestScore}</span></div><p class="small muted" style="margin-top:12px">Real shared rankings and group battles require a backend, secure authentication, server-side score validation, synchronization, and student privacy protections.</p></article>
      </div>
      <div class="actions"><button class="btn btn-quiet" type="button" data-action="menu">Back to menu</button></div>
    </section>`;
  }

  function renderBarkada() {
    const p = currentProfile();
    return `<section class="screen panel panel-pad">
      <div class="eyebrow">Local group dashboard</div><h1 class="serif">My Barkada • Tutor Dashboard</h1>
      <p class="muted">Sample classmates and percentages are demonstration data. This offline prototype does not connect to real classmates or a tutor.</p>
      ${[
        ["🌟", "Sample member • Tala", 82],
        ["🦊", "Sample member • Kiko", 68],
        ["🦉", "Sample member • Amihan", 54],
        [p.profile.avatar, `${p.profile.name} · this browser`, Math.min(100, Math.round(p.totalCorrect / 20 * 100))]
      ].map(([avatar, name, progress]) => `<div class="list-row"><span>${avatar}</span><strong>${escapeHtml(name)}</strong><div class="progress-track push" style="width:min(36%,220px)"><span style="width:${progress}%"></span></div><span>${progress}%</span></div>`).join("")}
      <div class="actions"><button class="btn btn-primary" type="button" data-action="group-battle">Start Group Battle</button><button class="btn btn-quiet" type="button" data-action="leaderboard">Back to leaderboard</button></div>
    </section>`;
  }

  function renderGroupResult() {
    return `<section class="screen panel panel-pad center"><div class="eyebrow">Local simulation complete</div><h1 class="serif">Barkada Battle</h1><p class="muted">${escapeHtml(groupResult)}</p><div class="notice warm">This simulated result uses sample local records only. No scores were sent online.</div><div class="actions"><button class="btn btn-primary" type="button" data-action="barkada">View group dashboard</button><button class="btn" type="button" data-action="leaderboard">Leaderboard</button></div></section>`;
  }

  function currentQuestion() {
    return game?.questions[game.questionIndex] || null;
  }

  function shuffled(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function beginBasa(storyId) {
    const story = getStory(storyId);
    if (!story) return;
    selectedStoryId = storyId;
    const q = story.questions.map((item, index) => ({
      id: `${story.id}-q${index + 1}`,
      prompt: item.prompt,
      explanation: item.explanation,
      choices: shuffled(item.choices.map((label, choiceIndex) => ({ id: `${story.id}-q${index + 1}-c${choiceIndex}`, value: choiceIndex, label }))),
      correctId: `${story.id}-q${index + 1}-c${item.answer}`,
      selectedId: "",
      submitted: false,
      wasCorrect: false,
      feedback: ""
    }));
    game = { mode: "basa", storyId, questions: q, questionIndex: 0, health: 2, maxHealth: 2, lives: 3, earned: [], correctCount: 0, terminal: false, category: "" };
    const profile = currentProfile();
    claimReward(`read:${story.id}`, profile.settings.rewards.reading, "Reading completion", game);
    save();
    go("battle");
  }

  function beginMath(category) {
    if (!CATEGORIES.includes(category)) return;
    const questions = Array.from({ length: 6 }, (_, index) => generateMathQuestion(category, index));
    if (questions.some((question) => !validateMathQuestion(question))) {
      showToast("A challenge could not be validated. Please choose another category.");
      return;
    }
    game = { mode: "math", category, questions, questionIndex: 0, health: 3, maxHealth: 3, lives: null, monsterName: randomMonster(), monsterIcon: "🐲", earned: [], correctCount: 0, terminal: false };
    currentProfile().currentStreak = currentProfile().currentStreak || 0;
    save();
    go("battle");
  }

  function randomMonster() {
    return ["The Number Drake", "The Fraction Phantom", "The Riddle Golem", "The Decimal Imp"][Math.floor(Math.random() * 4)];
  }

  function timerForDifficulty(difficulty) {
    return difficulty === "hard" ? 60 : difficulty === "ultra" ? 50 : 0;
  }

  function startTimer() {
    clearTimer();
    if (!game || currentQuestion()?.submitted) return;
    const limit = timerForDifficulty(currentProfile().profile.difficulty);
    if (!limit) return;
    if (!Number.isInteger(game.timeLeft)) game.timeLeft = limit;
    activeTimer = window.setInterval(() => {
      if (!game || currentQuestion()?.submitted) return clearTimer();
      game.timeLeft = Math.max(0, game.timeLeft - 1);
      const display = document.getElementById("timer-display");
      if (display) display.textContent = `⏱ ${game.timeLeft}s`;
      if (game.timeLeft <= 0) {
        clearTimer();
        submitAnswer(null, true);
      }
    }, 1000);
  }

  function clearTimer() {
    if (activeTimer) window.clearInterval(activeTimer);
    activeTimer = null;
  }

  function selectAnswer(id) {
    const question = currentQuestion();
    if (!question || question.submitted || !question.choices.some((choice) => choice.id === id)) return;
    question.selectedId = id;
    playSound("select");
    save();
    render();
  }

  function submitAnswer(choiceId, timedOut = false) {
    const question = currentQuestion();
    const profile = currentProfile();
    if (!question || question.submitted || game.terminal) return;
    if (!timedOut && !question.selectedId) return;
    answerSubmissionInProgress = true;
    deferredAnswerCoinReward = 0;
    if (choiceId && question.selectedId !== choiceId) question.selectedId = choiceId;
    clearTimer();
    const coinsBeforeAnswer = profile.coins;
    question.submitted = true;
    question.wasCorrect = !timedOut && question.selectedId === question.correctId;
    profile.totalAnswers += 1;
    if (question.wasCorrect) {
      game.correctCount += 1;
      profile.totalCorrect += 1;
      profile.score += 10;
      profile.bestScore = Math.max(profile.bestScore, profile.score);
      profile.currentStreak += 1;
      profile.bestStreak = Math.max(profile.bestStreak, profile.currentStreak);
      game.health = Math.max(0, game.health - 1);
      if (game.mode === "basa") {
        profile.basaCorrect += 1;
        claimReward(`answer:${question.id}`, profile.settings.rewards.basaCorrect, "BASA answer", game);
        question.feedback = `Great detail-finding! ${game.lives} ${game.lives === 1 ? "life" : "lives"} remain.`;
      } else {
        profile.mathCorrect += 1;
        claimReward(`answer:${question.id}`, profile.settings.rewards.mathCorrect, "MATH answer", game);
        const threshold = Math.max(2, profile.settings.streakThreshold);
        if (profile.currentStreak % threshold === 0) claimReward(`streak:${question.id}`, profile.settings.streakBonus, "streak bonus", game);
        question.feedback = "Correct! Your calculation damages the monster and moves your streak forward.";
      }
      if (profile.currentStreak % 10 === 0) {
        const threshold = Math.max(2, profile.settings.streakThreshold);
        if (game.mode !== "math" || profile.currentStreak % threshold !== 0) {
          claimReward(`legendary-streak:${Math.floor(profile.currentStreak / 10)}`, profile.settings.streakBonus, "legendary streak bonus", game);
        }
      }
      question.celebrationMessage = celebrationMessageForStreak(profile.currentStreak);
      question.explanation = question.explanation || question.mathExplanation;
      unlockAchievements();
      question.feedback += game.mode === "basa" ? " The story clue supports your answer." : "";
    } else {
      profile.currentStreak = 0;
      if (game.mode === "basa") {
        game.lives = Math.max(0, game.lives - 1);
        question.feedback = game.lives === 0
          ? "Take a breath. Your three lives are used for this round; you can revisit the passage and try again."
          : game.lives === 1 ? "You have 1 life left. You can still do this! Take a breath and look for the story detail."
            : `You have ${game.lives} lives left. You're learning—read the story clue again when you're ready.`;
      } else {
        const correct = question.choices.find((choice) => choice.id === question.correctId);
        question.feedback = timedOut ? `Time is up for this question. The answer was ${correct?.label}. A fresh challenge is ready when you are.` : `Good try. The answer is ${correct?.label}. Review the steps, then keep practicing.`;
        profile.score = Math.max(0, profile.score);
      }
      question.explanation = question.explanation || question.mathExplanation;
    }
    if ((game.mode === "basa" && game.lives <= 0) || game.health <= 0) {
      game.terminal = true;
      if (game.health <= 0) finishVictory();
      else finishDefeat();
    } else if (game.mode === "math" && game.questionIndex >= game.questions.length - 1 && !question.wasCorrect) {
      game.terminal = true;
      finishDefeat();
    }
    question.coinReward = question.wasCorrect ? profile.coins - coinsBeforeAnswer : 0;
    const streakTier = question.wasCorrect ? celebrationTierForStreak(profile.currentStreak) : "";
    answerSubmissionInProgress = false;
    const coinCueAmount = deferredAnswerCoinReward;
    deferredAnswerCoinReward = 0;
    playSound(question.wasCorrect ? ({ combo: "combo", epic: "epic", legendary: "legendary" }[streakTier] || "correct") : "incorrect");
    if (coinCueAmount > 0) {
      queuedCoinSoundAmount += coinCueAmount;
      window.clearTimeout(answerCoinSoundTimer);
      const delay = streakTier === "legendary" ? 850 : streakTier === "epic" ? 700 : 550;
      answerCoinSoundTimer = window.setTimeout(() => {
        const amount = queuedCoinSoundAmount;
        queuedCoinSoundAmount = 0;
        answerCoinSoundTimer = null;
        playSound("coin", amount);
      }, delay);
    }
    save();
    render();
    if (question.wasCorrect) triggerAnswerCelebration(streakTier);
  }

  function celebrationTierForStreak(streak) {
    if (streak >= 10) return "legendary";
    if (streak >= 5) return "epic";
    if (streak >= 3) return "combo";
    if (streak >= 2) return "sparkle";
    return "standard";
  }

  function celebrationMessageForStreak(streak) {
    const messages = streak >= 10 ? ["LEGENDARY STREAK!", "Unstoppable!"]
      : streak >= 5 ? ["Unstoppable!", "Amazing!", "On fire!"]
        : streak >= 3 ? ["Amazing!", "Great job!", "On fire!"]
          : streak >= 2 ? ["Nice!", "Great job!"]
            : ["Great job!", "Nice work!"];
    const options = messages.length > 1 ? messages.filter((message) => message !== lastCelebrationMessage) : messages;
    lastCelebrationMessage = options[Math.floor(Math.random() * options.length)];
    return lastCelebrationMessage;
  }

  function triggerAnswerCelebration(tier) {
    const settings = currentProfile()?.settings;
    if (!celebrationsEnabled(settings)) return;
    if (settings.screenEffects) {
      document.documentElement.classList.remove("celebration-pulse");
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add("celebration-pulse");
      window.clearTimeout(screenPulseTimer);
      screenPulseTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("celebration-pulse");
        screenPulseTimer = null;
      }, 950);
    }
    if (settings.confetti) spawnConfetti(tier);
  }

  function celebrationsEnabled(settings) {
    return Boolean(settings?.celebrationEffects && settings.animations && !settings.reducedMotion
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function spawnConfetti(tier) {
    document.querySelector(".confetti-layer")?.remove();
    window.clearTimeout(confettiTimer);
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    const count = tier === "legendary" ? 42 : tier === "epic" ? 32 : tier === "combo" ? 24 : tier === "sparkle" ? 14 : 10;
    const colors = ["#55e6e1", "#66aaff", "#ffd76a", "#ba91ff", "#fff4df"];
    const shapes = ["star", "square", "dot"];
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("span");
      particle.className = `confetti-particle confetti-${shapes[index % shapes.length]}`;
      particle.style.setProperty("--particle-x", `${24 + Math.random() * 52}vw`);
      particle.style.setProperty("--particle-drift", `${Math.random() * 32 - 16}vw`);
      particle.style.setProperty("--particle-fall", `${65 + Math.random() * 35}vh`);
      particle.style.setProperty("--particle-delay", `${Math.random() * .28}s`);
      particle.style.setProperty("--particle-spin", `${Math.floor(Math.random() * 720 - 360)}deg`);
      particle.style.setProperty("--particle-color", colors[index % colors.length]);
      layer.append(particle);
    }
    document.body.append(layer);
    confettiTimer = window.setTimeout(() => {
      layer.remove();
      confettiTimer = null;
    }, 2100);
  }

  function clearCelebrationEffects() {
    window.clearTimeout(confettiTimer);
    window.clearTimeout(screenPulseTimer);
    confettiTimer = null;
    screenPulseTimer = null;
    document.querySelector(".confetti-layer")?.remove();
    document.documentElement.classList.remove("celebration-pulse");
  }

  function nextQuestion() {
    if (!game || !currentQuestion()?.submitted) return;
    if (game.terminal) {
      go(game.health <= 0 ? "victory" : "defeat");
      return;
    }
    if (game.questionIndex < game.questions.length - 1) game.questionIndex += 1;
    else if (game.mode === "basa") {
      const source = game.questions[game.questionIndex % 3];
      game.questions.push({
        ...source,
        choices: shuffled(source.choices),
        selectedId: "",
        submitted: false,
        wasCorrect: false,
        feedback: ""
      });
      game.questionIndex += 1;
    }
    else {
      game.terminal = true;
      finishDefeat();
      go("defeat");
      return;
    }
    game.timeLeft = undefined;
    playSound("next");
    save();
    render();
  }

  function claimReward(id, amount, label, activeGame = game) {
    const profile = currentProfile();
    const reward = Number.isFinite(amount) ? Math.max(0, Math.floor(amount)) : 0;
    if (!profile || profile.claimedRewards.includes(id) || reward <= 0) return 0;
    profile.claimedRewards.push(id);
    profile.coins = Math.max(0, profile.coins + reward);
    if (activeGame) activeGame.earned.push({ id, amount: reward, label });
    if (answerSubmissionInProgress) deferredAnswerCoinReward += reward;
    else playSound("coin", reward);
    return reward;
  }

  function unlockAchievements() {
    const profile = currentProfile();
    for (const achievement of ACHIEVEMENTS) {
      if (!profile.achievements.includes(achievement.id) && achievement.test(profile)) {
        profile.achievements.push(achievement.id);
        claimReward(`achievement:${achievement.id}`, profile.settings.rewards.achievement, `achievement: ${achievement.title}`, game);
        playSound("achievement");
        showToast(`Achievement unlocked: ${achievement.title}`);
      }
    }
  }

  function finishVictory() {
    if (!game || game.victoryHandled) return;
    game.victoryHandled = true;
    const profile = currentProfile();
    const activityId = game.mode === "basa" ? game.storyId : game.category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    profile.completedQuests = [...new Set([...profile.completedQuests, `${game.mode}:${activityId}`])];
    if (game.mode === "basa") profile.completedStories = [...new Set([...profile.completedStories, game.storyId])];
    if (game.mode === "math") profile.completedMath.push(`${activityId}:${Date.now()}`);
    profile.defeatedMonsters = [...new Set([...profile.defeatedMonsters, `${game.mode}:${activityId}`])];
    claimReward(`quest:${game.mode}:${activityId}`, profile.settings.rewards.quest, "quest completion", game);
    claimReward(`monster:${game.mode}:${activityId}`, profile.settings.rewards.monster, "monster defeat", game);
    unlockAchievements();
    profile.activeGame = null;
  }

  function finishDefeat() {
    if (game) {
      currentProfile().activeGame = null;
    }
  }

  function continueVictory() {
    screen = "completion";
    const mode = game?.mode;
    game = null;
    save();
    screen = "completion";
    completedMode = mode || "basa";
    render();
  }

  let completedMode = "basa";

  function generateMathQuestion(category, index) {
    const difficulty = currentProfile().profile.difficulty;
    const scale = difficulty === "easy" ? 10 : difficulty === "hard" ? 30 : 80;
    const id = `math-${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${index}`;
    let prompt;
    let answer;
    let display;
    let distractors = [];
    let explanation;
    if (category === "Addition") {
      const a = rand(2, scale), b = rand(2, scale);
      prompt = `${a} + ${b} = ?`; answer = a + b; display = String(answer); distractors = [answer + 2, answer - 1, answer + 10]; explanation = `${a} + ${b} = ${answer}.`;
    } else if (category === "Subtraction") {
      const a = rand(scale, scale * 2), b = rand(1, a);
      prompt = `${a} − ${b} = ?`; answer = a - b; display = String(answer); distractors = [answer + 2, Math.max(0, answer - 3), answer + 10]; explanation = `${a} − ${b} = ${answer}.`;
    } else if (category === "Multiplication") {
      const max = difficulty === "easy" ? 12 : difficulty === "hard" ? 25 : 50;
      const a = rand(2, max), b = rand(2, difficulty === "easy" ? 12 : 20);
      prompt = `${a} × ${b} = ?`; answer = a * b; display = String(answer); distractors = [answer + a, answer - b, a + b]; explanation = `${a} × ${b} = ${answer}.`;
    } else if (category === "Division") {
      const divisor = rand(2, difficulty === "easy" ? 12 : 20);
      const quotient = rand(2, difficulty === "easy" ? 12 : 30);
      const dividend = divisor * quotient;
      prompt = `${dividend} ÷ ${divisor} = ?`; answer = quotient; display = String(answer); distractors = [answer + 2, Math.max(1, answer - 1), answer * 2]; explanation = `${dividend} ÷ ${divisor} = ${quotient}; the divisor is not zero.`;
    } else if (category === "Fractions") {
      const denominator = rand(3, 10);
      const first = rand(1, denominator - 1);
      const second = rand(1, denominator - first);
      const numerator = first + second;
      const gcdValue = gcd(numerator, denominator);
      const reduced = `${numerator / gcdValue}/${denominator / gcdValue}`;
      prompt = `What is ${first}/${denominator} + ${second}/${denominator}?`; answer = reduced; display = reduced;
      distractors = [`${Math.max(1, numerator - 1)}/${denominator}`, `${numerator}/${denominator + 1}`, `${Math.min(denominator, numerator + 1)}/${denominator}`];
      explanation = `${first}/${denominator} + ${second}/${denominator} = ${numerator}/${denominator}, which simplifies to ${reduced}.`;
    } else if (category === "Decimals") {
      const centsA = rand(25, 950), centsB = rand(10, 450);
      const cents = centsA + centsB;
      answer = cents / 100;
      display = answer.toFixed(2);
      prompt = `$${(centsA / 100).toFixed(2)} + $${(centsB / 100).toFixed(2)} = ?`;
      distractors = [((cents + 10) / 100).toFixed(2), (Math.max(0, cents - 25) / 100).toFixed(2), ((cents + 100) / 100).toFixed(2)];
      explanation = `Add the cents: $${(centsA / 100).toFixed(2)} + $${(centsB / 100).toFixed(2)} = $${display}.`;
    } else if (category === "Mixed operations") {
      const a = rand(2, 12), b = rand(2, 8), c = rand(1, 15);
      prompt = `${a} + ${b} × ${c} = ?`; answer = a + b * c; display = String(answer);
      distractors = [(a + b) * c, answer + b, Math.max(0, answer - c)];
      explanation = `Multiply first: ${b} × ${c} = ${b * c}; then add ${a} to get ${answer}.`;
    } else {
      const packs = rand(3, difficulty === "easy" ? 8 : 20);
      const pencilsPerPack = rand(4, difficulty === "easy" ? 12 : 24);
      const donated = rand(1, Math.max(1, Math.floor(packs * pencilsPerPack / 3)));
      answer = packs * pencilsPerPack - donated;
      display = String(answer);
      prompt = `A class has ${packs} packs of ${pencilsPerPack} pencils and donates ${donated}. How many remain?`;
      distractors = [answer + donated, packs + pencilsPerPack - donated, Math.max(0, answer - pencilsPerPack)];
      explanation = `${packs} × ${pencilsPerPack} = ${packs * pencilsPerPack}; subtract ${donated} to get ${answer}.`;
    }
    const formatter = (value) => {
      if (category === "Fractions") return String(value);
      if (category === "Decimals") return Number(value).toFixed(2);
      return String(Math.round(Number(value)));
    };
    const correctValue = formatter(answer);
    const distinct = [correctValue];
    const distinctKeys = new Set([mathValueKey(category, correctValue)]);
    distractors.map(formatter).forEach((value) => {
      const key = mathValueKey(category, value);
      if (!distinctKeys.has(key)) {
        distinct.push(value);
        distinctKeys.add(key);
      }
    });
    let bump = 1;
    while (distinct.length < 4) {
      const fractionParts = category === "Fractions" ? String(answer).split("/") : [];
      const fallback = category === "Fractions"
        ? `${Number(fractionParts[0]) + bump}/${fractionParts[1]}`
        : formatter(Number(answer) + (category === "Decimals" ? bump / 100 : bump));
      const key = mathValueKey(category, fallback);
      if (!distinctKeys.has(key)) {
        distinct.push(fallback);
        distinctKeys.add(key);
      }
      bump += 1;
    }
    const choiceObjects = shuffled(distinct.slice(0, 4).map((value, choiceIndex) => ({
      id: `${id}-choice-${choiceIndex}`,
      value,
      label: category === "Decimals" ? `$${Number(value).toFixed(2)}` : String(value)
    })));
    const answerChoice = choiceObjects.find((choice) => mathValueKey(category, choice.value) === mathValueKey(category, correctValue));
    return { id, prompt, choices: choiceObjects, correctId: answerChoice?.id || "", expectedValue: correctValue, selectedId: "", submitted: false, wasCorrect: false, feedback: "", mathExplanation: explanation, category };
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function gcd(a, b) {
    return b ? gcd(b, a % b) : Math.abs(a);
  }

  function mathValueKey(category, value) {
    if (category === "Decimals") return Number(value).toFixed(2);
    if (category === "Fractions") {
      const [numerator, denominator] = String(value).split("/").map(Number);
      if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return String(value);
      const divisor = gcd(numerator, denominator);
      return `${numerator / divisor}/${denominator / divisor}`;
    }
    return String(Number(value));
  }

  function validateMathQuestion(question) {
    if (!question || !question.prompt || !Array.isArray(question.choices) || question.choices.length !== 4) return false;
    const ids = question.choices.map((choice) => choice.id);
    const values = question.choices.map((choice) => mathValueKey(question.category, choice.value));
    if (new Set(ids).size !== 4 || new Set(values).size !== 4) return false;
    if (!question.choices.some((choice) => choice.id === question.correctId)) return false;
    if (question.category === "Division" && /÷\s*0(?:\s|=)/.test(question.prompt)) return false;
    const correct = question.choices.find((choice) => choice.id === question.correctId);
    if (!correct || mathValueKey(question.category, correct.value) !== mathValueKey(question.category, question.expectedValue)) return false;
    if (question.choices.filter((choice) => mathValueKey(question.category, choice.value) === mathValueKey(question.category, question.expectedValue)).length !== 1) return false;
    if (question.category === "Decimals" && !Number.isFinite(Number(correct.value))) return false;
    if (question.category === "Fractions") {
      const [n, d] = String(correct.value).split("/").map(Number);
      if (!Number.isInteger(n) || !Number.isInteger(d) || d <= 0) return false;
    }
    return true;
  }

  let selectedAvatarForForm = AVATARS[0];

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    unlockAudio();
    const action = target.dataset.action;
    if (action.startsWith("learning-")) { handleLearningAction(action, target); return; }
    if (action === "home" || action === "opening") go("opening");
    else if (action === "entry") go("entry");
    else if (action === "new-profile") { selectedAvatarForForm = AVATARS[0]; go("create-profile"); }
    else if (action === "avatar") { selectedAvatarForForm = target.dataset.avatar; render(); }
    else if (action === "guest") enterGuest();
    else if (action === "select-profile") selectProfile(target.dataset.id);
    else if (action === "resume" || action === "menu") go(currentProfile() ? "menu" : "opening");
    else if (action === "resume-battle") { if (game) go("battle"); else go("mode-select"); }
    else if (action === "quest") { questChoice = ""; go("quest"); }
    else if (action === "quest-choice") { questChoice = target.dataset.choice; render(); }
    else if (action === "quest-continue") { currentProfile().completedQuests = [...new Set([...currentProfile().completedQuests, "quest:moonlit-classroom"] )]; save(); go("mode-select"); }
    else if (action === "mode-select") go("mode-select");
    else if (action === "choose-mode") { pendingMode = target.dataset.mode; go("difficulty"); }
    else if (action === "set-difficulty") {
      const mode = target.dataset.mode;
      setDifficulty(target.dataset.value);
      if (mode === "math") go("categories"); else go("stories");
    }
    else if (action === "stories") go("stories");
    else if (action === "read-story") { selectedStoryId = target.dataset.id; go("story-read"); }
    else if (action === "start-basa") beginBasa(target.dataset.id);
    else if (action === "categories") go("categories");
    else if (action === "start-math") beginMath(target.dataset.category);
    else if (action === "select-choice") selectAnswer(target.dataset.id);
    else if (action === "submit-answer") submitAnswer();
    else if (action === "next-question") nextQuestion();
    else if (action === "retry") {
      if (game?.mode === "basa") beginBasa(game.storyId);
      else beginMath(game?.category || "Addition");
    }
    else if (action === "continue-victory") continueVictory();
    else if (action === "dashboard" || action === "nav-dashboard") go(currentProfile() ? "dashboard" : "entry");
    else if (action === "profile") go("profile");
    else if (action === "achievements") go("achievements");
    else if (action === "settings" || action === "nav-settings") go(currentProfile() ? "settings" : "entry");
    else if (action === "leaderboard") go("leaderboard");
    else if (action === "barkada") go("barkada");
    else if (action === "group-battle") startGroupBattle();
    else if (action === "reset") resetProgress();
  });

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "profile-form") createProfile(event.target);
    else if (event.target.id === "profile-preferences-form") savePreferences(event.target);
    else if (event.target.id === "settings-form") saveSettings(event.target);
  });

  document.addEventListener("input", (event) => {
    const form = event.target.form;
    if (form?.id !== "settings-form" || !event.target.matches("[data-audio-setting]")) return;
    const output = document.getElementById(`${event.target.name}-value`);
    if (output) output.value = `${event.target.value}%`;
    readAudioSettings(form);
  });

  document.addEventListener("change", (event) => {
    const form = event.target.form;
    if (form?.id !== "settings-form" || !event.target.matches("[data-audio-setting]")) return;
    unlockAudio();
    readAudioSettings(form);
    save();
  });

  function enterGuest() {
    const guestId = "guest";
    if (!state.profiles[guestId]) state.profiles[guestId] = createProfileData("Guest", "🧭", "Grade 7", "easy");
    state.currentId = guestId;
    game = state.profiles[guestId].activeGame || null;
    save();
    go(game ? "battle" : "menu");
  }

  function createProfile(form) {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim().replace(/\s+/g, " ");
    if (!name || name.length > 24) {
      showToast("Please choose a nickname between 1 and 24 characters.");
      return;
    }
    const id = `player-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    state.profiles[id] = createProfileData(name, selectedAvatarForForm, String(data.get("grade")), String(data.get("difficulty")));
    state.currentId = id;
    game = null;
    save();
    go("menu");
  }

  function selectProfile(id) {
    if (!state.profiles[id]) return showToast("That local profile could not be found.");
    state.currentId = id;
    game = state.profiles[id].activeGame || null;
    save();
    go(game ? "battle" : "menu");
  }

  function savePreferences(form) {
    const data = new FormData(form);
    currentProfile().profile.grade = String(data.get("grade"));
    const preferenceGrade = Number(currentProfile().profile.grade.match(/\d+/)?.[0]);
    if (learningCatalog().grades.includes(preferenceGrade)) currentProfile().learning.selectedGrade = preferenceGrade;
    currentProfile().profile.difficulty = String(data.get("difficulty"));
    save();
    showToast("Profile preferences saved.");
    render();
  }

  function saveSettings(form) {
    const data = new FormData(form);
    const p = currentProfile();
    const numberField = (name, min, max) => Math.min(max, Math.max(min, Math.floor(Number(data.get(name)) || 0)));
    p.settings.rewards = {
      reading: numberField("reading", 0, 1000),
      basaCorrect: numberField("basaCorrect", 0, 1000),
      mathCorrect: numberField("mathCorrect", 0, 1000),
      quest: numberField("quest", 0, 1000),
      monster: numberField("monster", 0, 1000),
      achievement: numberField("achievement", 0, 1000)
    };
    p.settings.streakThreshold = numberField("streakThreshold", 2, 20);
    p.settings.streakBonus = numberField("streakBonus", 0, 500);
    p.settings.animations = data.has("animations");
    p.settings.reducedMotion = data.has("reducedMotion");
    p.settings.celebrationEffects = data.has("celebrationEffects");
    p.settings.confetti = data.has("confetti");
    p.settings.screenEffects = data.has("screenEffects");
    p.settings.largeText = data.has("largeText");
    readAudioSettings(form);
    save();
    showToast("Settings saved and applied.");
    render();
  }

  function resetProgress() {
    const p = currentProfile();
    const name = p.profile.name;
    if (!window.confirm(`Reset all saved progress for ${name} in this browser? This cannot be undone.`)) return;
    const id = state.currentId;
    state.profiles[id] = createProfileData(name, p.profile.avatar, p.profile.grade, p.profile.difficulty);
    game = null;
    save();
    go("menu");
    showToast("This local profile's progress has been reset.");
  }

  function startGroupBattle() {
    const playerScore = currentProfile().score;
    const opponent = DEMO_PLAYERS[Math.floor(Math.random() * DEMO_PLAYERS.length)];
    const result = playerScore >= opponent.score ? "Your current local score is ahead of the selected sample opponent." : "The sample opponent is ahead today. A few more practice rounds can change your local score.";
    groupResult = `${result} You: ${playerScore} points · ${opponent.name}: ${opponent.score} points.`;
    go("group-result");
  }

  updateHeader();
  render();
})();
