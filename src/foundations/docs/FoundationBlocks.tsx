import { useMemo, useState, type ComponentProps } from 'react';
import { tokens } from '../tokens.data';
import { graphicsIconNames, iconSources, lineIconNames, solidIconNames } from '../icons/icon-names';
import { Icon } from '../../components/Icon/Icon';
import '../../styles/tokens.css';
import './foundation-docs.css';

const flagSvgs = import.meta.glob<string>('../icons/svg/flags/*.svg', { query: '?raw', import: 'default', eager: true });

function copy(text: string) {
  navigator.clipboard?.writeText(text).catch(() => {});
}

/** CSS 변수 이름. 누르면 복사돼요. */
function VarName({ name }: { name: string }) {
  return (
    <button type="button" className="fd-var" title="복사" onClick={() => copy(`var(${name})`)}>
      {name}
    </button>
  );
}

/** 팔레트 — 한 줄에 단계별 색 띠. 칸에 마우스를 올리면 hex, 누르면 var() 복사 */
export function PrimitivePalettes() {
  return (
    <div className="fd-ramps">
      {Object.entries(tokens.palettes).map(([palette, steps]) => (
        <div key={palette} className="fd-ramp">
          <span className="fd-ramp__name">{palette}</span>
          <div className="fd-ramp__steps">
            {steps.map((s) => (
              <button
                type="button"
                key={s.name}
                className="fd-ramp__step"
                title={`${s.cssVar} · ${s.value} (누르면 복사)`}
                onClick={() => copy(`var(${s.cssVar})`)}
              >
                <span className="fd-ramp__color" style={{ background: s.value }} />
                <span className="fd-ramp__label">{s.step}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="fd-ramp">
        <span className="fd-ramp__name">alpha</span>
        <div className="fd-ramp__steps fd-ramp__steps--wrap">
          {tokens.alpha.map((s) => (
            <button type="button" key={s.name} className="fd-ramp__step" title={`${s.cssVar} · ${s.value}`} onClick={() => copy(`var(${s.cssVar})`)}>
              <span className="fd-ramp__color fd-checker">
                <span style={{ background: s.value }} />
              </span>
              <span className="fd-ramp__label">{s.name.replace('color/alpha/', '')}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const groupLabel: Record<string, string> = {
  brand: 'Brand · 브랜드 강조',
  label: 'Label · 글자 · 아이콘',
  surface: 'Surface · 카드 · 입력창 같은 면',
  background: 'Background · 페이지 · 구역 바탕',
  line: 'Line · 테두리 · 구분선',
  status: 'Status · 상태',
  interaction: 'Interaction · hover · pressed · focus',
};

/** Sementic 색 — 그룹별 카드. 왼쪽 Neptune · 오른쪽 Tube */
export function SemanticColors() {
  const groups = useMemo(() => {
    const g: Record<string, (typeof tokens.semantic)[number][]> = {};
    for (const t of tokens.semantic) (g[t.group] ??= []).push(t);
    return g;
  }, []);
  return (
    <div className="fd-stack">
      {Object.entries(groups).map(([group, items]) => (
        <section key={group}>
          <h3 className="fd-group">{groupLabel[group] ?? group}</h3>
          <div className="fd-cards">
            {items.map((t) => (
              <div key={t.name} className="fd-card">
                <div className="fd-card__swatch fd-checker">
                  <span style={{ background: t.neptune }} title="Neptune" />
                  {t.tube !== t.neptune && <span style={{ background: t.tube }} title="Tube" />}
                </div>
                <div className="fd-card__body">
                  <VarName name={t.cssVar} />
                  <span className="fd-card__ref">{t.alias ?? t.neptune}</span>
                  {t.description && <span className="fd-card__desc">{t.description}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** 글자 크기 — 스타일마다 한 줄 미리보기 + 굵기 클래스 */
export function TypeScale() {
  const groups = [
    { title: 'Display · 큰 제목 · 숫자', items: tokens.typography.filter((t) => t.className.startsWith('display')) },
    { title: 'Text · 본문 · UI', items: tokens.typography.filter((t) => t.className.startsWith('text')) },
  ];
  return (
    <div className="fd-stack">
      {groups.map((g) => (
        <section key={g.title}>
          <h3 className="fd-group">{g.title}</h3>
          <div className="fd-type">
            {g.items.map((t) => (
              <div key={t.name} className="fd-type__row">
                <div className="fd-type__meta">
                  <strong>{t.name}</strong>
                  <span>
                    {t.fontSize} / {t.lineHeight} · {t.letterSpacing}
                  </span>
                </div>
                <div className="fd-type__sample">
                  <span className={`${t.className}-medium`}>{t.className.startsWith("display") ? "가나다 Aa 123" : "다람쥐 헌 쳇바퀴에 타고파 Aa 123"}</span>
                  <div className="fd-type__weights">
                    {tokens.weights.map((w) => (
                      <button
                        type="button"
                        key={w.name}
                        className="fd-type__weight"
                        style={{ fontWeight: w.value }}
                        title="클래스 이름 복사"
                        onClick={() => copy(`${t.className}-${w.name}`)}
                      >
                        .{t.className}-{w.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function SpacingScale() {
  return (
    <table className="fd-table">
      <tbody>
        {tokens.spacing.map((s) => (
          <tr key={s.name}>
            <td>
              <VarName name={s.cssVar} />
            </td>
            <td className="fd-muted">{s.value}</td>
            <td style={{ width: '60%' }}>
              <span className="fd-bar" style={{ width: s.value }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function RadiusScale() {
  return (
    <div className="fd-grid">
      {tokens.radius.map((r) => (
        <div key={r.name} className="fd-tile">
          <span className="fd-radius" style={{ borderRadius: r.value }} />
          <VarName name={r.cssVar} />
          <span className="fd-muted">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

const shadows = [
  { name: '--shadow-xs', desc: '입력창 · 버튼 등 살짝 떠 있는 요소' },
  { name: '--shadow-xl', desc: '모달' },
  { name: '--shadow-field-active', desc: '입력 필드 포커스' },
  { name: '--shadow-field-error', desc: '입력 필드 오류' },
  { name: '--shadow-toast', desc: '토스트 (배경 블러 10과 함께)' },
  { name: '--shadow-glass', desc: 'surface/glass와 함께 쓰는 유리 효과 (배경 블러 16)' },
];
const materials = [
  { name: '--material-dimmed', desc: '딤 그라데이션' },
  { name: '--material-gradient-ai-1', desc: 'AI 강조 그라데이션 1' },
  { name: '--material-gradient-ai-2', desc: 'AI 강조 그라데이션 2' },
  { name: '--material-gradient-ai-button', desc: 'AI 버튼' },
  { name: '--background-home', desc: '홈 화면 배경' },
];

export function Shadows() {
  return (
    <div className="fd-grid">
      {shadows.map((s) => (
        <div key={s.name} className="fd-tile">
          <span className="fd-shadow" style={{ boxShadow: `var(${s.name})` }} />
          <VarName name={s.name} />
          <span className="fd-muted">{s.desc}</span>
        </div>
      ))}
    </div>
  );
}

export function Materials() {
  return (
    <div className="fd-grid">
      {materials.map((m) => (
        <div key={m.name} className="fd-tile">
          <span className="fd-radius" style={{ background: `var(${m.name})`, borderRadius: 12 }} />
          <VarName name={m.name} />
          <span className="fd-muted">{m.desc}</span>
        </div>
      ))}
    </div>
  );
}

export function IconGallery() {
  const [q, setQ] = useState('');
  const sets = [
    { variant: 'line', names: lineIconNames },
    { variant: 'solid', names: solidIconNames },
    { variant: 'graphics', names: graphicsIconNames },
  ] as const;
  return (
    <div className="fd-stack">
      <input
        className="fd-search"
        placeholder="아이콘 이름으로 찾기 (예: chevron)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="아이콘 검색"
      />
      {sets.map(({ variant, names }) => {
        const list = names.filter((n) => n.includes(q.trim()));
        return (
          <section key={variant}>
            <h4 className="fd-h">
              {variant} <span className="fd-muted">{list.length}개</span>
            </h4>
            <div className="fd-icon-grid">
              {list.map((n) => (
                <button
                  type="button"
                  key={n}
                  className="fd-icon"
                  title={`${iconSources[`${variant}/${n}`] ?? ''} — 누르면 코드 복사`}
                  onClick={() => copy(`<Icon variant="${variant}" name="${n}" />`)}
                >
                  <Icon {...({ variant, name: n } as ComponentProps<typeof Icon>)} />
                  <span>{n}</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function Flags() {
  return (
    <div className="fd-grid">
      {Object.entries(flagSvgs).map(([path, svg]) => (
        <div key={path} className="fd-tile">
          <span className="fd-flag" dangerouslySetInnerHTML={{ __html: svg }} />
          <span className="fd-muted">{path.split('/').pop()?.replace('.svg', '')}</span>
        </div>
      ))}
    </div>
  );
}
