// @ts-expect-error manager 파일에서는 React가 전역으로 주입되지 않아요
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { type CSSProperties } from 'react';
import { addons } from 'storybook/manager-api';
import theme from './selta-theme';

/** 사이드바 상태 뱃지 — 스토리 파일 meta에 tags: ['status:beta'] 처럼 달아요. stable은 표시하지 않아요. */
const badges: Record<string, { label: string; style: CSSProperties }> = {
  'status:beta': { label: 'Beta', style: { color: '#3d4ff5', background: '#ecedfe', borderColor: '#d0d5fd' } },
  'status:draft': { label: '임시', style: { color: '#b54708', background: '#fffaeb', borderColor: '#fedf89' } },
  'status:deprecated': { label: '폐기 예정', style: { color: '#b42318', background: '#fef3f2', borderColor: '#fecdca' } },
};

addons.setConfig({
  theme,
  panelPosition: 'bottom',
  showToolbar: true,
  sidebar: {
    showRoots: true,
    // tags: ['hidden']인 스토리는 메뉴에서 숨겨요 (Docs 페이지에는 보여요)
    filters: { patterns: (item) => !item.tags?.includes('hidden') },
    renderLabel(item) {
      if (item.type !== 'component') return item.name;
      const badge = item.tags?.map((t) => badges[t]).find(Boolean);
      if (!badge) return item.name;
      return (
        <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flex: 1 }}>
          <span>{item.name}</span>
          <span style={{ ...badge.style, padding: '2px 6px', fontSize: 11, lineHeight: 1, fontWeight: 600, borderRadius: 999, border: '1px solid' }}>
            {badge.label}
          </span>
        </span>
      );
    },
  },
});
