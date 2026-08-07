import React, { useState, useEffect, useRef } from 'react';

/* ============================================================
   토큰 시스템
   Color: 아이보리 베이스 + 딥 틸(안정/이완) vs 러스트(긴장/혐오) 대비
   Type: Noto Sans KR (고딕) 웨이트 변주만 사용
   Signature: 히어로의 "접근-후퇴" 애니메이션 게이지
   ============================================================ */

const C = {
  bg: '#FAF6EF',
  bgAlt: '#F2ECDF',
  card: '#FFFFFF',
  ink: '#2B2A26',
  inkSoft: '#6E6A60',
  inkFaint: '#A6A196',
  line: '#E4DDCC',
  teal: '#1F5D5B',
  tealSoft: '#E3EFEC',
  tealLine: '#BFDAD4',
  rust: '#C4622D',
  rustSoft: '#F8E8DC',
  rustLine: '#EBC5A6',
  gold: '#C9971F',
  goldSoft: '#F6EBD0',
  sage: '#7E9C86',
};

const FONT = "'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif";

/* ============================================================ */

const TABS = [
  { id: 'overview', label: '개요' },
  { id: 'terms', label: '용어 정리' },
  { id: 'problem', label: '문제 진단' },
  { id: 'framework', label: '이론적 틀' },
  { id: 'cases', label: '사례연구' },
  { id: 'apply', label: '적용 예시' },
  { id: 'implications', label: '시사점' },
];

