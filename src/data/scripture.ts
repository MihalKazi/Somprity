// Scripture passages shown with each fact-check, grouped by theme.
// Paraphrased translations; references are to well-known passages.
// TODO(team): have a scholar of each faith review wording before launch.

export type Faith = "islam" | "hindu" | "buddhist" | "christian";
export type Theme = "verify" | "speech" | "respect" | "neighbour";
export type Passage = { faith: Faith; text_bn: string; text_en: string; ref_bn: string; ref_en: string };

export const FAITHS: Faith[] = ["islam", "hindu", "buddhist", "christian"];

export const scripture: Record<Theme, Passage[]> = {
  verify: [
    { faith: "islam", text_bn: "কোনো খবর এলে তা যাচাই করে দেখো, যেন না জেনে কারও ক্ষতি না করো।", text_en: "If news comes to you, verify it, lest you harm people unknowingly.", ref_bn: "সূরা আল-হুজুরাত ৪৯:৬", ref_en: "Qur'an, Al-Hujurat 49:6" },
    { faith: "hindu", text_bn: "সত্যমেব জয়তে: সত্যেরই জয় হয়।", text_en: "Satyameva jayate: truth alone triumphs.", ref_bn: "মুণ্ডক উপনিষদ ৩.১.৬", ref_en: "Mundaka Upanishad 3.1.6" },
    { faith: "buddhist", text_bn: "শুধু শোনা কথা বা গুজবের ওপর ভর করে কিছু মেনে নিও না।", text_en: "Do not accept anything merely because of report or rumour.", ref_bn: "কালাম সুত্ত, অঙ্গুত্তর নিকায় ৩.৬৫", ref_en: "Kalama Sutta, Anguttara Nikaya 3.65" },
    { faith: "christian", text_bn: "যে প্রথমে নিজের কথা বলে, তাকেই ঠিক মনে হয়, যতক্ষণ না অন্যজন এসে যাচাই করে।", text_en: "The first to state his case seems right, until another comes and examines him.", ref_bn: "হিতোপদেশ ১৮:১৭", ref_en: "Proverbs 18:17" },
  ],
  speech: [
    { faith: "islam", text_bn: "যে বিষয়ে তোমার জ্ঞান নেই, তার পেছনে ছুটো না।", text_en: "Do not pursue that of which you have no knowledge.", ref_bn: "সূরা বনী ইসরাইল ১৭:৩৬", ref_en: "Qur'an, Al-Isra 17:36" },
    { faith: "hindu", text_bn: "যে কথা কাউকে উদ্বিগ্ন করে না, যা সত্য, প্রিয় ও কল্যাণকর, সেটিই বাক্যের তপস্যা।", text_en: "Words that cause no distress, truthful, pleasing and beneficial, are the discipline of speech.", ref_bn: "ভগবদ্গীতা ১৭.১৫", ref_en: "Bhagavad Gita 17.15" },
    { faith: "buddhist", text_bn: "যা সত্য ও কল্যাণকর, তা উপযুক্ত সময় বুঝে বলো।", text_en: "Speak what is true and beneficial, knowing the right time to say it.", ref_bn: "অভয় রাজকুমার সুত্ত, মজ্ঝিম নিকায় ৫৮", ref_en: "Abhaya Sutta, Majjhima Nikaya 58" },
    { faith: "christian", text_bn: "শুনতে তৎপর হও, বলতে ধীর হও।", text_en: "Be quick to listen, slow to speak.", ref_bn: "যাকোব ১:১৯", ref_en: "James 1:19" },
  ],
  respect: [
    { faith: "islam", text_bn: "অন্যরা যাদের উপাসনা করে, তাদের গালি দিও না।", text_en: "Do not insult those whom others worship.", ref_bn: "সূরা আল-আনআম ৬:১০৮", ref_en: "Qur'an, Al-An'am 6:108" },
    { faith: "hindu", text_bn: "সত্য এক, জ্ঞানীরা তাকে নানা নামে ডাকেন।", text_en: "Truth is one; the wise call it by many names.", ref_bn: "ঋগ্বেদ ১.১৬৪.৪৬", ref_en: "Rig Veda 1.164.46" },
    { faith: "buddhist", text_bn: "অন্যের ধর্মকে সম্মান করলে নিজের ধর্মের মর্যাদাও বাড়ে।", text_en: "By honouring other faiths, one honours one's own.", ref_bn: "সম্রাট অশোকের দ্বাদশ শিলালিপি", ref_en: "Rock Edict XII of Emperor Ashoka" },
    { faith: "christian", text_bn: "যতদূর তোমার ওপর নির্ভর করে, সবার সাথে শান্তিতে থাকো।", text_en: "As far as it depends on you, live at peace with everyone.", ref_bn: "রোমীয় ১২:১৮", ref_en: "Romans 12:18" },
  ],
  neighbour: [
    { faith: "islam", text_bn: "তোমাদের নানা জাতি ও গোত্রে ভাগ করেছি, যেন তোমরা একে অপরকে চিনতে পারো।", text_en: "We made you into nations and tribes so that you may know one another.", ref_bn: "সূরা আল-হুজুরাত ৪৯:১৩", ref_en: "Qur'an, Al-Hujurat 49:13" },
    { faith: "hindu", text_bn: "বসুধৈব কুটুম্বকম: সমগ্র পৃথিবী এক পরিবার।", text_en: "Vasudhaiva kutumbakam: the whole world is one family.", ref_bn: "মহা উপনিষদ ৬.৭২", ref_en: "Maha Upanishad 6.72" },
    { faith: "buddhist", text_bn: "মা যেমন সন্তানকে আগলে রাখে, তেমনি সব প্রাণীর প্রতি অসীম মৈত্রী রাখো।", text_en: "As a mother protects her only child, cultivate boundless love for all beings.", ref_bn: "করণীয় মেত্ত সুত্ত, সুত্ত নিপাত ১.৮", ref_en: "Karaniya Metta Sutta, Sutta Nipata 1.8" },
    { faith: "christian", text_bn: "তোমার প্রতিবেশীকে নিজের মতো ভালোবাসো।", text_en: "Love your neighbour as yourself.", ref_bn: "মার্ক ১২:৩১", ref_en: "Mark 12:31" },
  ],
};
