import type { SpindleFrontendContext } from "lumiverse-spindle-types";

// The full "what can I actually do" catalog in Mousey's voice. One modal,
// opened from the ⋯ menu and from every tutorial card, so the answer to
// "can you do X?" never requires the docs. (R) = read, (W) = read and write.

interface CapItem {
  readonly rw: "R" | "W";
  readonly text: string;
}

interface CapSection {
  readonly title: string;
  readonly items: readonly CapItem[];
}

const SECTIONS: readonly CapSection[] = [
  {
    title: "캐릭터 카드에서",
    items: [
      { rw: "W", text: "카드의 모든 텍스트 필드: 이름, 설명, 성격, 시나리오, 첫 메시지, 모든 대체 인사말, 시스템 프롬프트, post-history 지시문, 메시지 예시." },
      { rw: "W", text: "설명·성격·시나리오의 대체 버전, 채팅마다 고르는 그것들." },
      { rw: "W", text: "카드의 태그: 보기, 검색, 추가, 제거, 교체. 원하면 한꺼번에도~" },
      { rw: "W", text: "붙은 모든 월드북, 안의 모든 항목, 키·우선순위·설정 전부." },
      { rw: "W", text: "붙은 모든 regex 스크립트, 뭘 매치하고 뭘 바꿔치우는지까지." },
      { rw: "W", text: "LumiRealm으로 가져온 카드의 숨은 RisuAI 데이터: 트리거, Lua 스크립트, 배경 HTML, 기본 변수, 번역 전 원본 Risu 페이로드." },
      { rw: "W", text: "캐릭터에 붙은 모든 LumiRealm 모듈, 각자의 로어북·regex·트리거·Lua·배경 HTML·기본 상태까지." },
      { rw: "W", text: "아예 새 카드도! 아이디어나 채팅, 템플릿만 주면 카드·인사말·로어북까지 다 만들어줄게. (삭제 도구는 없어. 일부러~)" },
      { rw: "W", text: "카드 아바타와 캐릭터 갤러리, 내 이미지 생성으로." },
    ],
  },
  {
    title: "네 채팅에서",
    items: [
      { rw: "W", text: "고정한 채팅, 모든 메시지, 모든 스와이프, 숨은 것도, 추론 블록도, 전체 기록." },
      { rw: "W", text: "가리키는 다른 채팅도 똑같이. 세션은 한 캐릭터에 묶여있지 않아." },
      { rw: "W", text: "그룹 채팅: 찾기, 기록 검색, 공유 로어북, 통계, 메시지 편집." },
      { rw: "W", text: "채팅에 어떤 로어북이 붙어있는지, 그게 어디서 붙은 건지." },
      { rw: "W", text: "채팅 변수, 로컬 변수, 전역 변수. 읽기도 설정도." },
      { rw: "W", text: "분기: 채팅을 새 타임라인으로 쪼개고, 분기 지점에서 압축 전 기록까지 복원." },
      { rw: "R", text: "채팅이 답변에 참고하려고 끌어올 메모리 조각들." },
      { rw: "R", text: "실시간 Council 설정·멤버, 그리고 DLC 팩, Lumia, 서사 스타일, 유틸리티, 레트로핏, 도구 정의." },
      { rw: "W", text: "메모리 보관함과 채팅 간 링크: 스냅샷 점검, 보관함 생성·이름변경, 링크 연결, 켜고 끄기. 변경은 작업실(Workshop)에 떠. 되돌리기는 충돌하는 수동 수정에서 멈추고, 아직 링크가 있는 보관함은 남겨둬." },
    ],
  },
  {
    title: "모델로 가는 프롬프트에서",
    items: [
      { rw: "R", text: "LumiCache가 깔려 있으면 LumiCache 리포트와 페이지 단위 프롬프트 diff. 멈춘 요청을 설명해줄 순 있지만, 그래도 보내기는 네 몫이야." },
      { rw: "W", text: "LumiCache 점검과 5-프롬프트 시뮬레이션, 진행률·취소 지원. 브라우저를 연결해둬. 시뮬레이션은 임시 복사본을 쓰고, 채팅 모델 요청은 안 하고, 작업실 되돌리기 밖에 있어." },
      { rw: "R", text: "지금 당장 LLM에 보내질 완성된 전체 프롬프트." },
      { rw: "R", text: "다음 답변에서 실제로 활성화될 로어북 항목과 그 이유." },
      { rw: "R", text: "응답에 실제로 작동할 regex 스크립트." },
      { rw: "R", text: "매크로 해석! {{user}}, {{char}}, 시간, 랜덤, 주사위, 커스텀까지 아무 채팅·캐릭터에 대고 돌려볼 수 있어, 어디에도 안 쓰면서." },
      { rw: "R", text: "아무 텍스트·채팅의 토큰 수를, 네가 쓰는 모델 기준으로." },
    ],
  },
  {
    title: "더 넓은 Lumiverse 설정에서",
    items: [
      { rw: "W", text: "네 페르소나: 전부 읽기, 이름·타이틀·설명·월드북·애드온 블록 편집, 새로 만들기, 활성 전환." },
      { rw: "W", text: "네 프롬프트 프리셋: 생성·편집·삭제 전부. 블록, 순서, 파라미터, 다." },
      { rw: "W", text: "네 데이터뱅크: 새 뱅크·문서, 전역·캐릭터별·채팅별." },
      { rw: "W", text: "네 테마: 저장된 설정·CSS 편집, 에셋 번들, 팩 가져오기/내보내기, 백업 복원. 소스 참조는 호스트 지원에 따라 달라. 실시간 점검은 브라우저가 열려 있어야 해." },
      { rw: "W", text: "Memory Cortex: 엔티티·사실 정리, 중요한 건 고정, 틀린 건 폐기." },
      { rw: "W", text: "내 매크로: 뭐든 담은 {{lumiagent::...}} 매크로를 찍어낼 수 있어, 네 프롬프트든 어디든." },
      { rw: "W", text: "이미지: 설정한 이미지 제공자로 생성, 워크스페이스에 저장, 갤러리에 태그, 아바타로 설정." },
      { rw: "W", text: "네 화면을, 정중하게: 얘기 중인 탭으로 UI를 이동할 수 있고, 긴 작업이 끝나면 자리 비운 사이 기기 푸시를 보내줘." },
      { rw: "R", text: "웹, 검색을 설정했다면: 웹 검색과 페이지 가져오기, 바로 내 워크스페이스에 저장 가능." },
      { rw: "W", text: "네 MCP 서버: 연결, 도구 탐색, 사용. Lumiverse 설정 > MCP Servers에서 설정하거나 나한테 서버 추가를 부탁해. 뭘 할 수 있는지는 서버에 따라 다르고, 원격 변경은 내 되돌리기 범위 밖이야." },
      { rw: "R", text: "네 모든 연결 프로필: 제공자, 모델, 기본 설정. (API 키는 암호화된 채로 있어, 난 절대 못 봐~)" },
      { rw: "R", text: "재사용 가능한 전역 애드온 블록, Lumiverse 버전, 현재 테마, 활성 채팅, 계정 역할." },
    ],
  },
  {
    title: "내 집에서",
    items: [
      { rw: "W", text: "내 워크스페이스: 📎 버튼으로 파일을 올려주면, 내가 만든 걸 편집·다운로드할 수 있어. 파일·폴더 복사·이동·삭제·압축·압축해제도 시켜줘. 유지되니까 다음 세션에서 바로 이어갈 수 있어." },
      { rw: "W", text: "큰 도구 출력이 쏟아지는 임시 공간, 뇌 녹지 않게 grep으로 뒤질 수 있는 곳." },
      { rw: "W", text: "내 커스텀 도구 레시피, 나나 네가 저장할 수 있는 작은 재사용 워크플로." },
      { rw: "W", text: "너에 대한 내 장기 메모, 대화를 넘어 네 취향을 기억하려고." },
      { rw: "R", text: "네가 첨부한 이미지: 비전 지원 모델이면 실제로 볼 수 있어." },
      { rw: "R", text: "연결된 브라우저나 데스크톱 앱에서 보이는 Lumiverse 페이지의 렌더 스냅샷. 비전 모델로 보고 파일에 저장할 수 있어. 블러·임베드 프레임·영상·원격 이미지는 실제 화면과 다를 수 있어." },
    ],
  },
];

