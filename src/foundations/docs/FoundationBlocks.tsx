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

export function PrimitivePalettes() {
  return (
    <div className="fd-stack">
      {Object.entries(tokens.palettes).map(([palette, steps]) => (
        <section key={palette}>
          <h4 className="fd-h">{palette}</h4>
          <div className="fd-palette">
            {steps.map((s) => (
              <div key={s.name} className="fd-chip">
                <span className="fd-chip-color" style={{ background: s.value }} />
                <span className="fd-chip-step">{s.step}</span>
                <span className="fd-chip-hex">{s.value}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h4 className="fd-h">alpha (투명도 색)</h4>
        <div className="fd-palette">
          {tokens.alpha.map((s) => (
            <div key={s.name} className="fd-chip">
              <span className="fd-chip-color fd-checker">
                <span style={{ background: s.value }} />
              </span>
              <span className="fd-chip-step">{s.name.replace('color/alpha/', '')}</span>
              <span className="fd-chip-hex">{s.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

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
          <h4 className="fd-h">{group}</h4>
          <table className="fd-table">
            <thead>
              <tr>
                <th>Neptune</th>
                <th>Tube</th>
                <th>토큰</th>
                <th>참조</th>
                <th>쓰는 곳</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.name}>
                  <td>
                    <span className="fd-swatch fd-checker">
                      <span style={{ background: t.neptune }} />
                    </span>
                  </td>
                  <td>
                    <span className="fd-swatch fd-checker">
                      <span style={{ background: t.tube }} />
                    </span>
                  </td>
                  <td>
                    <VarName name={t.cssVar} />
                  </td>
                  <td className="fd-muted">{t.alias ?? t.neptune}</td>
                  <td className="fd-desc">{t.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

export function TypeScale() {
  return (
    <table className="fd-table">
      <thead>
        <tr>
          <th>스타일</th>
          <th>크기 / 행간</th>
          <th>자간</th>
          <th>미리보기 (Regular · Medium · Semibold · Bold)</th>
        </tr>
      </thead>
      <tbody>
        {tokens.typography.map((t) => (
          <tr key={t.name}>
            <td>
              <strong>{t.name}</strong>
              <div className="fd-muted">.{t.className}-medium</div>
            </td>
            <td>
              {t.fontSize} / {t.lineHeight}
            </td>
            <td>{t.letterSpacing}</td>
            <td>
              <div className="fd-type-row">
                {tokens.weights.map((w) => (
                  <span key={w.name} className={`${t.className}-${w.name}`}>
                    가나다 Aa
                  </span>
                ))}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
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
