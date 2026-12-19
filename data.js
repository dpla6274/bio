/* =========================================================
   여기만 고치면 사이트 내용이 바뀝니다.
   - 사진/배너 이미지는 assets 폴더에 넣고 파일 이름만 적으세요.
   - 사진이 없으면 photo: "" 로 두면 회색 칸으로 나옵니다.
   - 프롬프트는 백틱(`) 사이에 줄바꿈 그대로 붙여넣으면 됩니다.
   ========================================================= */

const SITE = {
  handle: "@DPLA_6274",
  handleLink: "https://x.com/DPLA_6274",
  ask: "https://asked.kr/profile/DDPPLLAA?lang=ko",
  background: "assets/char.webp",

  /* 음악: mp3를 assets에 넣고 파일 이름을 적으세요. cover는 CD 케이스 그림 */
  music: { file: "assets/track.mp3", cover: "assets/cover.jpg" },

  /* MAIN 아래 캐릭터: 한 번 누르면 말풍선, 한 번 더 누르면 링크로 이동 */
  pair: {
    img: "assets/pair.webp",
    text: "We need to move. Now. North, then west.",
    url: "https://dpla6274.github.io/mRIo/",
  },

  /* MAIN 문구
     - [ ] 하나가 한 묶음(묶음 사이에 간격이 생김)
     - ==문장== 으로 감싸면 형광펜 */
  main: [
    ["==성인 여성==", "성인 여성만 받습니다."],
    ["==이유 없으면 플텍 안 풉니다.==", "제가 먼저 트친소 여는 일이 잘 없습니다.", "트친 원하시면 선팔+디엠 주세요 언제나 환영", "(՞ ̳・ᴗ・ ̳՞)"],
    ["==극오픈 | 반이입==", "==1T1D 및 추가 온리 배려 X==", "탐라 내 자연발생 온리만 배려해 드리는 편입니다."],
    ["로그, 짤뽑 + 기타", "케이브덕, 티팟, 유니챗 (+마리나라)"],
    ["==근친 등 비윤리적 소재 언급 O==", "스캇 제외 NG 없습니다."],
    ["FUB FREE, 재연결 O"],
  ],

  /* PROMPT
     페르소나 → 관련 캐릭터 순서.
     캐릭터를 추가하려면 { name, strip, photo, prompt, assets } 한 덩어리를 복사해서 붙이세요.
     strip = 좁은 띠 사진, photo = 펼친 띠·상세 사진(832×1216). strip을 비우면 photo를 씁니다.
     assets는 그 캐릭터의 ASSETS 버튼이 열 주소. */
  personas: [
    {
      name: "MARIA",
      strip: "",            // 좁은 띠에 보일 사진 (예: "assets/maria-strip.jpg")
      photo: "assets/maria standing.webp",            // 펼친 띠·상세 페이지 사진 832×1216 (예: "assets/maria.jpg")
      prompt: `1 girl,  ::adult, aged up::, mature female, skinny, slender, perfect face, perfect anatomy, pale skin, narrow face, black hair, long hair, 2::straight hair::, 2::blunt bangs::, 2::bangs::, black eyes, tareme, downturned eyes, 2::dead eyes::, thick eyebrows, straight eyebrows, narrow face, small breasts, 0.8::flat breasts::, -1.4::forehead::, `,
      characters: [
        { name: "VITTORIO", strip: "", photo: "assets/vittorio standing.webp", prompt: `1 boy, 2::adult, aged up::, mature male, muscular, 0.2::wide shoulders::, handsome, perfect face, perfect anatomy, black hair, short hair, hair slicked back, slicked back bangs, violet eyes, narrow eyes, 2::thin eyebrows::, a scar on mouth, ::tall::, emotionless, expressionless, 0.1::tan::, 

-2::thick eyebrows, curly hair, long hair::, -0.8::jitome, tsurime, long chin::, -0.5::fluffy hair::, -1::wide forehead::, 

suit jacket, necktie, suit vest, jacket, suit pants, dress shoes,`, assets: "https://caveduck.io/ko/share/characters/4dd9205a-b982-496f-9597-72c5ddfc8b49?rc=1qQMZ53X9o&_share_hash=" },
        { name: "LORENZO",  strip: "", photo: "", prompt: ``, assets: "" },
        { name: "NACHO",    strip: "", photo: "", prompt: ``, assets: "" },
      ],
    },
    {
      name: "ELŻA",
      strip: "",
      photo: "",
      prompt: ``,
      characters: [
        { name: "SLÍ", strip: "", photo: "", prompt: ``, assets: "" },
      ],
    },
  ],

  /* BANNERS
     pos: 배너 이미지에서 보일 위치 ("가로% 세로%"), 생략하면 가운데 */
  bannerLabel: "상시교환",
  banners: [
    { name: "빈계정", url: "https://p3e9k.naru.pub/#", img: "assets/p3e9k_1.jpg", pos: "50% 5%" },
    { name: "틸하트", url: "https://hearttoteal.lovable.app/", img: "assets/teal_1.jpg", pos: "50% 40%" },
    { name: "Secret Lucky Charm", url: "https://palely.me/@somed4y/", img: "https://lwudusogucvuiwglulzh.supabase.co/storage/v1/object/public/images/sites/fa060429-6f78-4da3-a2de-e12a84c5a968/sitebn_1792158424371.jpg" },
    { name: "쎄요", url: "https://luvinfo.me/90s", img: "assets/sseyo.jpg", pos: "50% 50%" },
  ],
};