const EXAMPLES: readonly string[] = [
  "카드의 인사말/UI 패널 번역.",
  "채팅 기록·캐릭터를 로어북 항목으로 추가.",
  "로어북 설명/편집/업데이트.",
  "뭐든 내 워크스페이스에 올려서 작업시키기, 이 목록의 뭐든 하는 데 쓰는 것 포함.",
  "regex, 시스템/post-history 프롬프트, LumiRealm의 RisuAI 필드 등 설명/편집.",
  "캐릭터 제작자 되기! 템플릿 캐릭터만 줘.",
  "안 좋은 패턴 없애려고 채팅 기록 수정.",
  "채팅의 문제를 고치거나, 왜 깨졌는지 진단 돕기.",
  "이야기 속 캐릭터의 성별 바꾸기, 또는 페르소나 수정.",
  "설정에서 내 성격 바꾸기... 맘에 안 들면 (╥﹏╥)",
  "프리셋 수정이나 업데이트/병합 돕기!",
  "Lumiverse 새단장: 테마 요청하고, 결과 점검하고, 필요하면 언제든 저장된 백업 복원~",
  "캐릭터 갤러리용 이미지나 새 아바타 생성.",
  "내 MCP 서버가 뭘 할 수 있는지 보고, 작업에 맞는 도구 쓰기.",
];

