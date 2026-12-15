// Mousey's onboarding tour, staged as a visual novel: the user hired her and
// this is her first shift in the workshop. Speech, asterisked thoughts,
// narration, and sound effects are separate line kinds so the engine can
// style them like a VN dialogue box. Five quizzes play as choice menus.
// Anchors name data-tut ids on real drawer controls; the engine spotlights
// them through the dimmed overlay.

export type VnLineKind = "speech" | "thought" | "prose" | "sfx";

// Sprite set slugs; one webp each under assets/branding/expressions. The -2
// entries are pose variations: happy/excited-2 are finger-raised teaching
// poses (the originals wave / clench fists), determined is the podium point,
// determined-2 the finger-raised lecture.
export type MouseyExpression =
  | "neutral" | "happy" | "happy-2" | "excited" | "excited-2"
  | "embarrassed" | "nervous" | "dizzy" | "deadpan" | "devastated"
  | "smug" | "determined" | "determined-2" | "wince" | "shifty" | "pleading"
  | "scared" | "mischief" | "soft"
  // Intro prop, not a face: the shaking box she bursts out of (via poof.gif).
  | "cardboard";

export interface VnLine {
  readonly kind: VnLineKind;
  readonly text: string;
  // Sprite swap when this line reveals; carries over until the next change.
  readonly expr?: MouseyExpression;
  // One-shot sprite stunt fired when this line reveals.
  readonly anim?: "fall";
}

const s = (text: string, expr?: MouseyExpression): VnLine => ({ kind: "speech", text, ...(expr ? { expr } : {}) });
const t = (text: string, expr?: MouseyExpression): VnLine => ({ kind: "thought", text, ...(expr ? { expr } : {}) });
const p = (text: string, expr?: MouseyExpression): VnLine => ({ kind: "prose", text, ...(expr ? { expr } : {}) });
const fx = (text: string, expr?: MouseyExpression, anim?: "fall"): VnLine => ({ kind: "sfx", text, ...(expr ? { expr } : {}), ...(anim ? { anim } : {}) });

export interface TutQuizOption {
  readonly text: string;
  readonly correct?: boolean;
}

interface TutStepBase {
  // data-tut id of the drawer control to spotlight. Omit for a plain card.
  readonly anchor?: string;
}

export interface TutSayStep extends TutStepBase {
  readonly kind: "say";
  readonly lines: readonly VnLine[];
}

export interface TutQuizStep extends TutStepBase {
  readonly kind: "quiz";
  readonly id: string;
  // Flavor plus the question itself, ending on the question speech line.
  readonly lines: readonly VnLine[];
  readonly options: readonly TutQuizOption[];
  // Her explanation after answering, right or wrong.
  readonly why: string;
}

export type TutStep = TutSayStep | TutQuizStep;

// Reaction beats the engine plays before the why line.
export const VERDICT_RIGHT: readonly VnLine[] = [fx("*happy tail flick!*", "happy"), s("정답! 에헤헤~", "happy")];
export const VERDICT_WRONG: readonly VnLine[] = [fx("*squeak.*", "devastated"), s("아-아니야...", "devastated")];