export default function NegativeReinforcementSummary() {
  const [tab, setTab] = useState('overview');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div style={{ fontFamily: FONT, background: C.bg, color: C.ink, minHeight: '100vh' }}>
      <GlobalStyle />
      <Hero />
      <TabNav active={tab} onChange={setTab} />
      <main className="fade-panel" key={tab} style={{ maxWidth: 980, margin: '0 auto', padding: '8px 24px 80px' }}>
        {tab === 'overview' && <Overview />}
        {tab === 'terms' && <Terms />}
        {tab === 'problem' && <Problem />}
        {tab === 'framework' && <Framework />}
        {tab === 'cases' && <Cases />}
        {tab === 'apply' && <Apply />}
        {tab === 'implications' && <Implications />}
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================
   전역 스타일 / 애니메이션
   ============================================================ */
function GlobalStyle() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      body { margin: 0; }
      .fade-panel { animation: fadeUp .5s ease both; }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .reveal {
        opacity: 0;
        transform: translateY(14px);
        animation: fadeUp .6s ease forwards;
      }
      .r1 { animation-delay: .05s; }
      .r2 { animation-delay: .15s; }
      .r3 { animation-delay: .25s; }
      .r4 { animation-delay: .35s; }
      .r5 { animation-delay: .45s; }
      .r6 { animation-delay: .55s; }
      .card-hover { transition: transform .25s ease, box-shadow .25s ease; }
      .card-hover:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(43,42,38,0.08); }
      .tab-btn { transition: color .2s ease, background .2s ease; }
      ::selection { background: ${C.goldSoft}; }
      @media (max-width: 640px) {
        .grid-2 { grid-template-columns: 1fr !important; }
        .grid-3 { grid-template-columns: 1fr !important; }
      }
    `}</style>
  );
}

/* ============================================================
   히어로 — 시그니처: 접근-후퇴 게이지 애니메이션
   ============================================================ */
function ApproachRetreatGauge() {
  const [phase, setPhase] = useState('retreat'); // 'approach' | 'retreat'
  useEffect(() => {
    const id = setInterval(() => {
      setPhase((p) => (p === 'approach' ? 'retreat' : 'approach'));
    }, 1900);
    return () => clearInterval(id);
  }, []);

  const stimulusLeft = phase === 'approach' ? '24%' : '70%';

  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <div style={{
        position: 'relative', height: 64, borderRadius: 999,
        background: 'linear-gradient(90deg, rgba(31,93,91,0.10), rgba(196,98,45,0.10))',
        border: `1px solid ${C.line}`, overflow: 'hidden',
      }}>
        {/* 동물(고정) */}
        <div style={{
          position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
          width: 40, height: 40, borderRadius: '50%', background: C.teal,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 18, boxShadow: '0 2px 8px rgba(31,93,91,0.35)',
        }}>🐯</div>
        {/* 자극(이동) */}
        <div style={{
          position: 'absolute', left: stimulusLeft, top: '50%', transform: 'translateY(-50%)',
          transition: 'left 1.5s cubic-bezier(.4,0,.2,1)',
          width: 34, height: 34, borderRadius: '50%', background: C.rust,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 15, boxShadow: '0 2px 8px rgba(196,98,45,0.4)',
        }}>🧍</div>
      </div>
      <div style={{
        marginTop: 10, textAlign: 'center', fontSize: 13, fontWeight: 600,
        color: phase === 'approach' ? C.rust : C.teal, transition: 'color .4s ease',
        letterSpacing: '.02em',
      }}>
        {phase === 'approach' ? '접근 — 동물이 이완 신호를 유지' : '거리 확보 = 강화 (부적 강화)'}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header style={{
      background: `linear-gradient(180deg, ${C.bgAlt}, ${C.bg})`,
      borderBottom: `1px solid ${C.line}`, padding: '52px 24px 40px',
    }}>
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <div className="reveal r1" style={{
          display: 'inline-block', fontSize: 12, fontWeight: 700, letterSpacing: '.08em',
          color: C.teal, background: C.tealSoft, border: `1px solid ${C.tealLine}`,
          borderRadius: 999, padding: '5px 14px', marginBottom: 18,
        }}>ANIMALS · 2026, 16, 2206 · MDPI</div>

        <h1 className="reveal r2" style={{
          fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 800, lineHeight: 1.35, margin: '0 0 10px',
          letterSpacing: '-0.01em',
        }}>
          부적 강화를 다시 생각하다:<br />
          거리를 강화물로 삼는 구성주의적 접근
        </h1>
        <p className="reveal r3" style={{ fontSize: 15, color: C.inkSoft, margin: '0 0 6px' }}>
          Rethinking Negative Reinforcement in Zoo Animal Welfare — Heidenreich &amp; Pedersen (2026)
        </p>
        <p className="reveal r4" style={{ fontSize: 14.5, color: C.inkSoft, lineHeight: 1.7, maxWidth: 640, margin: '14px 0 28px' }}>
          공포·공격 행동은 대부분 <b style={{ color: C.ink }}>혐오 자극으로부터의 거리 확보</b>라는
          부적 강화로 유지된다. 이 논문은 그 거리 자체를 강화물로 삼아 새로운 행동을 형성하는
          절차가, 기존의 둔감화·역조건화보다 더 빠르고 복지 친화적일 수 있음을
          호랑이·오랑우탄 두 사례로 보인다.
        </p>

        <div className="reveal r5" style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
          <ApproachRetreatGauge />
          <div style={{ display: 'flex', gap: 18 }}>
            <StatChip big="42분" small="호랑이 · 8세션" color={C.teal} />
            <StatChip big="15분" small="오랑우탄 · 1세션" color={C.teal} />
          </div>
        </div>
      </div>
    </header>
  );
}

function StatChip({ big, small, color }) {
  return (
    <div style={{ textAlign: 'center', minWidth: 92 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color }}>{big}</div>
      <div style={{ fontSize: 11.5, color: C.inkFaint, marginTop: 2 }}>{small}</div>
    </div>
  );
}

/* ============================================================
   탭 내비게이션
   ============================================================ */
function TabNav({ active, onChange }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 10, background: 'rgba(250,246,239,0.92)',
      backdropFilter: 'blur(6px)', borderBottom: `1px solid ${C.line}`,
    }}>
      <div style={{
        maxWidth: 980, margin: '0 auto', display: 'flex', gap: 4, padding: '10px 24px',
        overflowX: 'auto',
      }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            className="tab-btn"
            onClick={() => onChange(t.id)}
            style={{
              border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              padding: '9px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 700,
              background: active === t.id ? C.teal : 'transparent',
              color: active === t.id ? '#fff' : C.inkSoft,
            }}
          >{t.label}</button>
        ))}
      </div>
    </nav>
  );
}

/* ============================================================
   섹션 공통 컴포넌트
   ============================================================ */
function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div style={{ margin: '36px 0 18px' }}>
      {eyebrow && <div style={{ fontSize: 12, fontWeight: 700, color: C.rust, letterSpacing: '.06em', marginBottom: 6 }}>{eyebrow}</div>}
      <h2 style={{ fontSize: 21, fontWeight: 800, margin: '0 0 8px' }}>{title}</h2>
      {desc && <p style={{ fontSize: 14, color: C.inkSoft, lineHeight: 1.7, margin: 0 }}>{desc}</p>}
    </div>
  );
}

function Card({ children, tint = 'card', style }) {
  const bgMap = { card: C.card, teal: C.tealSoft, rust: C.rustSoft, gold: C.goldSoft };
  const lineMap = { card: C.line, teal: C.tealLine, rust: C.rustLine, gold: '#E9D8A0' };
  return (
    <div className="card-hover" style={{
      background: bgMap[tint], border: `1px solid ${lineMap[tint]}`,
      borderRadius: 14, padding: '18px 20px', ...style,
    }}>{children}</div>
  );
}

function Pill({ children, color = C.teal, bg = C.tealSoft }) {
  return (
    <span style={{
      display: 'inline-block', fontSize: 11.5, fontWeight: 700, color, background: bg,
      borderRadius: 999, padding: '3px 11px', marginRight: 6, marginBottom: 6,
    }}>{children}</span>
  );
}

/* ============================================================
   1. 개요
   ============================================================ */
function Overview() {
  return (
    <div>
      <Card tint="gold" style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 10 }}>
          🙋 먼저, 쉬운 말로 설명하면
        </div>
        <p style={{ fontSize: 13.5, lineHeight: 1.85, margin: '0 0 12px' }}>
          동물이 무서워서 도망가거나 화나서 공격하는 건, <b>"그러면 무서운 게 사라진다"</b>는 걸
          이미 배웠기 때문이에요. 이 논문의 아이디어는 간단해요 —
          <b> 굳이 도망가거나 공격하지 않아도, 그냥 차분하게만 있어도 "무서운 게 사라지는" 보상을
          똑같이 주자</b>는 거예요. 그럼 동물은 힘들게 싸우거나 도망칠 필요 없이, 더 쉬운 방법으로
          똑같은 걸 얻을 수 있다는 걸 배우게 돼요.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: '11px 14px' }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, marginBottom: 3 }}>🐯 호랑이 — 무서운 게 "사람"이었던 경우</div>
            <p style={{ fontSize: 12.5, lineHeight: 1.7, margin: 0, color: C.inkSoft }}>
              사육사가 다가오면 으르렁대는 이유는, 으르렁대면 사육사가 물러나기 때문이에요.
              그래서 <b>"으르렁대지 않고 가만히 있어도" 사육사가 물러나주도록</b> 바꿨더니,
              굳이 으르렁댈 필요가 없어졌어요.
            </p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: '11px 14px' }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, marginBottom: 3 }}>🦧 오랑우탄 — 무서운 게 "공간"이었던 경우</div>
            <p style={{ fontSize: 12.5, lineHeight: 1.7, margin: 0, color: C.inkSoft }}>
              정전 때 무서운 일을 겪은 방에 다시 들어가길 거부했어요. 그 방 자체를 없앨 순
              없으니, <b>"방 안에서 잠깐이라도 차분하면 곧바로 안전한 곳으로 다시 나가게"</b>
              해줬더니, 조금씩 더 오래 머물러도 괜찮다는 걸 배웠어요.
            </p>
          </div>
        </div>
        <p style={{ fontSize: 12, color: C.inkFaint, lineHeight: 1.7, margin: '12px 0 0' }}>
          즉 "상"이 사탕이나 칭찬이 아니라 <b>"싫은 걸 치워주는 것"</b>이었다는 게 핵심이에요.
          아래부터는 이걸 학술적으로 좀 더 자세히 풀어드릴게요.
        </p>
      </Card>

      <SectionTitle
        eyebrow="핵심 논지"
        title="같은 결과라도, '접근'이 아닌 절차의 종류가 복지를 가른다"
        desc="공포·공격 행동을 만드는 것은 부적 강화라는 계약이다. 그 계약을 무시한 채 진정만 유도하면(둔감화·역조건화) 절차가 느리고 불완전해진다. 계약 자체 — 거리 — 를 강화물로 다루면 빠르고 지속적인 변화가 가능하다는 것이 이 논문의 핵심 주장이다."
      />

      <div className="grid-3 reveal r1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 22 }}>
        <Card tint="rust">
          <div style={{ fontSize: 13, fontWeight: 800, color: C.rust, marginBottom: 6 }}>문제</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>
            둔감화·역조건화는 거리 확보라는 유지 계약(contingency)을 건드리지 않은 채,
            그 위에 긍정적 강화를 겹쳐 쌓는다 → <b>중첩(superimposition)</b> 문제.
          </p>
        </Card>
        <Card tint="teal">
          <div style={{ fontSize: 13, fontWeight: 800, color: C.teal, marginBottom: 6 }}>대안</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>
            동물의 행동이 이미 얻고 있는 강화물 — <b>거리</b> — 을 그대로 사용해
            더 저비용의 새 행동을 형성한다. 구성주의 접근(Goldiamond) 틀 안에서 수행.
          </p>
        </Card>
        <Card tint="gold">
          <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 6 }}>결과</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>
            호랑이 42분(8세션), 오랑우탄 15분(1세션) 만에 회피·공격 행동이
            이완·친화 행동으로 전환. 재발 없이 유지.
          </p>
        </Card>
      </div>

      <Card style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>이 논문이 답하는 4가지 질문</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            ['왜 기존 방법이 실패하는가', '탈출/회피가 실제로 발생·성공하는 현장에서는 소거가 아니라 조작적 학습이 일어난다.'],
            ['부적 강화 = 강압인가', '아니다. "부정적"은 자극의 제거를 뜻할 뿐, 절차의 윤리성과 무관하다. 관건은 자유도(선택권).'],
            ['얼마나 빠른가', '기능적으로 정렬된 절차는 경쟁 계약이 없어 학습이 극도로 빨라진다(분 단위).'],
            ['일반 실무자도 할 수 있는가', '가능하다. 다만 정밀한 타이밍과 행동 지표 판독이라는 기술을 요구한다.'],
          ].map(([q, a], i) => (
            <div key={i} style={{ display: 'flex', gap: 12 }}>
              <div style={{
                minWidth: 22, height: 22, borderRadius: '50%', background: C.teal, color: '#fff',
                fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{q}</div>
                <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.6 }}>{a}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card tint="teal">
        <div style={{ fontSize: 13, fontWeight: 800, color: C.teal, marginBottom: 8 }}>감정에 대한 관점 전환</div>
        <p style={{ fontSize: 13.5, lineHeight: 1.75, margin: 0 }}>
          Layng의 계약 기술자(contingency descriptor) 관점: <b>공포</b>는 "혐오 자극에서 멀어지는 행동이
          부적 강화로 유지되는 상황"을, <b>공격</b>은 "혐오 자극을 밀어내는 행동이 부적 강화로 유지되는 상황"을
          기술하는 표지일 뿐이다. 즉 감정은 행동의 원인이 아니라 계약 상태를 알려주는 신호이며,
          개입의 초점은 내부 상태가 아니라 그 계약 자체를 바꾸는 데 있다.
        </p>
      </Card>
    </div>
  );
}

/* ============================================================
   2. 용어 정리 — 정적/부적 강화 vs 긍정/부정
   ============================================================ */
function QuadrantCell({ title, eng, desc, example, tint, big }) {
  const bgMap = { teal: C.tealSoft, rust: C.rustSoft, gold: C.goldSoft, plain: C.bgAlt };
  const lineMap = { teal: C.tealLine, rust: C.rustLine, gold: '#E9D8A0', plain: C.line };
  const inkMap = { teal: C.teal, rust: C.rust, gold: '#9C7A16', plain: C.inkSoft };
  return (
    <div style={{
      background: bgMap[tint], border: `1.5px solid ${lineMap[tint]}`, borderRadius: 14,
      padding: '16px 18px', position: 'relative',
    }}>
      {big && (
        <div style={{
          position: 'absolute', top: 12, right: 14, fontSize: 22, fontWeight: 900,
          color: inkMap[tint], opacity: 0.35,
        }}>{big}</div>
      )}
      <div style={{ fontSize: 14.5, fontWeight: 800, color: inkMap[tint] }}>{title}</div>
      <div style={{ fontSize: 11.5, color: C.inkFaint, fontStyle: 'italic', marginBottom: 8 }}>{eng}</div>
      <p style={{ fontSize: 12.5, lineHeight: 1.65, margin: '0 0 8px', color: C.ink }}>{desc}</p>
      <div style={{ fontSize: 12, color: C.inkSoft, background: 'rgba(255,255,255,0.55)', borderRadius: 8, padding: '6px 10px' }}>
        예: {example}
      </div>
    </div>
  );
}

function Terms() {
  return (
    <div>
      <SectionTitle
        eyebrow="용어 정리"
        title="정적 강화 · 부적 강화 — '긍정/부정'과는 다른 말입니다"
        desc="일상어의 '긍정적/부정적'은 '좋다/나쁘다'를 뜻하지만, 행동분석학의 '정적(positive)/부적(negative)'은 자극을 더하느냐(+) 빼느냐(−)를 뜻하는 수학적 표현입니다. 이 둘을 섞으면 이 논문의 핵심 논지(‘negative’라는 단어 자체가 오해를 만든다)를 거꾸로 이해하게 됩니다."
      />

      <Card tint="gold" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 8 }}>핵심 한 줄</div>
        <p style={{ fontSize: 14, lineHeight: 1.8, margin: 0, fontWeight: 600 }}>
          정적/부적 = <b>더하기(+) / 빼기(−)</b> 를 가리키는 말이고,<br />
          강화/처벌 = <b>행동이 늘어남 / 줄어듦</b> 을 가리키는 말입니다.<br />
          "좋다·나쁘다"는 이 네 단어 어디에도 들어 있지 않습니다.
        </p>
      </Card>

      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkFaint, marginBottom: 8 }}>
        2×2 매트릭스 — 자극을 더하는가(정적) / 빼는가(부적) × 행동이 느는가(강화) / 주는가(처벌)
      </div>
      <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        <QuadrantCell
          tint="teal" big="+ / ↑"
          title="정적 강화 (正的 强化)"
          eng="Positive Reinforcement"
          desc="행동 후 자극을 더해서(+) 그 행동이 늘어남."
          example="재주를 부리면 먹이를 준다 → 재주 부리는 행동이 늘어남"
        />
        <QuadrantCell
          tint="teal" big="− / ↑"
          title="부적 강화 (負的 强化)"
          eng="Negative Reinforcement"
          desc="행동 후 혐오 자극을 빼서(−) 그 행동이 늘어남. 이 논문의 핵심 개념."
          example="도망가면 무서운 대상이 사라진다 → 도망가는 행동이 늘어남"
        />
        <QuadrantCell
          tint="rust" big="+ / ↓"
          title="정적 처벌 (正的 處罰)"
          eng="Positive Punishment"
          desc="행동 후 혐오 자극을 더해서(+) 그 행동이 줄어듦."
          example="짖을 때 큰 소리를 낸다 → 짖는 행동이 줄어듦"
        />
        <QuadrantCell
          tint="rust" big="− / ↓"
          title="부적 처벌 (負的 處罰)"
          eng="Negative Punishment"
          desc="행동 후 좋아하는 것을 빼서(−) 그 행동이 줄어듦."
          example="문제 행동 시 장난감을 치운다 → 그 행동이 줄어듦"
        />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>번역어 비교 — 어느 쪽이 더 정확한가</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr>
                <th style={thStyle}>영어 원어</th>
                <th style={{ ...thStyle, background: C.tealSoft, color: C.teal }}>정적 / 부적 (학술 표준)</th>
                <th style={thStyle}>긍정 / 부정 (일상 표현)</th>
                <th style={thStyle}>실제 의미</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdStyle, fontWeight: 700 }}>Positive</td>
                <td style={{ ...tdStyle, background: C.tealSoft, fontWeight: 600, color: C.teal }}>정적(正的)</td>
                <td style={tdStyle}>긍정적 <span style={{ color: C.rust }}>(오해 소지)</span></td>
                <td style={tdStyle}>자극을 더함(+)</td>
              </tr>
              <tr style={{ background: C.bgAlt }}>
                <td style={{ ...tdStyle, fontWeight: 700 }}>Negative</td>
                <td style={{ ...tdStyle, background: C.tealSoft, fontWeight: 600, color: C.teal }}>부적(負的)</td>
                <td style={tdStyle}>부정적 <span style={{ color: C.rust }}>(오해 소지)</span></td>
                <td style={tdStyle}>자극을 뺌(−)</td>
              </tr>
              <tr>
                <td style={{ ...tdStyle, fontWeight: 700 }}>Reinforcement</td>
                <td style={{ ...tdStyle, background: C.tealSoft, fontWeight: 600, color: C.teal }} colSpan={2}>강화</td>
                <td style={tdStyle}>행동이 늘어남 (↑)</td>
              </tr>
              <tr style={{ background: C.bgAlt }}>
                <td style={{ ...tdStyle, fontWeight: 700 }}>Punishment</td>
                <td style={{ ...tdStyle, background: C.tealSoft, fontWeight: 600, color: C.teal }} colSpan={2}>처벌</td>
                <td style={tdStyle}>행동이 줄어듦 (↓)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.7, marginTop: 12, marginBottom: 0 }}>
          "긍정/부정"이라고 옮기면 "부정 강화 = 나쁜 강화"처럼 들려서, 마치 처벌과 같은 것으로
          오해되기 쉽습니다. 이 논문 Section 4.1이 정확히 이 문제를 다룹니다 — <b>"negative"라는
          단어가 일상어에서 갖는 부정적 뉘앙스가, 부적 강화를 학대·강압과 혼동하게 만드는
          가장 큰 걸림돌</b>이라는 것이 저자들의 지적입니다. 그래서 이 요약 UI 전체에서는
          학술 표준 표현인 "정적/부적 강화"를 사용합니다.
        </p>
      </Card>

      <Card tint="rust" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.rust, marginBottom: 8 }}>자주 하는 오해</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.9, color: C.ink }}>
          <li><b>부적 강화 = 처벌?</b> 아니오. 처벌은 행동을 줄이고, 부적 강화는 행동을 늘립니다. 방향이 반대입니다.</li>
          <li><b>부적 강화 = 강압적/비윤리적?</b> 아니오. 논문은 강압 여부를 "정적/부적"이 아니라 <b>자유도(선택 경로의 수)</b>로 판단합니다.</li>
          <li><b>부적 = 나쁜 자극을 일부러 준다?</b> 아니오(contrived와 non-contrived 구분). 이 논문은 이미 환경에 존재하는 자극(캐어기버, 필수 처치 공간 등)을 다룰 뿐, 일부러 혐오 자극을 삽입하지 않습니다.</li>
        </ul>
      </Card>

      <Card>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>CS / US — 역조건화에서 쓰이는 용어</div>
        <p style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.7, margin: '0 0 14px' }}>
          "문제 진단" 탭 비교표의 "CS–US 페어링으로 반응 대체 시도"라는 표현을 풀어드리면 —
          역조건화(counterconditioning)가 무엇을 하려는 절차인지에 대한 요약입니다.
        </p>
        <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
          <div style={{ background: C.bgAlt, borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: C.ink }}>US <span style={{ fontWeight: 500, color: C.inkFaint }}>· 무조건 자극</span></div>
            <div style={{ fontSize: 11, color: C.inkFaint, fontStyle: 'italic', marginBottom: 6 }}>Unconditioned Stimulus</div>
            <p style={{ fontSize: 12.5, lineHeight: 1.65, margin: 0 }}>
              배우지 않아도 원래부터 특정 반응을 자동으로 일으키는 자극.<br />
              예: <b>맛있는 음식</b> → 저절로 좋은 반응
            </p>
          </div>
          <div style={{ background: C.bgAlt, borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: C.ink }}>CS <span style={{ fontWeight: 500, color: C.inkFaint }}>· 조건 자극</span></div>
            <div style={{ fontSize: 11, color: C.inkFaint, fontStyle: 'italic', marginBottom: 6 }}>Conditioned Stimulus</div>
            <p style={{ fontSize: 12.5, lineHeight: 1.65, margin: 0 }}>
              원래는 중립적이었지만, US와 반복해서 짝지어지며 반응을 일으키게 된 자극.<br />
              예: <b>특정 캐어기버</b> → 혐오 경험과 반복되며 공포 반응을 일으키게 됨
            </p>
          </div>
        </div>
        <div style={{ background: C.tealSoft, border: `1px solid ${C.tealLine}`, borderRadius: 10, padding: '12px 14px', marginBottom: 10 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: C.teal, marginBottom: 4 }}>페어링(pairing) → 반응 대체 시도</div>
          <p style={{ fontSize: 12.5, lineHeight: 1.7, margin: 0, color: C.ink }}>
            무서운 CS(예: 캐어기버)를 US(예: 음식)와 반복해서 <b>동시에</b> 제시하면, CS가 일으키던
            반응이 "공포"에서 "음식에 대한 긍정적 반응"으로 <b>바뀌기를(대체되기를)</b> 기대하는
            절차 — 이것이 역조건화의 이론적 작동 원리입니다.
          </p>
        </div>
        <div style={{ background: C.rustSoft, border: `1px solid ${C.rustLine}`, borderRadius: 10, padding: '12px 14px' }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: C.rust, marginBottom: 4 }}>논문이 지적하는 문제</div>
          <p style={{ fontSize: 12.5, lineHeight: 1.7, margin: 0, color: C.ink }}>
            실제로는 반응이 "대체"되지 않고 <b>공존하며 충돌</b>합니다. 동물이 음식은 먹으면서도(US 반응)
            여전히 캐어기버를 경계합니다(CS에 대한 원래 반응이 그대로 남음) — 이것이 "문제 진단"
            탭에서 다루는 <b>중첩(superimposition)</b> 문제로 이어집니다.
          </p>
        </div>
      </Card>
    </div>
  );
}

/* ============================================================
   3. 문제 진단 — 기존 방법의 한계
   ============================================================ */
function Problem() {
  const rows = [
    { label: '학습 기제', tradA: '반복 노출을 통한 소거', tradB: 'CS–US 페어링으로\n반응 대체 시도', new: '조작적 셰이핑\n(거리 = 강화물)' },
    { label: '유지 계약과 접촉?', tradA: '아니오', tradB: '아니오 (중첩 위험)', new: '예 — 직접 접촉' },
    { label: '탈출/회피 반응', tradA: '통제·차단되는 경우 많음', tradB: '기능적으로 다뤄지지 않음', new: '항상 유효 · 자유도 확보' },
    { label: '선택권(자유도)', tradA: '대개 없음', tradB: '대개 없음', new: '설계상 항상 유지' },
    { label: '전형적 위험', tradA: '좌절, 소거 유발 공격,\n민감화, 자발적 회복', tradB: '갈등 행동(경계하며 먹기),\n효과의 비일관성', new: '정교한 타이밍 요구' },
  ];
  return (
    <div>
      <SectionTitle
        eyebrow="Section 3–4"
        title="둔감화·역조건화가 거리 계약을 만나면 왜 흔들리는가"
        desc="현장(비실험) 조건에서는 탈출이 완전히 차단되지 않는다. 탈출이 한 번이라도 성공하면 그 행동은 곧바로 강화되어 조작적으로 유지된다 — 이것이 이 논문 전체가 다루는 상황이다."
      />

      <div className="grid-2 reveal r1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 22 }}>
        <Card tint="rust">
          <Pill color={C.rust} bg="#F1D3BC">비수반적 절차</Pill>
          <div style={{ fontSize: 14, fontWeight: 800, margin: '6px 0' }}>체계적 둔감화</div>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: C.inkSoft, margin: 0 }}>
            훈련자의 행동이 동물의 반응에 따라 바뀌지 않는다. 고정된 거리에서 자극을 제시하고
            공포 반응이 "소거"되기를 기다린다. 실제로는 훈련자가 반응을 보고 거리를 조절하는 순간,
            이미 이것은 둔감화가 아니라 셰이핑이다.
          </p>
        </Card>
        <Card tint="rust">
          <Pill color={C.rust} bg="#F1D3BC">중첩(superimposition)</Pill>
          <div style={{ fontSize: 14, fontWeight: 800, margin: '6px 0' }}>역조건화</div>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: C.inkSoft, margin: 0 }}>
            혐오 자극이 다가올 때 음식(긍정적 강화)을 얹는다. 그러나 거리 확보라는
            기존의 부적 강화 계약은 그대로 남아, 두 계약이 동시에 경쟁한다.
            → "먹으면서도 시선은 계속 상대를 감시"하는 갈등 행동이 관찰된다.
          </p>
        </Card>
      </div>

      <SuperimpositionDiagram />

      <Card style={{ margin: '22px 0' }}>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>절차 비교 — 표 1 요약</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr>
                <th style={thStyle}></th>
                <th style={thStyle}>체계적 둔감화</th>
                <th style={thStyle}>역조건화</th>
                <th style={{ ...thStyle, background: C.tealSoft, color: C.teal }}>구성주의 부적 강화</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ background: i % 2 ? C.bgAlt : 'transparent' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{r.label}</td>
                  <td style={tdStyle}>{r.tradA}</td>
                  <td style={tdStyle}>{r.tradB}</td>
                  <td style={{ ...tdStyle, background: C.tealSoft, fontWeight: 600, color: C.teal }}>{r.new}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card tint="gold">
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 8 }}>경험적 근거 스냅샷</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.9, color: C.ink }}>
          <li>의료 절차 공포 노출치료 체계적 문헌고찰(1968–2021, 62편, 715명): 집단설계 17편 중 10편이 "부분적 성공"에 그침 — Abdel-Jalil et al. (2024)</li>
          <li>쥐 대상 동물 유사 실험: 음식과 짝지은 점진적 노출이, 노출만 한 조건보다 회피 제거에 더 비효과적 — Delprato (1973)</li>
          <li>카피바라 역조건화: 목표 도달까지 25세션 · 평균 2.1시간 · 총 52.5시간 소요 — Donoso et al. (2024)</li>
        </ul>
      </Card>
    </div>
  );
}

const thStyle = { textAlign: 'left', padding: '8px 10px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, color: C.inkSoft };
const tdStyle = { padding: '8px 10px', borderBottom: `1px solid ${C.line}`, whiteSpace: 'pre-line', color: C.ink };

function SuperimpositionDiagram() {
  return (
    <Card>
      <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 14 }}>중첩(superimposition)이란: 계약이 서로 경쟁하는 순간</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <LayerBar label="① 부적 강화 계약 (기존)" desc="공격/회피 → 거리 확보" color={C.rust} bg={C.rustSoft} width="100%" />
        <div style={{ textAlign: 'center', fontSize: 18, color: C.inkFaint }}>＋</div>
        <LayerBar label="② 긍정적 강화 계약 (새로 추가)" desc="가만히 있으면 → 음식 제공" color={C.teal} bg={C.tealSoft} width="100%" />
        <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: C.inkSoft, margin: '4px 0' }}>↓ 두 계약이 동시에 작동 → 갈등 행동</div>
        <LayerBar label="관찰되는 결과" desc="먹으면서도 경계 지속 · 다가오면 섭식 중단 · 물러나면 재개" color="#8A5A2B" bg={C.goldSoft} width="100%" />
      </div>
    </Card>
  );
}

function LayerBar({ label, desc, color, bg, width }) {
  return (
    <div style={{ background: bg, border: `1px solid ${color}33`, borderRadius: 10, padding: '10px 14px', width }}>
      <div style={{ fontSize: 12.5, fontWeight: 800, color }}>{label}</div>
      <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{desc}</div>
    </div>
  );
}

/* ============================================================
   3. 이론적 틀
   ============================================================ */
function Framework() {
  const elements = [
    ['최종 목표 레퍼토리', '치료 후 도달하고자 하는 이완·친화적 행동'],
    ['현재 관련 레퍼토리', '이미 존재하는 회피/공격 행동 — 결함이 아니라 유능한 도구로 간주'],
    ['변화 절차', '거리를 강화물로 사용하는 부적 강화 셰이핑'],
    ['유지 강화물', '초기엔 거리, 전환점 이후엔 음식·사회적 상호작용으로 이행'],
    ['진행 모니터링', '세션별 행동 지표 기록(영상·훈련일지)으로 진전 확인'],
  ];
  return (
    <div>
      <SectionTitle
        eyebrow="Section 5"
        title="구성주의 접근 · NCA · 자유도"
        desc="Goldiamond의 구성주의 접근(constructional approach)은 '이 행동을 어떻게 없앨까'가 아니라 '이 행동이 사라져도 되게 만드는, 지금 없는 행동은 무엇인가'를 묻는다."
      />

      <Card style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>구성주의 프로그램 설계의 5요소</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {elements.map(([t, d], i) => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                minWidth: 26, height: 26, borderRadius: 8, background: C.teal, color: '#fff',
                fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</div>
                <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.6 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
        <Card tint="teal">
          <div style={{ fontSize: 13.5, fontWeight: 800, color: C.teal, marginBottom: 8 }}>NCA — 비선형 계약 분석</div>
          <p style={{ fontSize: 13, lineHeight: 1.7, margin: '0 0 10px' }}>
            단일 선형(선행–행동–결과) 모델을 넘어, 경쟁·중첩하는 여러 계약을 동시에 살피는 분석 틀.
          </p>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: C.inkSoft, lineHeight: 1.8 }}>
            <li>이 행동은 무엇을 만들어내는가?</li>
            <li>다른 어떤 행동이 같은 결과를 낼 수 있는가?</li>
            <li>먹으면서도 경계한다면, 계약이 두 개인가?</li>
            <li>자극이 물러나면 공격 행동이 줄어드는가?</li>
          </ul>
        </Card>
        <DegreesOfFreedom />
      </div>

      <Card tint="gold">
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 10 }}>전환점(Switchover)</div>
        <p style={{ fontSize: 13.5, lineHeight: 1.75, margin: 0 }}>
          경계·회피가 호기심·접근으로 바뀌는 관찰 가능한 순간. 예: 호랑이가 캐어기버의 발소리에
          으르렁대던 것에서 <b>추프(chuff, 친화적 발성)</b>로 반응하기 시작. 이 지점부터
          음식 등 긍정적 강화가 경쟁 계약 없이 효과적으로 작동하기 시작한다.
        </p>
      </Card>
    </div>
  );
}

function DegreesOfFreedom() {
  return (
    <Card>
      <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 10 }}>자유도(degrees of freedom)</div>
      <p style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.6, marginBottom: 12 }}>
        같은 강화물(거리)에 도달하는 경로가 몇 개인가로 강압 여부를 판정한다.
      </p>
      <PathDiagram label="자유도 0 (강압)" paths={['공격 행동만 유효']} color={C.rust} bg={C.rustSoft} />
      <div style={{ height: 10 }} />
      <PathDiagram label="자유도 1+ (선택권 확보)" paths={['공격 행동 (여전히 유효)', '이완·지향 행동 (새로 추가)']} color={C.teal} bg={C.tealSoft} />
    </Card>
  );
}

function PathDiagram({ label, paths, color, bg }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, fontWeight: 800, color, marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
          fontWeight: 700, color: C.ink, background: C.bgAlt, borderRadius: 8, padding: '6px 8px', minWidth: 44,
        }}>동물</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
          {paths.map((p, i) => (
            <div key={i} style={{
              fontSize: 11.5, background: bg, border: `1px solid ${color}44`, color,
              borderRadius: 7, padding: '5px 9px', fontWeight: 600,
            }}>→ {p}</div>
          ))}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
          fontWeight: 700, color: '#fff', background: color, borderRadius: 8, padding: '6px 8px', minWidth: 44,
        }}>거리↑</div>
      </div>
    </div>
  );
}

/* ============================================================
   4. 사례연구
   ============================================================ */
function Cases() {
  return (
    <div>
      <SectionTitle
        eyebrow="Section 8"
        title="두 개의 사례 — 호랑이(코펜하겐)와 오랑우탄(더블린)"
        desc="둘 다 non-contrived(인위적으로 삽입하지 않은) 혐오 자극을 다뤘으며, 회피/공격 행동은 절차 내내 여전히 유효했다."
      />
      <TigerCase />
      <OrangutanCase />
    </div>
  );
}

function SubHeading({ n, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '18px 0 8px' }}>
      <div style={{
        width: 20, height: 20, borderRadius: 6, background: C.teal, color: '#fff',
        fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: '0 0 auto',
      }}>{n}</div>
      <div style={{ fontSize: 13, fontWeight: 800 }}>{children}</div>
    </div>
  );
}

function TigerCase() {
  const sessions = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <Card style={{ marginBottom: 22 }}>
      <CaseHeader emoji="🐯" title="사례 1 · 아무르 호랑이" sub="코펜하겐 동물원 — 특정 캐어기버(Holger)에 대한 공격 반응" />

      <SubHeading n="1">배경 — 유독 한 사람에게만 보인 공격성</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        이 수컷 아무르호랑이는 2022년 3월 코펜하겐 동물원에 새로 들어왔어요. 새 시설과 새 사람들에게
        적응하는 시간이 필요했는데, 대부분의 캐어기버와는 반복적인 일상 관리를 통해 결국 차분하고
        친화적인 관계를 맺었어요. 그런데 딱 한 명 — 이 사례에서 <b style={{ color: C.ink }}>Holger</b>라고
        부르는, 숙련되고 경험 많은 캐어기버 — 에게만 유독 지속적인 공격 반응을 보였어요.
        으르렁대고, 노려보고, 윗입술을 말아 올려 송곳니를 드러내고, Holger가 근처에 없을 때조차
        계속 그를 경계했어요. 심지어 <b style={{ color: C.ink }}>Holger의 목소리만 듣고도, 그를 보기 전부터
        으르렁댔어요</b> — 목소리 자체가 이미 혐오스러운 신호가 되어버린 거예요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        다른 사람에게는 전혀 그러지 않았기 때문에, 이건 "낯선 사람에 대한 일반적인 공포"가 아니라
        <b style={{ color: C.ink }}> 이 호랑이와 Holger 사이에만 존재하는 특정한 이력</b> 문제로 보였어요.
        정확히 무슨 일이 있었는지는 끝내 밝혀지지 않았어요 — Holger의 외모, 목소리, 행동에서
        특별히 다른 점을 찾을 수 없었거든요. 다만 이 공격 반응은 Holger가 있을 때마다, 상황과
        무관하게 매번 일관되게 나타났어요.
      </p>

      <SubHeading n="2">왜 처음 시도한 방법은 실패했는가</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        선임 캐어기버 Zaco는 다른 모든 캐어기버에게 통했던 익숙한 방식 — 조용히 앉아 호랑이가
        관찰할 시간을 주고, 긴장이 풀리면 음식을 도입하고, 다른 캐어기버가 좋아하는 먹이를 주는
        동안 Holger가 조금씩 더 가까이 다가가는 방식 — 을 시도했어요. 이게 다른 캐어기버들에게는
        효과가 있었지만, Holger에게는 통하지 않았어요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        Pedersen의 분석이 핵심이에요: 호랑이는 <b style={{ color: C.ink }}>음식은 먹으면서도 Holger에게서
        시선을 떼지 않았어요</b>. 즉 "음식은 원하지만, 그 사람이 나가주길 분명히 원하는" 상태였던 거예요.
        Holger가 다가오면 식사를 멈췄다가, 그가 물러나면 다시 먹기 시작했고, 먹는 내내 몸은 계속
        Holger 쪽을 향해 있었어요. 문제는 여기 있어요 — <b style={{ color: C.ink }}>Holger가 가까워질수록
        호랑이가 침착하게 먹을수록, 오히려 무서운 대상에게 더 많이 노출되는 셈</b>이었어요. 차분히
        먹는 행동이 결과적으로 "더 가까이 다가오는 벌"을 받는 것과 다름없었던 거죠. 음식(긍정적 강화)이
        기존의 "거리 확보" 계약 위에 그냥 얹혀서, 두 계약이 서로 충돌하고 있었던 거예요.
      </p>

      <SubHeading n="3">부적 강화 셰이핑 절차</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        모든 훈련은 보호 접촉(protected contact, 사람과 동물 사이에 장벽이 있는 상태)으로 진행됐어요.
        Zaco는 Holger를 볼 수 없는 위치에서, 호랑이가 <b style={{ color: C.ink }}>그냥 안정적으로 누워있는
        것</b>에 대해서만 먹이를 줬어요 — Holger의 접근과는 전혀 무관하게요. 이렇게 두 계약(음식 / 거리)을
        완전히 분리해서, 서로 부딪히지 않게 만든 거예요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        Holger는 Pedersen과 팀원들의 코칭을 받으며, 건물 구조상 가능한 최소 거리인 약 2m에서
        시작했어요. 살짝 한 걸음 다가갔다가, <b style={{ color: C.ink }}>호랑이가 공격 반응을 보이기
        전에 즉시 한 걸음 물러났어요</b> — 이 "다가감 후 물러남"이 바로 차분하고 안정된 반응을
        강화하는 거리라는 보상이었어요. Holger는 수염이 서는지, 입술이 긴장하는지 같은 미세한
        신호를 계속 관찰하며 언제 전진하고 언제 후퇴할지 정밀하게 판단했어요. 너무 늦게 물러나면
        호랑이가 더 격한 반응으로 넘어가버리고, 너무 일찍 물러나면 아무 반응도 강화하지 못하니까요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        한 세션에서 실제로 호랑이가 으르렁댔을 때도, 팀은 그 반응이 가라앉기를 기다리지 않고
        <b style={{ color: C.ink }}> 즉시 물러났어요</b>. 이건 절차의 실패가 아니라, "지금 이 단계는
        호랑이가 감당하기에 너무 컸다"는 신호로 받아들이고 기준을 낮춘 거예요. 기존에 통하던
        행동(으르렁댐)이 계속 통하게 놔둠으로써, 호랑이가 두 계약 사이에서 갈등하지 않도록
        지킨 거죠. 실제로 이웃 구역의 암컷이 발정기에 들어가 수컷의 각성 수준이 높아졌던 세션에서도,
        팀은 무리하게 밀어붙이는 대신 그날의 기준을 낮추는 쪽을 택했어요.
      </p>

      <div style={{
        background: C.tealSoft, border: `1px solid ${C.tealLine}`, borderRadius: 12,
        padding: '14px 16px', margin: '4px 0 16px',
      }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: C.teal, marginBottom: 6 }}>
          💡 이 절차의 핵심 논리
        </div>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: '0 0 8px', color: C.ink }}>
          Holger는 호랑이가 공격 반응을 <b>보이기 전에 미리</b> 물러났어요. 그러면 호랑이 입장에서는
          "굳이 으르렁대지 않아도 이미 저 사람이 멀어지고 있네?"라는 경험이 쌓여요. 이걸 8세션
          (약 5주)에 걸쳐 아주 조금씩 반복하면서, "이 정도 거리·이 정도 시간은 괜찮다"는 범위를
          천천히 넓혀간 거예요 — 한 번의 깨달음이 아니라 점진적 학습이었어요.
        </p>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: 0, color: C.ink }}>
          중요한 건, 공격 행동이 <b>금지되지는 않았다</b>는 점이에요. 만약 너무 빨리 다가가서
          호랑이가 실제로 으르렁댔다면, 그때도 여전히 거리를 얻을 수 있었어요(위에서처럼 즉시
          물러남). 즉 "으르렁대도 거리를 얻는다"는 기존 옵션은 계속 살려두면서, 동시에
          "가만히 있어도 똑같이 거리를 얻는다"는 <b>더 쉬운 새 옵션을 하나 추가</b>한 거예요.
          그러니 호랑이 입장에서는 굳이 비용이 큰 행동(공격)을 쓸 이유가 점점 없어지고, 시간이
          지날수록 자연스럽게 더 쉬운 쪽(차분함)을 쓰게 된 거죠. 억지로 못 하게 막은 게 아니라,
          더 쉬운 대안이 생기니까 저절로 덜 쓰이게 된 거예요.
        </p>
      </div>

      <SubHeading n="4">결과</SubHeading>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkFaint, margin: '4px 0 8px' }}>
        세션별 진행 (총 8세션 · 약 5주 · 순수 접촉 42분)
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        {sessions.map((s) => (
          <div key={s} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              height: 38, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 800, color: s === 8 ? '#fff' : C.teal,
              background: s === 8 ? C.gold : C.tealSoft,
              border: `1px solid ${s === 8 ? C.gold : C.tealLine}`,
              boxShadow: s === 8 ? '0 4px 10px rgba(201,151,31,0.4)' : 'none',
            }}>{s === 8 ? '★' : s}</div>
            <div style={{ fontSize: 10, color: C.inkFaint, marginTop: 4 }}>{s === 8 ? '전환점' : `세션${s}`}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 14px' }}>
        세션 8에서 전환점(switchover)이 관찰됐어요 — 예전 같으면 반드시 공격 반응을 유발했을
        기준인, Holger가 펜스 바로 앞에 10초간 서 있는 상황에서도 호랑이는 아무런 공격이나
        경계 반응을 보이지 않았어요. 이후 팀은 곧바로 확신하지 않고, 약 20분에 걸친 3회의
        확인 세션을 통해 이 변화가 진짜인지 검증한 뒤, 공동 손먹이 → Holger 단독 훈련으로
        넘어갔어요. 가장 인상적인 변화는 <b style={{ color: C.ink }}>추프(chuff)</b> — 호랑이가 내는
        낮은 톤의 친화적 발성 — 였어요. 호랑이는 Holger가 다가오는 발소리만 듣고도 추프 소리를
        내기 시작했어요. 이후 Holger는 이 호랑이의 의료 처치와 교육 프레젠테이션까지 담당하게
        됐고, 2023년 3월 전환점 이후 지금까지 공격 반응의 재발은 관찰되지 않았어요.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Pill>거리 = 강화물</Pill>
        <Pill>음식은 별도 캐어기버가 관리 (중첩 방지)</Pill>
        <Pill color={C.gold} bg={C.goldSoft}>추프(chuff) 발성 등장</Pill>
        <Pill>2023.3 이후 재발 없음</Pill>
      </div>
    </Card>
  );
}

function OrangutanCase() {
  const steps = ['본관(Main House)', 'Den 3', 'Den 2', 'Den 1 · 야간사(Night House)'];
  return (
    <Card>
      <CaseHeader emoji="🦧" title="사례 2 · 보르네오 오랑우탄" sub="더블린 동물원 — 정전·화재경보 이후 야간사 회피" />

      <SubHeading n="1">배경 — 협조적이던 개체가 갑자기 왜?</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        이 암컷 보르네오 오랑우탄은 원래 훈련 이력이 좋고, 사교적이며, 모든 캐어기버와 안정적으로
        협조하는 개체였어요. 2025년 말 무리에 합류한 어린 수컷과 특히 사이가 좋았고요. 사건이
        일어나기 전까지는 어떤 캐어기버와도 망설임 없이 구역을 이동(shift)해왔어요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        사건은 2026년 4월, 저자(Heidenreich)의 컨설팅 방문 중 밤에 일어났어요. 예정돼 있던
        야간 정전이 예상치 못하게 <b style={{ color: C.ink }}>화재경보를 울려버렸고</b>, 크고 요란한
        경보음이 오래 지속됐어요. 동시에 정전으로 환기 패널이 열리면서 <b style={{ color: C.ink }}>차가운
        밤공기</b>가 실내 대기 공간으로 밤새 들어왔어요. 갑작스럽고 시끄러운 경보, 추운 기온, 평소와
        다른 야간 환경이 겹치면서, 이 조합이 동물들 — 특히 이 암컷 — 에게 상당히 혐오스러운
        경험이었을 것으로 추정돼요.
      </p>

      <SubHeading n="2">사건 전개와 기능 평가</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        다음 날 아침 스태프가 도착했을 때, 두 오랑우탄은 차분해 보였지만 잠을 충분히 못 잔
        듯했어요. 무리 내 다른 암컷이 야외 공간으로 나가면서, 이 둘은 전날 밤 사건과 무관한
        실내 반대편 구역으로 옮겨졌고 — 그날 낮 동안은 평소처럼 행동했어요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        문제는 오후에 터졌어요. 야외에 나가 있던 다른 암컷을 다시 들이기 위해, 이 암컷을 원래
        야간 대기 구역으로 돌려보내야 했는데 — <b style={{ color: C.ink }}>조건이 완전히 정상으로
        복구됐는데도</b>, 전날 밤을 보낸 바로 그 구역으로 돌아가길 뚜렷이 주저했어요. (같이 있던
        수컷은 별문제 없이 이미 이동해 편안히 둥지를 틀고 있었고요.) 즉 이 공간이 전날 밤의
        경험과 연합되면서 혐오적인 속성을 갖게 된 거예요 — 문간에서의 망설임과 회피는
        "이 공간에서 멀어지면 그 혐오를 피할 수 있다"는 부적 강화로 유지되는 셈이었어요.
        게다가 팀은 평소엔 아무 문제 없던 <b style={{ color: C.ink }}>슬라이드 도어가 닫히는 것</b>
        자체에도 새로운 민감성이 생긴 걸 발견했어요 — 문이 닫히는 것 역시 "본관 접근이
        제한된다"는 점에서, 그 공간의 혐오적 연합의 일부가 됐을 가능성이 있었어요.
      </p>

      <SubHeading n="3">부적 강화 셰이핑 절차</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        이 사례는 호랑이 사례와 구조가 달랐어요. 무서운 대상이 "사람"이 아니라 "공간" 자체였기
        때문에, 그 혐오 자극을 치워버릴 수가 없었어요 — 오히려 동물을 그 공간 <b style={{ color: C.ink }}>안으로</b> 
        점진적으로 들여보내야 했어요. 게다가 다른 암컷이 밖에서 기다리고 있는 시간 압박 상황이었고요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        그래서 두 개의 계약을 따로 운영했어요. ① <b style={{ color: C.ink }}>Den 안쪽으로의 이동
        자체</b>는 캐어기버의 위치·신호·음식으로 강화했어요 — 각 접근 지점에 도착할 때마다 먹이를
        줬어요. ② 반면 <b style={{ color: C.ink }}>그 공간 안에서 보이는 차분한 행동</b>은 본관으로의
        복귀(=거리 확보)로 강화했어요. Den 3 → Den 2 → Den 1(야간사) 순서로 조금씩 더 깊이
        들어가게 하면서, 매 단계마다 본관으로 다시 나갈 수 있도록 왕복시켰어요.
      </p>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkFaint, margin: '4px 0 8px' }}>공간 구조 &amp; 점진적 접근</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 14, overflowX: 'auto' }}>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{
              flex: '0 0 auto', padding: '10px 12px', borderRadius: 10, fontSize: 11.5, fontWeight: 700,
              textAlign: 'center', minWidth: 92,
              background: i === 0 ? C.tealSoft : (i === steps.length - 1 ? C.rustSoft : C.bgAlt),
              color: i === 0 ? C.teal : (i === steps.length - 1 ? C.rust : C.inkSoft),
              border: `1px solid ${i === 0 ? C.tealLine : i === steps.length - 1 ? C.rustLine : C.line}`,
            }}>{s}</div>
            {i < steps.length - 1 && <div style={{ color: C.inkFaint, fontSize: 16 }}>⇄</div>}
          </React.Fragment>
        ))}
      </div>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        팀은 자세, 움직임의 질, 문간에 앉는지, 그물망에 매달리는지, 팔을 뻗는지, 도주 경로를
        살피는지 같은 미세한 신호를 계속 관찰하면서, 후퇴 신호가 보이면 즉시 거리를 허용했어요.
        문 움직임은 초기 단계에서 일부러 피했어요 — 문이 움직이는 것 자체가 또 다른 혐오
        사건이 될 수 있다는 우려 때문이었어요. 기준은 점점 확장됐어요: 조금 더 깊이 들어가기,
        조금 더 오래 머물기, 벤치에 앉기, 팔에 힘을 빼기, 캐어기버 쪽을 더 지향하고 경계를
        줄이기. 초반엔 <b style={{ color: C.ink }}>단 1초의 접촉</b>(접근 → 음식 → 즉시 복귀)도
        의미 있는 진전으로 인정했어요.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 10px' }}>
        흥미로운 변화도 있었어요 — 오랑우탄이 스스로 물러나지 않고 스테이션에 머물며
        <b style={{ color: C.ink }}> 더 많은 음식을 기다리기 시작</b>했어요. 음식이 경쟁하는 계약 없이
        온전한 강화물로 작동하기 시작했다는 신호였죠. 하지만 팀은 이걸 기준을 더 밀어붙여도
        된다는 허가로 받아들이지 않고, 계속 그녀를 불러 복귀시키며 변화를 신중하게 확인해
        나갔어요. 사건 전에는 아무 문제 없던 절차였던 슬라이드 도어 닫기도, 이 세션에서는
        문 손잡이의 작은 움직임에 회피 반응이 나왔어요 — 팀은 이 회피 역시 그대로 성공하게
        놔둔 뒤(본관으로 후퇴), 다시 스테이션으로 돌아온 지점부터 차근차근 쌓아 올렸어요.
      </p>

      <div style={{
        background: C.tealSoft, border: `1px solid ${C.tealLine}`, borderRadius: 12,
        padding: '14px 16px', margin: '4px 0 16px',
      }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: C.teal, marginBottom: 6 }}>
          💡 "차분하면 밖으로 나갈 수 있다" — 맞지만, 정확히는 "상"이 두 종류였어요
        </div>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: '0 0 8px', color: C.ink }}>
          네, 맞아요 — 오랑우탄이 무서운 방 안에서 차분한 모습을 보이는 그 순간, 팀은 곧바로
          본관(안전한 곳)으로 돌려보내줬어요. "계속 버티면 언젠가 나갈 수 있다"가 아니라,
          <b> "차분함 = 즉시 나가기"</b>를 짝지어 반복한 거예요. 호랑이 사례의 "가만히 있으면
          상대가 물러난다"와 같은 원리인데, 여기서는 무서운 게 사람이 아니라 공간이었으니
          "상대가 물러나는" 대신 "내가 그 공간에서 나가는" 형태로 바뀐 거죠.
        </p>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: '0 0 10px', color: C.ink }}>
          다만 "방 쪽으로 다가가는 것" 자체는 애초에 꺼렸기 때문에, 그건 다른 방법(음식)으로
          유도했어요. 이 둘을 섞지 않고 역할을 나눈 게 핵심이에요 — 섞였다면 호랑이 사례처럼
          "먹으면서도 계속 불안해하는" 충돌이 생겼을 수 있어요.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, background: 'transparent' }}>상황</th>
                <th style={{ ...thStyle, background: 'transparent' }}>방법</th>
                <th style={{ ...thStyle, background: 'transparent' }}>상(강화물)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdStyle, borderBottom: `1px solid ${C.tealLine}` }}>방 쪽으로 다가가야 할 때</td>
                <td style={{ ...tdStyle, borderBottom: `1px solid ${C.tealLine}` }}>음식으로 유도</td>
                <td style={{ ...tdStyle, borderBottom: `1px solid ${C.tealLine}`, fontWeight: 700 }}>음식</td>
              </tr>
              <tr>
                <td style={tdStyle}>방 안에서 차분함을 보일 때</td>
                <td style={tdStyle}>즉시 본관으로 복귀</td>
                <td style={{ ...tdStyle, fontWeight: 700, color: C.teal }}>무서운 공간에서 벗어남 (거리)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <SubHeading n="4">결과</SubHeading>
      <p style={{ fontSize: 13, lineHeight: 1.8, color: C.inkSoft, margin: '0 0 14px' }}>
        오랑우탄이 완전히 야간사에 들어가 행동 지표가 차분한 것을 확인한 뒤, 팀은 슬라이드 도어를
        다시 닫는 걸 시도했고 — 이번엔 아무 문제 없이 성공했어요. 그녀는 곧바로 수컷에게 다가가
        사회적 상호작용을 나눴고, 밖에서 기다리던 다른 암컷도 곧이어 비워진 공간으로 교대할 수
        있었어요. 전체 셰이핑 절차는 시작부터 끝까지 <b style={{ color: C.ink }}>약 15분</b>이 걸렸어요.
        시간 압박이 있었고 혐오 이력이 형성된 지 하루도 안 된 상황이었다는 걸 감안하면 주목할
        만한 결과예요. 세 개체 모두 다음 날 같은 시간까지는 완전히 평소 행동으로 돌아왔고,
        훈련 관계에 관찰 가능한 손상은 없었어요.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Pill>이동 강화(음식) / 이완 강화(거리) 분리</Pill>
        <Pill>후퇴 옵션 계속 유효</Pill>
        <Pill color={C.gold} bg={C.goldSoft}>15분 내 완전 회복</Pill>
      </div>
    </Card>
  );
}

function CaseHeader({ emoji, title, sub }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, background: C.bgAlt, display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: 22,
      }}>{emoji}</div>
      <div>
        <div style={{ fontSize: 15.5, fontWeight: 800 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: C.inkSoft }}>{sub}</div>
      </div>
    </div>
  );
}

/* ============================================================
   적용 예시 — 수달 바이팅 행동에 논문 틀 적용해보기
   ============================================================ */
function Apply() {
  return (
    <div>
      <SectionTitle
        eyebrow="Worked Example · Section 6 적용"
        title="🦦 우리 수달의 바이팅 행동에 적용해본다면"
        desc="이 논문의 틀을 그대로 가져와, 지금 관찰되는 바이팅 행동에 어떤 질문을 먼저 던지고 어떤 절차를 시도해볼 수 있을지 정리했어요. 실제 적용 전에는 반드시 팀 내 기능평가와 안전 검토가 먼저입니다."
      />

      <Card tint="rust" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.rust, marginBottom: 8 }}>
          ⚠️ 먼저 — 바이팅이 전부 "거리 계약"은 아니에요
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.8, margin: 0, color: C.ink }}>
          이 논문의 절차는 <b>회피/공격 행동이 "혐오 자극으로부터의 거리 확보"로 유지될 때</b>만
          적용돼요. 수달의 바이팅은 그 외에도 여러 다른 이유로 나타날 수 있어요 — 놀이성 물기,
          먹이·물건에 대한 자원 방어, 특정 감각 자극에 대한 탐색적 입질, 통증·의료 문제, 혹은
          의도치 않게 긍정적 강화(관심, 반응, 놀이 유발)로 유지되는 경우도 있어요. 아래 절차는
          <b> 바이팅이 실제로 거리 확보 기능을 갖고 있다고 확인된 경우</b>에 적용해볼 수 있는
          방향이고, 그렇지 않다면 다른 접근(수의학적 검토, 자원 관리, 다른 기능평가)이 먼저
          필요해요.
        </p>
      </Card>

      <SubHeading n="1">기능 평가 — 바이팅이 무엇을 만들어내는가</SubHeading>
      <Card style={{ marginBottom: 18 }}>
        <p style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.7, margin: '0 0 12px' }}>
          논문 6.1절의 관찰 질문을 바이팅 상황에 맞게 옮기면 이래요. 우선 팀에서 함께 기록하며
          확인해보면 좋을 항목이에요.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {[
            '물었을 때 손 · 도구 · 사람이 물러나는가? 그 결과 실제로 혐오 자극이 멀어지는가?',
            '물러나면 바이팅이 멈추는가? (멈춘다면 거리 확보가 기능일 가능성이 커짐)',
            '특정 상황에서만 일관되게 나타나는가? (특정 핸들링, 특정 도구, 특정 신체 부위, 특정 사람)',
            '무는 직전에 긴장·경계 신호(정지, 응시, 몸 낮춤, 회피 시도)가 먼저 보이는가, 아니면 이완된 상태에서 갑자기 나오는가?',
            '이미 "물면 사람이 물러난다"는 경험이 반복돼 온 이력이 있는가?',
          ].map((q, i) => (
            <div key={i} style={{ display: 'flex', gap: 10 }}>
              <div style={{
                minWidth: 18, height: 18, borderRadius: 5, border: `1.5px solid ${C.tealLine}`,
                marginTop: 2,
              }} />
              <div style={{ fontSize: 12.5, lineHeight: 1.7, color: C.ink }}>{q}</div>
            </div>
          ))}
        </div>
      </Card>

      <SubHeading n="2">경쟁 계약 확인 — 이미 중첩이 생겼을 수도</SubHeading>
      <Card style={{ marginBottom: 18 }}>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: 0, color: C.ink }}>
          혹시 바이팅이 나오는 상황에서 <b>동시에 먹이나 관심을 주고 있었다면</b>, 이미 두 계약이
          중첩됐을 가능성을 점검해보면 좋아요 — 예를 들어 손을 넣으면서 동시에 좋아하는 먹이를
          주고 있었다면, 수달은 "먹이는 원하지만 손은 여전히 부담스러운" 갈등 상태였을 수 있어요.
          호랑이 사례에서 봤듯, 이런 상태에서는 긍정적 강화를 아무리 강하게 줘도 바이팅이 잘 줄지
          않을 수 있어요.
        </p>
      </Card>

      <SubHeading n="3">셰이핑 절차 설계 (거리 계약으로 확인된 경우)</SubHeading>
      <Card style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            ['혐오 자극·조건을 구체적으로 특정', '손이 들어오는 특정 방식, 특정 도구, 특정 신체 부위 접촉, 혹은 특정 훈련사인지 최대한 좁혀서 파악해요.'],
            ['충분한 시작 거리 확보', '수달이 이완 지표(정상 자세, 탐색 행동, 몸 풀림)를 보이는 거리에서 시작해요. 지금 물리는 거리에서 바로 시작하지 않아요.'],
            ['접근 → 이완 신호 → 즉시 후퇴', '손/도구가 살짝 다가갔다가, 수달이 이완 신호를 보이면 물기 전에 즉시 물러나요. 이 "물러남"이 강화물이에요.'],
            ['낮은 강도 경계 신호에도 지체 없이 후퇴', '입을 벌리려는 전조, 긴장된 자세 등 낮은 수준의 신호가 보여도 곧바로 물러나요. 실제로 물었을 때도 마찬가지로 물러나서, 기존 행동(바이팅)이 여전히 통하게 둬요 — 이게 갈등을 막는 안전장치예요.'],
            ['긍정적 강화는 별도 행동에 분리', '먹이는 손의 접근과 무관한 행동(예: 특정 위치에 머물기)에 결부시키고, 손의 접근을 견디는 것 자체에 결부시키지 않아요.'],
          ].map(([t, d], i) => (
            <div key={i} style={{ display: 'flex', gap: 12 }}>
              <div style={{
                minWidth: 22, height: 22, borderRadius: '50%', background: C.teal, color: '#fff',
                fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{t}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.65 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <SubHeading n="4">무엇을 이완 지표로 볼 것인가</SubHeading>
      <Card tint="teal" style={{ marginBottom: 18 }}>
        <p style={{ fontSize: 12.5, lineHeight: 1.75, margin: '0 0 10px', color: C.ink }}>
          논문 7.1절처럼, 강화할 "차분함"의 기준을 수달 종·개체 특성에 맞게 미리 구체적으로
          정의해두면 타이밍을 잡기 훨씬 쉬워져요. 예시로 참고할 수 있는 지표예요 (실제 기준은
          팀에서 관찰을 통해 확정하는 게 좋아요):
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Pill>몸 근육의 이완</Pill>
          <Pill>정상적인 자세 유지</Pill>
          <Pill>입을 다문 상태</Pill>
          <Pill>손·도구 쪽으로 편안하게 지향</Pill>
          <Pill>탐색적·놀이성 행동 재개</Pill>
          <Pill>평소 그루밍·자기관리 행동 지속</Pill>
        </div>
      </Card>

      <Card tint="gold">
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 8 }}>실행 전 체크포인트</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.9, color: C.ink }}>
          <li>기능평가 결과를 팀 내에서 먼저 공유하고 동의를 얻기</li>
          <li>보호 접촉이 가능한 환경인지, 안전 확보가 되는지 먼저 점검하기</li>
          <li>세션은 짧게 여러 번, 진행 상황을 영상·기록으로 남기기</li>
          <li>기준을 밀어붙이기보다, 신호가 애매하면 항상 낮은 쪽으로 조정하기</li>
        </ul>
      </Card>
    </div>
  );
}

/* ============================================================
   5. 시사점 — 소요 시간 비교 차트
   ============================================================ */
const DURATIONS = [
  { name: '오랑우탄 · 셰이핑', min: 15, color: C.teal },
  { name: '흑곰 · 셰이핑', min: 20, color: C.teal },
  { name: '호랑이 · 셰이핑', min: 42, color: C.teal },
  { name: '음식 회피(인간, CET)', min: 90, color: C.sage },
  { name: '진공청소기 공포(인간, CET)', min: 90, color: C.sage },
];

function BarChart() {
  const max = Math.max(...DURATIONS.map((d) => d.min));
  return (
    <Card>
      <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 4 }}>구성주의 절차의 개입 소요 시간</div>
      <div style={{ fontSize: 12, color: C.inkFaint, marginBottom: 16 }}>단위: 분 · 논문에 보고된 사례 비교</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {DURATIONS.map((d, i) => (
          <div key={d.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
              <span style={{ fontWeight: 600 }}>{d.name}</span>
              <span style={{ fontWeight: 800, color: d.color }}>{d.min}분</span>
            </div>
            <div style={{ background: C.bgAlt, borderRadius: 999, height: 10, overflow: 'hidden' }}>
              <div className="bar-grow" style={{
                width: `${(d.min / max) * 100}%`, height: '100%', background: d.color, borderRadius: 999,
                animation: `growBar 1s ease ${i * 0.12}s both`,
              }} />
            </div>
          </div>
        ))}
      </div>
      <style>{`@keyframes growBar { from { width: 0; } }`}</style>
    </Card>
  );
}

function ContrastStat() {
  return (
    <Card tint="rust" style={{ textAlign: 'center', padding: '26px 20px' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 14 }}>
        전통적 역조건화(카피바라) vs 구성주의 절차(이 논문 사례 평균)
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 30, fontWeight: 900, color: C.rust }}>52.5시간</div>
          <div style={{ fontSize: 11.5, color: C.inkFaint }}>25세션 · 역조건화</div>
        </div>
        <div style={{ fontSize: 20, color: C.inkFaint }}>vs</div>
        <div>
          <div style={{ fontSize: 30, fontWeight: 900, color: C.teal }}>15–42분</div>
          <div style={{ fontSize: 11.5, color: C.inkFaint }}>1–8세션 · 부적 강화 셰이핑</div>
        </div>
      </div>
    </Card>
  );
}

function Implications() {
  return (
    <div>
      <SectionTitle
        eyebrow="Section 9"
        title="속도는 곧 복지다"
        desc="빠른 절차는 혐오 계약 아래 노출되는 시간 자체를 줄인다. 또한 행동 변화가 단순한 '억제'가 아니라 접근·호기심 같은 nearing 계약의 등장이라는 질적 전환을 동반한다."
      />

      <BarChart />
      <div style={{ height: 16 }} />
      <ContrastStat />

      <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '22px 0' }}>
        <Card tint="teal">
          <div style={{ fontSize: 13, fontWeight: 800, color: C.teal, marginBottom: 8 }}>복지적 이점</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, lineHeight: 1.8, color: C.ink }}>
            <li>혐오 계약 노출 시간 단축</li>
            <li>기존 회피 행동을 소거하지 않음 → 좌절·소거유발 공격 위험 감소</li>
            <li>자유도 유지 → 진정한 동의(assent)에 가까움</li>
            <li>기능을 다루므로 변화가 더 오래 유지될 가능성</li>
          </ul>
        </Card>
        <Card tint="rust">
          <div style={{ fontSize: 13, fontWeight: 800, color: C.rust, marginBottom: 8 }}>한계 및 향후 과제</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, lineHeight: 1.8, color: C.ink }}>
            <li>두 사례 모두 사후 기록된 실무 보고서 — 통제된 연구 아님</li>
            <li>둔감화 단계의 세션 수·기준 미기록(호랑이 사례)</li>
            <li>동물원 현장의 전향적·다개체 연구가 더 필요</li>
            <li>절차엔 정밀한 타이밍·행동 판독 기술이 요구됨</li>
          </ul>
        </Card>
      </div>

      <Card tint="gold">
        <div style={{ fontSize: 13, fontWeight: 800, color: '#9C7A16', marginBottom: 8 }}>실무자를 위한 한 줄 요약</div>
        <p style={{ fontSize: 14, lineHeight: 1.8, margin: 0, fontWeight: 600 }}>
          "행동을 없애려 하지 말고, 그 행동이 얻고 있는 것(거리)을 파악해
          더 쉬운 경로로 같은 것을 주라 — 그러면 오래된 행동은 저절로 덜 필요해진다."
        </p>
      </Card>
    </div>
  );
}

/* ============================================================
   Footer
   ============================================================ */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.line}`, padding: '22px 24px', background: C.bgAlt }}>
      <div style={{ maxWidth: 980, margin: '0 auto', fontSize: 11.5, color: C.inkFaint, lineHeight: 1.7 }}>
        Heidenreich, B.; Pedersen, A. Rethinking Negative Reinforcement in Zoo Animal Welfare: A Constructional
        Approach to Distance as a Reinforcer to Address Fear and Aggression. <i>Animals</i> 2026, 16, 2206.
        DOI: 10.3390/ani16142206 · CC BY 4.0 · 본 요약은 학습 목적의 자체 정리이며 원문 표현을 그대로
        인용하지 않고 재구성했습니다.
      </div>
    </footer>
  );
}