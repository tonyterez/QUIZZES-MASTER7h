export type Category = "Quran" | "Hadith" | "Seerah" | "Fiqh" | "Islamic Manners" | "Stories of Prophets";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Question {
  id: number;
  category: Category;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

export const questions: Question[] = [
  // QURAN — Beginner
  { id: 1, category: "Quran", difficulty: "Beginner", question: "Which is the first Surah of the Quran?", answer: "Al-Fatiha", options: ["Al-Baqara", "Al-Fatiha", "Al-Ikhlas", "An-Nas"], explanation: "Al-Fatiha (The Opening) is the first surah" },
  { id: 2, category: "Quran", difficulty: "Beginner", question: "How many surahs are in the Quran?", answer: "114", options: ["99", "112", "114", "120"], explanation: "The Quran contains 114 surahs" },
  { id: 3, category: "Quran", difficulty: "Beginner", question: "Which is the longest Surah of the Quran?", answer: "Al-Baqara", options: ["Al-Imran", "Al-Baqara", "An-Nisa", "Al-Maida"] },
  { id: 4, category: "Quran", difficulty: "Beginner", question: "Which is the shortest Surah?", answer: "Al-Kawthar", options: ["Al-Ikhlas", "Al-Kawthar", "Al-Asr", "An-Nas"] },
  { id: 5, category: "Quran", difficulty: "Beginner", question: "What does 'Quran' mean?", answer: "Recitation", options: ["Book", "Recitation", "Light", "Guidance"] },

  // QURAN — Intermediate
  { id: 6, category: "Quran", difficulty: "Intermediate", question: "In which month was the Quran first revealed?", answer: "Ramadan", options: ["Muharram", "Rajab", "Ramadan", "Shawwal"] },
  { id: 7, category: "Quran", difficulty: "Intermediate", question: "Which surah is called the 'Heart of the Quran'?", answer: "Ya-Sin", options: ["Al-Fatiha", "Ya-Sin", "Al-Baqara", "Al-Kahf"] },
  { id: 8, category: "Quran", difficulty: "Intermediate", question: "In which city was the Quran first revealed?", answer: "Makkah", options: ["Madinah", "Makkah", "Jerusalem", "Baghdad"] },
  { id: 9, category: "Quran", difficulty: "Intermediate", question: "Which angel brought the revelation to Prophet Muhammad?", answer: "Jibreel (AS)", options: ["Mikail", "Jibreel (AS)", "Israfil", "Izrail"] },
  { id: 10, category: "Quran", difficulty: "Intermediate", question: "How many Makki surahs are there in the Quran?", answer: "86", options: ["28", "86", "114", "60"] },

  // QURAN — Advanced
  { id: 11, category: "Quran", difficulty: "Advanced", question: "Which surah has no Bismillah at the beginning?", answer: "At-Tawbah", options: ["Al-Anfal", "At-Tawbah", "Al-Fath", "Al-Hujurat"] },
  { id: 12, category: "Quran", difficulty: "Advanced", question: "How many times is the word 'Quran' mentioned in the Quran?", answer: "70", options: ["57", "70", "99", "114"] },
  { id: 13, category: "Quran", difficulty: "Advanced", question: "Which surah contains the Verse of the Throne (Ayat al-Kursi)?", answer: "Al-Baqara", options: ["Al-Imran", "Al-Baqara", "An-Nisa", "Al-Maida"], explanation: "Ayat al-Kursi is verse 255 of Surah Al-Baqara" },
  { id: 14, category: "Quran", difficulty: "Advanced", question: "What is the longest verse in the Quran called?", answer: "Ayat al-Dayn (2:282)", options: ["Ayat al-Kursi", "Ayat al-Dayn (2:282)", "Al-Mu'awwidhatayn", "Ayat an-Nur"] },
  { id: 15, category: "Quran", difficulty: "Advanced", question: "Which surah mentions the creation of humans from a clot of blood?", answer: "Al-Alaq", options: ["Al-Baqara", "Al-Mu'minun", "Al-Alaq", "An-Nahl"] },

  // HADITH — Beginner
  { id: 16, category: "Hadith", difficulty: "Beginner", question: "Hadith are the sayings and actions of which Prophet?", answer: "Muhammad (SAW)", options: ["Ibrahim (AS)", "Musa (AS)", "Isa (AS)", "Muhammad (SAW)"] },
  { id: 17, category: "Hadith", difficulty: "Beginner", question: "What does 'Sunnah' mean?", answer: "The way/practice of the Prophet", options: ["Prayer", "Fasting", "The way/practice of the Prophet", "Charity"] },
  { id: 18, category: "Hadith", difficulty: "Beginner", question: "Which book of hadith is considered the most authentic?", answer: "Sahih al-Bukhari", options: ["Muwatta", "Sahih al-Bukhari", "Sunan Abu Dawud", "Musnad Ahmad"] },
  { id: 19, category: "Hadith", difficulty: "Beginner", question: "How many pillars of Islam are there?", answer: "Five", options: ["Three", "Four", "Five", "Six"] },
  { id: 20, category: "Hadith", difficulty: "Beginner", question: "What is the first pillar of Islam?", answer: "Shahada (Declaration of Faith)", options: ["Salah", "Zakat", "Shahada (Declaration of Faith)", "Hajj"] },

  // HADITH — Intermediate
  { id: 21, category: "Hadith", difficulty: "Intermediate", question: "The hadith 'Actions are judged by intentions' is narrated by which companion?", answer: "Umar ibn al-Khattab (RA)", options: ["Abu Bakr (RA)", "Umar ibn al-Khattab (RA)", "Ali ibn Abi Talib (RA)", "Uthman (RA)"] },
  { id: 22, category: "Hadith", difficulty: "Intermediate", question: "According to hadith, how many times should a Muslim eat?", answer: "Fill one-third with food, one-third drink, one-third air", options: ["Eat until full", "Fill one-third with food, one-third drink, one-third air", "Eat twice daily", "Eat only at night"] },
  { id: 23, category: "Hadith", difficulty: "Intermediate", question: "What does the Prophet (SAW) say about seeking knowledge?", answer: "It is obligatory on every Muslim", options: ["Only for scholars", "Optional", "It is obligatory on every Muslim", "Only for men"] },
  { id: 24, category: "Hadith", difficulty: "Intermediate", question: "Which companion compiled the first collection of hadiths?", answer: "Abd Allah ibn Amr (RA)", options: ["Abu Hurairah", "Abd Allah ibn Amr (RA)", "Imam Bukhari", "Anas ibn Malik"] },
  { id: 25, category: "Hadith", difficulty: "Intermediate", question: "According to a famous hadith, what are the two things that will not lead you astray?", answer: "Quran and Sunnah", options: ["Quran and Prayer", "Quran and Sunnah", "Prayer and Fasting", "Fasting and Charity"] },

  // HADITH — Advanced
  { id: 26, category: "Hadith", difficulty: "Advanced", question: "What is the hadith about smiling?", answer: "Smiling at your brother is an act of charity (sadaqah)", options: ["Smiling is sunnah only at Eid", "Smiling at your brother is an act of charity (sadaqah)", "Only smile at family", "Smiling is disliked in Islam"] },
  { id: 27, category: "Hadith", difficulty: "Advanced", question: "The Forty Hadith of Imam Nawawi begins with which hadith?", answer: "Actions are judged by intentions", options: ["The halal is clear", "Actions are judged by intentions", "Leave what does not concern you", "The religion is sincerity"] },

  // SEERAH — Beginner
  { id: 28, category: "Seerah", difficulty: "Beginner", question: "In which city was Prophet Muhammad (SAW) born?", answer: "Makkah", options: ["Madinah", "Makkah", "Taif", "Jerusalem"] },
  { id: 29, category: "Seerah", difficulty: "Beginner", question: "What year is known as the Year of the Elephant?", answer: "570 CE", options: ["610 CE", "622 CE", "570 CE", "632 CE"] },
  { id: 30, category: "Seerah", difficulty: "Beginner", question: "What was the name of Prophet Muhammad's (SAW) mother?", answer: "Amina bint Wahb", options: ["Khadijah", "Fatima", "Amina bint Wahb", "Maryam"] },
  { id: 31, category: "Seerah", difficulty: "Beginner", question: "What was the name of the first wife of Prophet Muhammad (SAW)?", answer: "Khadijah (RA)", options: ["Aisha", "Khadijah (RA)", "Fatima", "Zainab"] },
  { id: 32, category: "Seerah", difficulty: "Beginner", question: "At what age did Prophet Muhammad (SAW) receive the first revelation?", answer: "40", options: ["25", "30", "40", "45"] },

  // SEERAH — Intermediate
  { id: 33, category: "Seerah", difficulty: "Intermediate", question: "What is the name of the cave where the first revelation came?", answer: "Cave Hira", options: ["Cave Thawr", "Cave Hira", "Cave of Quba", "Mount Uhud"] },
  { id: 34, category: "Seerah", difficulty: "Intermediate", question: "What was Prophet Muhammad's (SAW) nickname meaning 'The Trustworthy'?", answer: "Al-Amin", options: ["Al-Sadiq", "Al-Amin", "Al-Karim", "Al-Hafiz"] },
  { id: 35, category: "Seerah", difficulty: "Intermediate", question: "In which year did the Hijra (migration) to Madinah take place?", answer: "622 CE", options: ["610 CE", "615 CE", "622 CE", "630 CE"] },
  { id: 36, category: "Seerah", difficulty: "Intermediate", question: "What was the name of Prophet Muhammad's (SAW) grandfather who raised him?", answer: "Abdul Muttalib", options: ["Abu Talib", "Khadijah's father", "Abdul Muttalib", "Abu Lahab"] },
  { id: 37, category: "Seerah", difficulty: "Intermediate", question: "Which battle was the first major battle of Islam?", answer: "Battle of Badr", options: ["Battle of Uhud", "Battle of Badr", "Battle of Khandaq", "Battle of Hunayn"] },

  // SEERAH — Advanced
  { id: 38, category: "Seerah", difficulty: "Advanced", question: "How long did the Prophet (SAW) live in Makkah after receiving revelation before migrating?", answer: "13 years", options: ["3 years", "7 years", "13 years", "20 years"] },
  { id: 39, category: "Seerah", difficulty: "Advanced", question: "What was the Treaty of Hudaybiyyah?", answer: "A peace treaty between Muslims and Quraysh", options: ["A military alliance", "A peace treaty between Muslims and Quraysh", "A trade agreement", "A treaty with Byzantines"] },
  { id: 40, category: "Seerah", difficulty: "Advanced", question: "In which year was the Farewell Pilgrimage (Hajjat al-Wida)?", answer: "632 CE", options: ["628 CE", "630 CE", "632 CE", "634 CE"] },

  // FIQH — Beginner
  { id: 41, category: "Fiqh", difficulty: "Beginner", question: "How many daily prayers (Salah) must every Muslim perform?", answer: "5", options: ["3", "4", "5", "6"] },
  { id: 42, category: "Fiqh", difficulty: "Beginner", question: "In which direction do Muslims pray?", answer: "Towards the Kaaba (Qibla)", options: ["East", "West", "Towards the Kaaba (Qibla)", "North"] },
  { id: 43, category: "Fiqh", difficulty: "Beginner", question: "What must a Muslim do before praying?", answer: "Make Wudu (ablution)", options: ["Fast", "Make Wudu (ablution)", "Wear white clothes", "Read Quran"] },
  { id: 44, category: "Fiqh", difficulty: "Beginner", question: "What is Zakat?", answer: "Obligatory charity (almsgiving)", options: ["Voluntary prayer", "Fasting", "Obligatory charity (almsgiving)", "Pilgrimage"] },
  { id: 45, category: "Fiqh", difficulty: "Beginner", question: "What is the minimum amount of gold one must have to pay Zakat?", answer: "85 grams (Nisab)", options: ["50 grams", "85 grams (Nisab)", "100 grams", "200 grams"] },

  // FIQH — Intermediate
  { id: 46, category: "Fiqh", difficulty: "Intermediate", question: "What invalidates the fast in Ramadan?", answer: "Eating or drinking intentionally", options: ["Forgetting and eating by mistake", "Eating or drinking intentionally", "Having a medical injection", "Brushing teeth without swallowing"] },
  { id: 47, category: "Fiqh", difficulty: "Intermediate", question: "How many Rak'at are in the Fajr prayer?", answer: "2", options: ["2", "3", "4", "6"] },
  { id: 48, category: "Fiqh", difficulty: "Intermediate", question: "What is Ghusl?", answer: "Full ritual bath required after major ritual impurity", options: ["Washing hands", "Full ritual bath required after major ritual impurity", "Ablution before prayer", "Washing feet only"] },

  // FIQH — Advanced
  { id: 49, category: "Fiqh", difficulty: "Advanced", question: "What is the ruling (hukm) on eating pork in Islam?", answer: "Haram (strictly forbidden)", options: ["Makruh (disliked)", "Halal if cooked", "Haram (strictly forbidden)", "Mubah (permissible)"] },
  { id: 50, category: "Fiqh", difficulty: "Advanced", question: "What is the concept of 'Ijma' in Islamic jurisprudence?", answer: "Consensus of Islamic scholars", options: ["Individual opinion", "Analogy", "Consensus of Islamic scholars", "Holy text"] },

  // ISLAMIC MANNERS — Beginner
  { id: 51, category: "Islamic Manners", difficulty: "Beginner", question: "What should a Muslim say when greeting another Muslim?", answer: "Assalamu Alaikum", options: ["Hello", "Good morning", "Assalamu Alaikum", "Marhaba"] },
  { id: 52, category: "Islamic Manners", difficulty: "Beginner", question: "What should a Muslim say before eating?", answer: "Bismillah", options: ["Alhamdulillah", "Bismillah", "SubhanAllah", "MashaAllah"] },
  { id: 53, category: "Islamic Manners", difficulty: "Beginner", question: "What should a Muslim say after sneezing?", answer: "Alhamdulillah", options: ["Bismillah", "SubhanAllah", "Alhamdulillah", "Astaghfirullah"] },
  { id: 54, category: "Islamic Manners", difficulty: "Beginner", question: "With which hand should Muslims eat?", answer: "Right hand", options: ["Left hand", "Right hand", "Either hand", "Both hands together"] },

  // ISLAMIC MANNERS — Intermediate
  { id: 55, category: "Islamic Manners", difficulty: "Intermediate", question: "What should a Muslim say when they see something they admire?", answer: "MashaAllah", options: ["SubhanAllah", "Alhamdulillah", "MashaAllah", "Allahu Akbar"] },
  { id: 56, category: "Islamic Manners", difficulty: "Intermediate", question: "What is the Islamic greeting response to 'Assalamu Alaikum'?", answer: "Wa Alaikum Assalam", options: ["Hello back", "Wa Alaikum Assalam", "Jazakallah", "Insha Allah"] },
  { id: 57, category: "Islamic Manners", difficulty: "Intermediate", question: "What is the proper Islamic manner when entering a mosque?", answer: "Enter with right foot and say a dua", options: ["Enter quietly with any foot", "Announce arrival", "Enter with right foot and say a dua", "Remove shoes at the entrance only"] },

  // STORIES OF PROPHETS — Beginner
  { id: 58, category: "Stories of Prophets", difficulty: "Beginner", question: "Which Prophet built the Ark to save people and animals from a great flood?", answer: "Nuh (AS)", options: ["Ibrahim (AS)", "Nuh (AS)", "Musa (AS)", "Isa (AS)"] },
  { id: 59, category: "Stories of Prophets", difficulty: "Beginner", question: "Which Prophet was thrown into the fire but was not harmed?", answer: "Ibrahim (AS)", options: ["Nuh (AS)", "Ibrahim (AS)", "Ismail (AS)", "Lut (AS)"] },
  { id: 60, category: "Stories of Prophets", difficulty: "Beginner", question: "Which Prophet could speak to birds and animals?", answer: "Sulayman (AS)", options: ["Dawud (AS)", "Sulayman (AS)", "Isa (AS)", "Idris (AS)"] },
  { id: 61, category: "Stories of Prophets", difficulty: "Beginner", question: "Which Prophet was swallowed by a whale?", answer: "Yunus (AS)", options: ["Yusuf (AS)", "Yunus (AS)", "Ayyub (AS)", "Zakariyya (AS)"] },
  { id: 62, category: "Stories of Prophets", difficulty: "Beginner", question: "Which Prophet was sold into slavery by his brothers?", answer: "Yusuf (AS)", options: ["Ismail (AS)", "Yusuf (AS)", "Ishaaq (AS)", "Yaqub (AS)"] },

  // STORIES OF PROPHETS — Intermediate
  { id: 63, category: "Stories of Prophets", difficulty: "Intermediate", question: "How many Prophets are mentioned by name in the Quran?", answer: "25", options: ["12", "20", "25", "40"] },
  { id: 64, category: "Stories of Prophets", difficulty: "Intermediate", question: "Which Prophet was given the Injil (Gospel)?", answer: "Isa (AS)", options: ["Musa (AS)", "Dawud (AS)", "Isa (AS)", "Muhammad (SAW)"] },
  { id: 65, category: "Stories of Prophets", difficulty: "Intermediate", question: "Which Prophet was given the Zabur (Psalms)?", answer: "Dawud (AS)", options: ["Ibrahim (AS)", "Musa (AS)", "Dawud (AS)", "Sulayman (AS)"] },
  { id: 66, category: "Stories of Prophets", difficulty: "Intermediate", question: "Which Prophet was given the Torah?", answer: "Musa (AS)", options: ["Ibrahim (AS)", "Musa (AS)", "Isa (AS)", "Nuh (AS)"] },
  { id: 67, category: "Stories of Prophets", difficulty: "Intermediate", question: "Which Prophet built the Kaaba together with his son?", answer: "Ibrahim (AS) and Ismail (AS)", options: ["Nuh and Shem", "Ibrahim (AS) and Ismail (AS)", "Sulayman and his workers", "Adam (AS) alone"] },

  // STORIES OF PROPHETS — Advanced
  { id: 68, category: "Stories of Prophets", difficulty: "Advanced", question: "Which Prophet's story is told most extensively in the Quran across many surahs?", answer: "Musa (AS)", options: ["Ibrahim (AS)", "Yusuf (AS)", "Musa (AS)", "Isa (AS)"] },
  { id: 69, category: "Stories of Prophets", difficulty: "Advanced", question: "What was the miracle given to Prophet Musa (AS)?", answer: "His staff turning into a serpent and parting the sea", options: ["Bringing the dead to life", "His staff turning into a serpent and parting the sea", "Speaking from the cradle", "Healing the sick"] },
  { id: 70, category: "Stories of Prophets", difficulty: "Advanced", question: "Which Prophet was known for extreme patience while suffering severe illness?", answer: "Ayyub (AS)", options: ["Yunus (AS)", "Yusuf (AS)", "Ayyub (AS)", "Zakariyya (AS)"] },
];