export const TUTORIAL_STEPS: readonly TutStep[] = [
  {
    kind: "say",
    lines: [
      p("드로어가 스르륵 열린다. 안에선 뭔가 작은 게 이미 거대한 인덱스 카드 더미와 씨름 중이다.", "cardboard"),
      fx("*fwump. fwumpfwump.*", "cardboard"),
      s("와!! ...아-앗. 왔구나! 아-안녕! 난 마우시, 네 새 작업실 조수야. 처-첫 근무인데, 나 엄청 유능해. 카드는 못 본 걸로 해줘.", "dizzy"),
      t("매끄럽다, 마우시. 아주 매끄러워.", "devastated"),
    ],
  },
  {
    kind: "say",
    lines: [
      p("그녀가 옷을 털고 떨어진 카드를 넘기며 정리하기 시작한다. 야릇해 보이는 인사말과, 그냥 '고양이??'라고만 적힌 로어북 항목이 보인다.", "excited"),
      s("오오, 여기 할 게 진짜 많다. 에헤헤~", "excited"),
      s("흠흠. 그래서 내가 네 새 조수야. 고용하기 전에 내 이력서는 읽었지?", "smug"),
      t("이력서 안 읽었다.", "deadpan"),
      s("근데 이.. \"매뉴얼\"엔 오리엔테이션이 먼저래! 너한테 질문도 있어. 시험 아니야! ...그래. 아주 작은 시험이야.", "soft"),
    ],
  },

  // ── picking who and what she works on ──
  {
    kind: "say",
    anchor: "char-row",
    lines: [
      p("그녀가 헤더로 쪼르르 올라가 드롭다운을 자랑스럽게 톡톡 친다.", "smug"),
      s("난 대화할 수 있는 조수야! 이걸로 내가 읽을 캐릭터 카드를 골라. 옆의 작은 핀은 내가 읽어도 되는 채팅을 정하고, 그래서 '이 채팅'이라고 하면 네 채팅 목록을 뒤질 필요가 없어.", "happy-2"),
      t("틀리게 추측하면 엄청 창피하잖아. ...너 보니까... 흥미로운 채팅이 많네.", "shifty"),
    ],
  },
  {
    kind: "quiz",
    id: "q_focus",
    anchor: "char-row",
    lines: [
      p("그녀가 클립보드를 뒤집는다. 몸에 비해 살짝 크다.", "smug"),
      s("질문 하나! \"Seraphina\"랑의 그 이상한 채팅에 인사말을 추가해달라고 쳐. 뭐부터 세팅해?", "smug"),
    ],
    options: [
      { text: "드롭다운에서 \"Seraphina\"를 고르고 그 채팅을 고정", correct: true },
      { text: "아무것도, 어떤 채팅인지 냄새로 안다" },
      { text: "채팅 전체를 메시지 칸에 붙여넣기" },
      { text: "찾기 쉽게 채팅 이름을 '이상한 거'로 바꾸기" },
    ],
    why: "기술적으론 캐릭터나 채팅을 꼭 고를 필요는 없는데, 찾느라 토큰을 좀 써야 해. 그냥 고정해두는 게 나아!",
  },
  {
    kind: "say",
    anchor: "conn",
    lines: [
      p("그녀가 연결 선택기 쪽으로 뛰어내리다 얼굴부터 착지한다."),
      fx("*thump.*", "dizzy"),
      s("으아 씨", "dizzy"),
      s("아하하! 나 괜찮아!", "soft"),
      s("여기서 내 모델을 골라. 기억력 큰 강한 걸로 줘, 256k 컨텍스트 이상이면 편해. 작은 컨텍스트는 자기가 뭐 하던지 까먹고, 그럼 둘 다 슬퍼져.", "happy-2"),
    ],
  },
  {
    kind: "say",
    anchor: "sessions",
    lines: [
      s("나랑의 대화는 \"세션\"이야! 목록 버튼으로 세션을 찾고, 플러스 버튼으로 새 세션을 만들어.", "happy"),
      t("내가 걔네 ChatGPT가 돼줄게!", "happy"),
    ],
  },

  // ── talking to her ──
  {
    kind: "say",
    anchor: "composer",
    lines: [
      s("그리고 나한테는 바로 여어기 아래에서 말 걸면 돼!", "happy"),
    ],
  },
  {
    kind: "say",
    anchor: "composer",
    lines: [
      p("그녀가 자세를 바로 한다. 거울 보고 연습한 게 분명한 대목이다.", "determined-2"),
      fx("*BAM!*", "determined"),
      p("작은 손이 책상을 탁 친다. 그러고 방 건너편을 가리킨다."),
      s("중요! 말은 싸니까 난 말로 안 해! 말 안 해! 난 🌟도구🌟로 네 걸 바꿔. 그 도구를 쓰고 나면 \"작업실(Workshop)\"에 변경 기록이 남아!", "determined"),
    ],
  },
  // ── the workshop ──
  {
    kind: "say",
    anchor: "workshop",
    lines: [
      s("이 버튼이 작업실이야! 내가 바꾼 건 전부 '이전/이후' 카드로 여기 떨어져, 옛 텍스트랑 새 텍스트가 나란히. 카드 하나만 되돌리거나, 세션 전체를 한 번에 되돌릴 수 있어. 그러니 내가 넘어져도...", "happy-2"),
      fx("*wobble... wobble...AAAA*", "nervous", "fall"),
      s("...영원히 망가지는 건 없어. 쥐 방지 처리됐어. 방금 확인했어.", "smug"),
    ],
  },
  {
    kind: "quiz",
    id: "q_tools",
    anchor: "workshop",
    lines: [
      s("질문 둘! 내가 '완료! 인사말 다시 썼어~'라고 하면, 변경은 어디서 봐?", "smug"),
    ],
    options: [
      { text: "작업실에서!", correct: true },
      { text: "아무도 모를 거야." },
      { text: "디스코드에 물어봐." },
      { text: "그녀는 거짓말 중이다." },
    ],
    why: "내 모든 수정은 작업실에 되돌릴 수 있는 변경 기록을 남겨!",
  },
  {
    kind: "quiz",
    id: "q_revert",
    anchor: "workshop",
    lines: [
      s("질문 셋! 내가 수정 다섯 개 했다 치자. 넷은 훌륭한데 하나가 인류에 대한 범죄야. 어떻게 해?", "smug"),
    ],
    options: [
      { text: "작업실을 열고 그 수정을 되돌리기", correct: true },
      { text: "세션을 삭제하기, 그럼 전부 취소됨" },
      { text: "채팅에서 사과를 요구하며 열정적으로 욕하기" },
      { text: "키보드를 부수기" },
    ],
    why: "화내면 안 되는 거 알잖아.",
  },
  {
    kind: "say",
    anchor: "workshop",
    lines: [
      s("작업실엔 파일 탭도 있어. 그게 내 파일시스템이야! 읽을 걸 넣어주면, 내가 만든 것도—초안, 내보내기, 이미지 생성—다 거기 가. 파일 복사·이동·삭제·압축·압축해제 다 돼. 파일 변경은 작업실 되돌리기 기록엔 안 들어가.", "happy"),
      s("메모리 보관함과 채팅 링크 변경은 작업실에 들어가. 같은 값을 네가 직접 바꿨으면 되돌리기가 멈춰. 그리고 아직 링크가 걸린 채팅이 있으면 새 보관함은 남겨둬.", "neutral"),
      s("내 매뉴얼도 거기 docs 밑에 있어. 나 그거 읽어.", "smug"),
      t("대부분은.", "shifty"),
      s("전부 다!", "determined-2"),
    ],
  },

  // ── while she works ──
  {
    kind: "say",
    anchor: "composer",
    lines: [
      s("최적으로 가고 싶어?? 날 조종하거나 메시지를 대기열에 넣을 수 있어! 내가 일하는 중에 메시지 보내면 방향을 틀 수 있어!", "excited-2"),
      t("으하하 이거 OpenAI Codex에서 훔쳤어.", "mischief"),
    ],
  },
  {
    kind: "say",
    anchor: "compact",
    lines: [
      s("이 링은 우리가 컨텍스트를 얼마나 썼는지 보여줘. 에이전트 설정에서 자동 압축을 끄지 않는 한, 한계 근처에서 자동으로 압축해. 링을 클릭하면 언제든 수동 압축도 돼."),
      s("괜찮아! 아마도. 그래도 가능하면 피해!", "determined-2"),
    ],
  },

  // ── remembering things ──
  {
    kind: "say",
    anchor: "settings",
    lines: [
      p("그녀가 머리 옆을 톡톡 치다가 클립보드를 떨어뜨릴 뻔한다."),
      fx("*fumble... caught it!*", "dizzy"),
      s("난 agent.md라는 메모 파일을 파일 탭이나 이 설정 톱니에서 관리해. 매 세션 시작할 때 읽어. 그러니... 거기에 이상한 거 넣지 마.", "neutral"),
    ],
  },
  {
    kind: "quiz",
    id: "q_notes",
    anchor: "settings",
    lines: [
      s("질문 넷! 앞으로 모든 세션에서 내가 항상 영국식 영어로 대사를 쓰게 하고 싶어. 어디에 넣어?", "smug"),
    ],
    options: [
      { text: "그녀의 메모 파일 agent.md에", correct: true },
      { text: "채팅에서 한 번 말하고 기억하길 믿기" },
      { text: "amousepad에 기능으로 요청하기" },
      { text: "컴퓨터에 대고 크게 소리치기" },
    ],
    why: "agent.md를 직접 편집하거나, 나한테 대신 편집하라고 시켜도 돼!",
  },

  // ── making her yours ──
  {
    kind: "say",
    anchor: "settings",
    lines: [
      p("그녀가 소매 끝을 만지작거린다.", "embarrassed"),
      s("톱니엔 페르소나 상자도 있어. 그게... 나야. 내가 누구인지. 그리고 시스템 프롬프트 본문은 내가 어떻게 일하는지고. 둘 다 다시 써도 돼. 쥐소녀 부분까지도.", "embarrassed"),
      s("...", "pleading"),
    ],
  },
  {
    kind: "quiz",
    id: "q_persona",
    anchor: "settings",
    lines: [
      s("흠흠 아무튼, 질문 다섯! 마지막! 나 대신 Gabriel이라는 악마같고 엘드리치한 존재가 더 좋대. 어디서 바꿔?", "embarrassed"),
    ],
    options: [
      { text: "설정 톱니, 페르소나 상자에서", correct: true },
      { text: "메모 파일 agent.md에" },
      { text: "캐릭터 카드에서" },
      { text: "못 바꿔. 마우시는 영원해" },
    ],
    why: "...그래도 '마우시는 영원해'는 감정적으론 맞았어.",
  },
  {
    kind: "say",
    anchor: "settings",
    lines: [
      s("설정엔 옵션이 더 있어: 승인 창, 속도·메모리 한도, TPM/RPM 한도, 추론 강도.", "neutral"),
    ],
  },

  // ── comfort ──
  {
    kind: "say",
    anchor: "expand",
    lines: [
      s("좁아? 이 화살표로 드로어를 전체화면으로! Esc 누르면 원래대로. 난 어느 쪽이든 괜찮아.", "happy-2"),
      s("난 쥐야.", "happy-2"),
    ],
  },
  {
    kind: "say",
    lines: [
      p("그녀가 책상 위로 폴짝 오른다. 체크리스트가 드디어 전부 지워졌다.", "soft"),
      s("이게 다야! 헷갈리면 그냥 물어봐. '뭘 할 수 있어?', '저거 왜 깨졌어?', 'LumiRealm의 CSS를 SillyTavern으로 바꿔줘' 나 docs에 접근되고, 설명하는 게 내 일의 절반이야~", "soft"),
    ],
  },
];

