import React from 'react';
import './ComparisonTable.css';

const ComparisonTable = ({ items = [] }) => {
  if (!items || items.length < 2) return <p className="compare-empty">Need at least 2 items to compare.</p>;

  // Find max values to highlight differences
  const maxRating = Math.max(...items.map(i => i.rating || 0));
  const maxPop = Math.max(...items.map(i => i.popularity || 0));

  return (
    <div className="compare-table-wrapper">
      <table className="compare-table">
        <thead>
          <tr>
            <th className="compare-table__label-col"></th>
            {items.map(item => (
              <th key={item.id} className="compare-table__header-cell">
                <span className="compare-table__emoji">{item.emoji}</span>
                <div className="compare-table__title">{item.title}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="compare-table__label">Rating</td>
            {items.map(item => (
              <td key={`rating-${item.id}`} className={item.rating === maxRating ? 'compare-highlight' : ''}>
                {item.rating || 'N/A'} {item.rating === maxRating && '⭐'}
              </td>
            ))}
          </tr>
          <tr>
            <td className="compare-table__label">Popularity</td>
            {items.map(item => (
              <td key={`pop-${item.id}`} className={item.popularity === maxPop ? 'compare-highlight' : ''}>
                {item.popularity || 'N/A'}%
              </td>
            ))}
          </tr>
          <tr>
            <td className="compare-table__label">Events / Coverage</td>
            {items.map(item => (
              <td key={`cov-${item.id}`}>
                {item.stats?.events || item.stats?.coverage || 'Standard'}
              </td>
            ))}
          </tr>
          <tr>
            <td className="compare-table__label">Features</td>
            {items.map(item => (
              <td key={`feat-${item.id}`}>
                {item.stats?.features || item.stats?.minStake || 'N/A'}
              </td>
            ))}
          </tr>
          <tr>
            <td className="compare-table__label">Tags</td>
            {items.map(item => (
              <td key={`tags-${item.id}`}>
                <div className="compare-tags">
                  {(item.tags || []).map(t => <span key={t} className="compare-tag">{t}</span>)}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            {items.map(item => (
              <td key={`action-${item.id}`}>
                <button className="compare-btn">Select {item.title}</button>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ComparisonTable;
