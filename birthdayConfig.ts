// Bütün mətnlər, şəkillər və musiqi buradan dəyişdirilir.
export interface Photo {
  src: string;
  caption?: string;
  order: number;
}

export const birthdayConfig = {
  name: "AYŞƏ",
  intro: {
    text: "Ayşə, sənin üçün kiçik bir sürprizim var…",
    button: "Sürprizi aç",
  },
  reveal: {
    lines: ["Ömür kitabımın ən gözəl səhifəsi,", "doğum günün mübarək! ❤️"],
    next: "Xatirələrə bax",
  },
  gallery: {
    title: "Xatirələr",
    next: "Tort sənin üçündür",
    // Real şəkilləri public/images qovluğuna atıb yolları burada dəyişin.
    photos: [
      { src: "/images/photo-1.svg", caption: "", order: 1 },
      { src: "/images/photo-2.svg", caption: "", order: 2 },
      { src: "/images/photo-3.svg", caption: "", order: 3 },
      { src: "/images/photo-4.svg", caption: "", order: 4 },
      { src: "/images/photo-5.svg", caption: "", order: 5 },
      { src: "/images/photo-6.svg", caption: "", order: 6 },
    ] as Photo[],
  },
  music: {
    src: "/music/birthday-song.mp3",
    title: "Ayşə üçün melodiya",
  },
  cake: {
    title: "Arzu et",
    hint: "Şamlara toxun",
    candles: 5,
    wish: "Ürəyində tutduğun bütün arzular gerçəkləşsin! ❤️",
    again: "Bir daha qeyd et",
    next: "Məktuba keç",
  },
  letter: {
    before: "Ən gözəl sözlərimi sənin üçün saxlamışam…",
    open: "Məktubu aç",
    next: "Davam et",
    paragraphs: [
      "Ömür kitabımın ən gözəl səhifəsi, doğum günün mübarək! ❤️",
      "Həyatın hər yeni səhifəsi sənə sevinc, xoşbəxtlik və gözəl xatirələr gətirsin. Üzündən təbəssüm, qəlbindən ümid heç vaxt əskik olmasın.",
      "Yaxşı ki, varsan, Ayşə. Sənə dünyanın ən gözəl günlərini arzulayıram!",
    ],
  },
  final: {
    lines: ["Bu gün sənin günündür.", "Həmişə belə gözəl gülümsə."],
    restart: "Yenidən yaşa",
  },
  ui: {
    loading: "Yüklənir…",
    musicMissing: "Musiqi faylı tapılmadı",
    close: "Bağla",
    prev: "Əvvəlki",
    nextPhoto: "Növbəti",
    play: "Oxut",
    pause: "Dayandır",
    mute: "Səsi bağla",
    unmute: "Səsi aç",
  },
};