export function tutorialQuizCount(): number {
  return TUTORIAL_STEPS.filter((st) => st.kind === "quiz").length;
}

// Finale scene by score. Dry, but encouraging. Mostly dry.
export function tutorialFinale(score: number, total: number): readonly VnLine[] {
  if (score >= total) {
    return [
      p("그녀가 클립보드를 본다. 그다음 너를. 그다음 다시 클립보드를.", "deadpan"),
      fx("*scribble scribble scribble*", "deadpan"),
      s(`${score} out of ${total}. A PERFECT score! I'm putting a gold star on your file. You may now operate the mouse~`, "excited"),
      p("그녀가 미친 듯이 키득대며 걸어간다.", "mischief"),
      fx("mwahaha MWAHHAHA", "mischief"),
    ];
  }
  if (score >= total - 2) {
    return [
      p("그녀가 클립보드를 본다. 그다음 너를. 그다음 다시 클립보드를.", "deadpan"),
      s(`${score} out of ${total}. W-we'll call that a warm-up lap! If you ever need a reminder, you can find me in the 3 dots menu thing at the top.`, "soft"),
      p("그녀가 읽을 수 없는 표정으로 너를 보고는 떠난다.", "soft")
    ];
  }
  return [
    p("그녀가 클립보드를 한참 보더니, 조용히 뒤집어 엎어둔다.", "deadpan"),
    t("넌 괜찮을 거야. 아마도. 난 여기 있을게.", "deadpan"),
    fx("*pat pat*", "deadpan"),
    p("그녀가 안심시키듯 토닥여준다.", "deadpan"),
  ];
}
