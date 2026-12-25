/**
 * Page chrome for a component docs page, after the Untitled UI docs layout:
 *
 *   PageHeader — title row (h1 and previous/next arrows), the lead and
 *                resource link pills.
 *   PageNav    — previous/next cards at the foot of the page.
 *
 * Neighbours come from the live story index (showcase.tsx's loadIndex), in
 * sidebar order, so a new component page slots in with no edit here.
 *
 * Every colour is a --baps-docs-* property; class names are styled in
 * ../../src/_docs-shell.scss under .sbdocs-wrapper.
 */
import React, { useEffect, useState } from 'react';
import { useOf } from '@storybook/blocks';
import { loadIndex, type IndexEntry } from './showcase';
import { storybookUrl } from './prompt';

type Meta = { type: 'meta'; preparedMeta: { title: string; tags?: string[] } };

/* The docs entries of the same top-level section, in sidebar order. */
const useNeighbours = (title: string) => {
  const [pair, setPair] = useState<[IndexEntry?, IndexEntry?]>([]);
  useEffect(() => {
    let live = true;
    const section = title.split('/')[0];
    void loadIndex().then((all) => {
      const docs = all.filter((e) => e.type === 'docs' && e.title.split('/')[0] === section);
      const i = docs.findIndex((e) => e.title === title);
      if (live && i >= 0) setPair([docs[i - 1], docs[i + 1]]);
    });
    return () => {
      live = false;
    };
  }, [title]);
  return pair;
};

const leaf = (e: IndexEntry) => e.title.split('/').pop() ?? e.title;
const href = (e: IndexEntry) => storybookUrl(`/docs/${e.id}`);

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d={dir === 'prev' ? 'M12.5 8h-9m0 0L7.5 4M3.5 8l4 4' : 'M3.5 8h9m0 0L8.5 4m4 4-4 4'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PageHeader = ({
  title,
  lead,
  links = [],
  children,
}: {
  title: string;
  /** The one-line lead. MDX pages pass it as children instead, so inline
      markdown (`code`, links) in it still renders. */
  lead?: React.ReactNode;
  children?: React.ReactNode;
  links?: Array<{ label: string; href: string }>;
  /** Kept so pages written against the first version still compile; the
      title row no longer carries a Copy prompt (untitledui.com's has none). */
  copyOf?: unknown;
}) => {
  const meta = useOf('meta') as Meta;
  const [prev, next] = useNeighbours(meta.preparedMeta.title);

  return (
    <header className="baps-page-header">
      <div className="baps-page-header__row">
        <h1 id={title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>{title}</h1>
        <div className="baps-page-header__actions">
          {prev ? (
            <a className="baps-page-header__arrow" href={href(prev)} target="_top" aria-label={`Previous: ${leaf(prev)}`}>
              <Arrow dir="prev" />
            </a>
          ) : null}
          {next ? (
            <a className="baps-page-header__arrow" href={href(next)} target="_top" aria-label={`Next: ${leaf(next)}`}>
              <Arrow dir="next" />
            </a>
          ) : null}
        </div>
      </div>
      {lead ? <p className="baps-page-header__lead">{lead}</p> : null}
      {children ? <div className="baps-page-header__lead">{children}</div> : null}
      {links.length ? (
        <ul className="baps-page-header__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
};

export const PageNav = () => {
  const meta = useOf('meta') as Meta;
  const [prev, next] = useNeighbours(meta.preparedMeta.title);
  if (!prev && !next) return null;
  return (
    <nav className="baps-page-nav" aria-label="Pages">
      {prev ? (
        <a href={href(prev)} target="_top" className="baps-page-nav__card">
          <span className="baps-page-nav__hint">
            <Arrow dir="prev" /> Previous
          </span>
          <span className="baps-page-nav__name">{leaf(prev)}</span>
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a href={href(next)} target="_top" className="baps-page-nav__card baps-page-nav__card--next">
          <span className="baps-page-nav__hint">
            Next <Arrow dir="next" />
          </span>
          <span className="baps-page-nav__name">{leaf(next)}</span>
        </a>
      ) : null}
    </nav>
  );
};
