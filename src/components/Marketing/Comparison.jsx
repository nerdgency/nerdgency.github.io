/**
 * Formidable beside the other form add-ons (src/data/comparison.js): the
 * table, what Formidable can't do, and who should choose which.
 *
 * Every answer is a word as well as an icon, so it doesn't rely on colour.
 * On a narrow screen the table scrolls sideways with the first column held.
 */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {checked, groups, limits, picks, products} from '@site/src/data/comparison';
import styles from './comparison.module.css';

const answers = {
  yes: {mark: '✓', label: 'Yes'},
  partly: {mark: '~', label: 'Partly'},
  no: {mark: '✕', label: 'No'},
  unknown: {mark: '?', label: 'Not in their docs'},
};

function Answer({value: [kind, note]}) {
  if (kind === 'text') {
    return <span className={styles.fact}>{note}</span>;
  }

  const {mark, label} = answers[kind];

  return (
    <span className={clsx(styles.answer, styles[kind])}>
      <span className={styles.mark} aria-hidden="true">{mark}</span>
      <span>
        <b>{label}</b>
        {note && <small>{note}</small>}
      </span>
    </span>
  );
}

export function ComparisonTable() {
  return (
    <>
      <div className={styles.scroll} role="region" aria-label="Formidable, Freeform and Forms compared" tabIndex={0}>
        <table className={styles.table}>
          <thead>
            <tr>
              <td />
              {products.map((product) => (
                <th key={product.key} scope="col">
                  {product.url ? <a href={product.url}>{product.name}</a> : product.name}
                  <small>
                    {product.by} · {product.version}
                  </small>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.title}>
              <tr className={styles.group}>
                <th colSpan={products.length + 1} scope="colgroup">
                  <span>{group.title}</span>
                </th>
              </tr>
              {group.rows.map(([label, ...cells]) => {
                const to = cells[products.length];

                return (
                  <tr key={label}>
                    <th scope="row">{to ? <Link to={to}>{label}</Link> : label}</th>
                    {products.map((product, index) => (
                      <td key={product.key} className={index === 0 ? styles.ours : undefined}>
                        <Answer value={cells[index]} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
      <p className={styles.sources}>
        We made this table, so check it for yourself. It comes from{' '}
        <a href={products[1].url}>Freeform's docs</a>, <a href={products[2].url}>Forms' site and docs</a>, and the
        ExpressionEngine add-on store, as they were on {checked}. "Not in their docs" means we couldn't find it, not
        that it can't be done. If something is wrong or out of date,{' '}
        <Link to="/docs/formidable/getting-started/support">tell us</Link> and we'll fix it.
      </p>
    </>
  );
}

export function ComparisonNotes() {
  return (
    <div className={styles.notes}>
      <div>
        <h3>What Formidable can't do</h3>
        <ul className={styles.limits}>
          {limits.map(([what, instead]) => (
            <li key={what}>
              <b>{what}</b> {instead}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Which one to choose</h3>
        <dl className={styles.picks}>
          {picks.map((pick) => (
            <div key={pick.key}>
              <dt>{pick.name}, if…</dt>
              <dd>{pick.reasons}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
