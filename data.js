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
  background: "assets/char_g.webp",

  /* 음악: mp3를 assets에 넣고 파일 이름을 적으세요. cover는 CD 케이스 그림 */
  music: { file: "assets/track.mp3", cover: "assets/cover.jpg" },

  /* MAIN 아래 캐릭터: 한 번 누르면 말풍선, 한 번 더 누르면 링크로 이동 */
  pair: {
    img: "assets/pair.webp",
    text: "We need to move. Now. North, then west.",
    url: "https://dpla6274.github.io/vittoRIa/",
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
     캐릭터를 추가하려면 { name, strip, photo, prompt, note, charPage } 한 덩어리를 복사해서 붙이세요.
     strip = 좁은 띠 사진, photo = 펼친 띠·상세 사진(832×1216). strip을 비우면 photo를 씁니다.
     charPage = CHAR PAGE 버튼이 열 주소, note = 상세 페이지 오른쪽 글. */
  promptLabel: "4.5/5 공용",
  personas: [
    {
      name: "MARIA",
      strip: "assets/chars/maria_strip.webp",       // 좁은 띠 사진
      photo: "assets/chars/maria_standing.webp",    // 펼친 띠·상세 사진
      prompt: `1 girl,  ::adult, aged up::, mature female, skinny, slender, perfect face, perfect anatomy, pale skin, narrow face, black hair, long hair, 2::straight hair::, 2::blunt bangs::, 2::bangs::, black eyes, tareme, 3::dead eyes::, thick eyebrows, straight eyebrows, narrow face, small breasts, 0.8::flat breasts::,

-1::wavy hair, curly hair, shiny eyes, tsurime, eye highlights::, -0.8::short bangs::, -0.7::small pupils::, -0.9::curvy, fat, puffy cheeks::,`,
      note: `흑발, 흑안, 앞머리
      dead eyes, tareme, 마른 몸
      
      쪼리아의 경우
      ==burned scar on one hand== 또는 ==full gloves==
      해주시면 감사하겠습니다... <3 `,                                     // 상세 페이지 오른쪽에 쓸 글 (줄바꿈 그대로, ==형광펜==)
      characters: [
        { name: "VITTORIO", strip: "assets/chars/vittorio_strip.webp", photo: "assets/chars/vittorio_standing.webp", prompt: `1 boy, 2::adult, aged up::, mature male, muscular, 0.2::wide shoulders::, handsome, perfect face, perfect anatomy, black hair, short hair, hair slicked back, slicked back bangs, violet eyes, narrow eyes, 2::thin eyebrows::, a scar on mouth, ::tall::, emotionless, expressionless, 0.1::tan::, 

-2::thick eyebrows, curly hair, long hair::, -0.8::jitome, tsurime, long chin::, -0.5::fluffy hair::, -1::wide forehead::, 

suit jacket, necktie, suit vest, jacket, suit pants, dress shoes,`, note: `흑발, 자안, 넘긴 머리
==입가의 흉터==, 까무잡잡한 피부(백인), 쓰리 피스 수트`,
          charPage: "https://caveduck.io/ko/share/characters/4dd9205a-b982-496f-9597-72c5ddfc8b49?rc=1qQMZ53X9o&_share_hash=" },
        { name: "LORENZO", strip: "assets/chars/lorenzo_strip.webp", photo: "assets/chars/lorenzo_standing.webp", prompt: `1 boy, 2::aged up, adult::, 2::mature male::, muscular, perfect face, perfect anatomy, silver hair, short hair, hair slicked back, 2::pale skin::, fair skin, blue eyes, narrow eyes, half-closed eyes, short face, handsome, very tall,   -2::long chin, long-shaped face, narrow face, forked eyebrows::,

necktie, white dress shirt, business suit, 1.5::suit vest, vest::, suit jacket, suit pants, dress shoes, formal wear, 3-piece suit,`, note: `은발, 청안, 넘긴 머리
쓰리 피스 수트`,
          charPage: "https://caveduck.io/ko/share/characters/2f5c6c29-f511-4107-b9a4-8e16b5c477c0?rc=1qQMZ53X9o&_share_hash=" },
        { name: "NACHO", strip: "assets/chars/nacho_strip.webp", photo: "assets/chars/nacho_standing.webp", prompt: `1 boy,  ::adult, aged up::, handsome, muscular, perfect face, perfect anatomy, black hair, middle-parted hair, parted bangs, short hair, yellow eyes, tsurime, thin eyebrows, burned scar on a eye to cheek, short face, ::tan::, 0.1::scar everywhere::, 0.6::wolf cut::, 2::tall::, 

 -2::long-shaped face, prominent chin::,

dress shirt, suit jacket, slacks, dress shoes, opened collar,`, note: `흑발, 금안, ==얼굴의 화상 흉터==
탄 피부, ==넥타이 죽어도 안 함==`,
          charPage: "https://caveduck.io/ko/share/characters/f4ffba34-daca-4c90-8b0d-3427a429e74d?rc=1qQMZ53X9o&_share_hash=" },
        { name: "СЕМЁН", strip: "assets/chars/semyon_strip.webp", photo: "assets/chars/semyon_standing.webp", prompt: `1 boy,  ::adult, aged up::, mature male, muscular, 0.5::curvy::, perfect face, perfect anatomy, pale skin, short hair, ::straight hair::, 0.2::wavy hair::, natural hair, 2::forehead::, long bangs, parted bangs, parted hair, pixie cut, -1.2::undercut, blunt bangs::, light blonde hair, grey eyes, 0.8::tareme, downturned eyes::, thin eyebrows, 1.5::cute face, round chin, short face::, long eyelashes, 0.9::thick::, 0.6::puffy cheeks::,


-0.4::jitome, tsurime::, -2::long chin, pointy chin, narrow face::, 

beige dress shirt, collared shirt, -1::necktie::, suit, suit pants, dress shoes,`, note: `금발, 회안, tareme`,
          charPage: "https://share.crack.wrtn.ai/21goimc" },
      ],
    },
    {
      name: "ELŽA",
      strip: "assets/chars/elza_strip.webp",
      photo: "assets/chars/elza_standing.webp",
      prompt: `1 girl, 2::aged up, adult::, mature female, slender, perfect face, perfect body, medium breasts, fair skin, blonde hair, fluffy hair, braided ponytail, curtained hair, pale green eyes, droopy eyebrows, 2::tired eyes::, mole under eye, tired, elegant, narrow face, hair over shoulder, 0.4::voluminous hair::, voluminous body,

loose white dress shirt, long sleeve shirt, black sleeveless inside, slacks, dress shoes,`,
      note: `금발, 땋아서 넘긴 머리
      C컵(ㅋ), ==눈물점==, 캐쥬얼 정장`,
      characters: [
        { name: "SLÍ", strip: "assets/chars/sli_strip.webp", photo: "assets/chars/sli_standing.webp", prompt: `1 boy,  2::adult, aged up::, mature male, muscular, broad shoulder, handsome, perfect face, perfect anatomy, 2::very short hair, short hair::, messy hair, dark brown hair, wavy hair, pale skin, a scar on nose,

big pilot sunglasses, 2::eyes hidden::, 2::black bandana on forehead, bandana under bangs::,

-2::long bangs, long hair::,

beige jumpsuit, workwear, long sleeve jumpsuit, black t-shirt inside, work boots,`, note: `갈발, 반다나

선글라스 쓴 얼굴:프롬프트 그대로
==선글라스 벗은 얼굴:brown eyes, tsurime==`,
          charPage: "https://caveduck.io/ko/share/characters/2dc711aa-75f0-426b-9ca6-096b1f4ac322?rc=1qQMZ53X9o&_share_hash=" },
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
    { name: "W", url: "https://wol-ai-chat.tistory.com/", img: "assets/W.jpg", pos: "50% 50%" },
    { name: "뉴", url: "https://wu4ayee.luv3r.me/", img: "assets/neu.jpg", pos: "50% 50%" },
  ],
};