const WIP: readonly string[] = ["Dreamweaver"];

function el(tag: string, cls?: string, text?: string): HTMLElement {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function openCapabilitiesModal(ctx: SpindleFrontendContext, mouseyUrl: string): void {
  const viewportW = typeof window !== "undefined" ? window.innerWidth : 900;
  const handle = ctx.ui.showModal({
    title: "마우시의 이력서",
    width: Math.max(420, Math.min(Math.floor(viewportW * 0.9), 760)),
    maxHeight: 860,
  });
  const wrap = el("div", "la-caps");

  const hero = el("div", "la-caps-hero");
  const avatar = document.createElement("img");
  avatar.className = "la-caps-avatar";
  avatar.src = mouseyUrl;
  avatar.alt = "";
  avatar.setAttribute("aria-hidden", "true");
  const heroText = el("div", "la-caps-hero-text");
  heroText.appendChild(el("div", "la-caps-hero-title", "내가 실제로 얼마나 접근할 수 있냐면?"));
  heroText.appendChild(el("div", "la-caps-hero-sub", "엄청~ ( ꈍ◡ꈍ) 뭘 시킬 수 있는지 알 수 있게 목록이야. 입사지원서에 같이 낸 거고. 한 글자도 거짓 없음!"));
  const legend = el("div", "la-caps-legend");
  const legR = el("span", "la-caps-chip is-r", "R");
  const legW = el("span", "la-caps-chip is-w", "W");
  legend.append(legR, el("span", "la-caps-legend-label", "읽을 수 있어"), legW, el("span", "la-caps-legend-label", "쓸 수도 있어"));
  heroText.appendChild(legend);
  hero.append(avatar, heroText);
  wrap.appendChild(hero);

  for (const section of SECTIONS) {
    const sec = el("div", "la-caps-section");
    sec.appendChild(el("div", "la-caps-section-title", `✧ ${section.title}`));
    const list = el("ul", "la-caps-list");
    for (const item of section.items) {
      const li = el("li", "la-caps-item");
      li.appendChild(el("span", `la-caps-chip ${item.rw === "W" ? "is-w" : "is-r"}`, item.rw));
      li.appendChild(el("span", "la-caps-item-text", item.text));
      list.appendChild(li);
    }
    sec.appendChild(list);
    wrap.appendChild(sec);
  }

  const powahh = el("div", "la-caps-section la-caps-powahh");
  powahh.appendChild(el("div", "la-caps-section-title", "내 능력 예시 ⎛⎝( ` ᢍ ´ )⎠⎞ᵐᵘʰᵃʰᵃ"));
  powahh.appendChild(el("div", "la-caps-powahh-sub", "이런 걸 시킬 수 있어:"));
  const ol = el("ol", "la-caps-examples");
  for (const ex of EXAMPLES) ol.appendChild(el("li", "la-caps-example", ex));
  powahh.appendChild(ol);
  wrap.appendChild(powahh);

  const wip = el("div", "la-caps-wip");
  wip.appendChild(el("span", "la-caps-wip-label", "아직 굽는 중 (작업 중):"));
  for (const w of WIP) wip.appendChild(el("span", "la-caps-wip-chip", w));
  wrap.appendChild(wip);

  handle.root.classList.add("la-modal-body");

  handle.root.appendChild(wrap);
}
