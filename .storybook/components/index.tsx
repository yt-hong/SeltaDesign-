import type { ReactNode } from 'react';
import { Controls, Description, Primary, Stories, Title, useOf } from '@storybook/addon-docs/blocks';
import { docsLinks } from '../docs-links';
import './docs.css';

export type DocStatus = 'stable' | 'beta' | 'draft' | 'deprecated';
const statusLabel: Record<DocStatus, string> = { stable: 'Stable', beta: 'Beta', draft: '임시', deprecated: '폐기 예정' };

/** 상태 뱃지 — 문서 맨 위에 둬요. */
export function Status({ variant = 'stable' }: { variant?: DocStatus }) {
  return <span className={`sd-status sd-status--${variant}`}>{statusLabel[variant]}</span>;
}

/** 소개 문단 (회색 큰 글씨) */
export function Intro({ children }: { children: ReactNode }) {
  return <p className="sd-intro">{children}</p>;
}

/** 첫 화면 큰 제목 영역 */
export function Hero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="sd-hero">
      <img src="./favicon.svg" width={56} height={56} alt="" />
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

/** 바로가기 카드 묶음 */
export function Teasers({ children }: { children: ReactNode }) {
  return <div className="sd-teasers">{children}</div>;
}

/** 바로가기 카드 — href는 ?path=/docs/... 처럼 Storybook 주소 */
export function Teaser({ title, description, href, cta = '보러 가기' }: { title: string; description: string; href: string; cta?: string }) {
  const external = href.startsWith('http');
  return (
    <a className="sd-teaser" href={href} target={external ? '_blank' : '_top'} rel={external ? 'noreferrer' : undefined}>
      <strong>{title}</strong>
      <span>{description}</span>
      <em>{cta} →</em>
    </a>
  );
}

/** 상태 뱃지 설명 표 */
export function StatusList() {
  const rows: Array<[DocStatus, string]> = [
    ['stable', '바로 써도 되는 컴포넌트예요.'],
    ['beta', '쓸 수 있지만 속성이 바뀔 수 있어요.'],
    ['draft', 'Figma에서도 임시로 둔 컴포넌트예요. 대체될 수 있어요.'],
    ['deprecated', '새 화면에는 쓰지 않아요.'],
  ];
  return (
    <div className="sd-status-list">
      {rows.map(([v, text]) => (
        <span key={v} style={{ display: 'contents' }}>
          <Status variant={v} />
          <p>{text}</p>
        </span>
      ))}
    </div>
  );
}

/** 컴포넌트 문서 머리: 상태 + Figma · 코드 링크 */
function DocHeader() {
  const meta = useOf('meta');
  const title = meta.csfFile.meta.title ?? '';
  const tags: string[] = meta.preparedMeta.tags ?? [];
  const status = (tags.find((t) => t.startsWith('status:'))?.slice(7) ?? 'stable') as DocStatus;
  const links = docsLinks[title];
  return (
    <div className="sd-doc-head">
      <Status variant={status} />
      {links?.figma && (
        <a className="sd-link" href={links.figma} target="_blank" rel="noreferrer">
          Figma에서 보기 ↗
        </a>
      )}
      {links?.source && (
        <a className="sd-link" href={links.source} target="_blank" rel="noreferrer">
          코드 보기 ↗
        </a>
      )}
    </div>
  );
}

/** 모든 컴포넌트 Docs 페이지 틀 (Circuit UI 순서): 제목 → 상태 · 링크 → 설명 → 대표 예시 → 속성 → 모든 상태 */
export function DocsPage() {
  return (
    <>
      <Title />
      <DocHeader />
      <Description />
      <Primary />
      <Controls />
      <Stories title="모든 상태" />
    </>
  );
}
