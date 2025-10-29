// src/components/PortfolioFilter.jsx
import React, { useMemo, useState } from 'react';
import './PortfolioFilter.css';

const categories = ['All', 'Web', 'Mobile', 'AI/ML', 'Data'];

export const getCategory = (project) => {
  const tech = (project.technologies || []).join(' ').toLowerCase();
  if (/react|laravel|php|html|css|javascript|node/.test(tech)) return 'Web';
  if (/android|ios|flutter|react native|kotlin|swift/.test(tech)) return 'Mobile';
  if (/ml|ai|pytorch|tensorflow|sklearn|deep/.test(tech)) return 'AI/ML';
  if (/sql|data|pandas|visualization|bigquery|oracle/.test(tech)) return 'Data';
  return 'Web';
};

const PortfolioFilter = ({ items, value, onChange, counts = {} }) => {
  const [internal, setInternal] = useState('All');
  const active = value ?? internal;
  const filtered = useMemo(() => {
    if (active === 'All') return items;
    return items.filter((p) => getCategory(p) === active);
  }, [active, items]);

  const handleClick = (cat) => {
    if (onChange) onChange(cat, filtered);
    else setInternal(cat);
  };

  return (
    <div className="pf-wrapper">
      <div className="pf-tabs">
        {categories.map((cat) => {
          const c = counts[cat] ?? (cat==='All' ? items.length : undefined);
          return (
            <button key={cat} className={`pf-tab ${active===cat?'active':''}`} onClick={() => handleClick(cat)}>
              {cat}{typeof c === 'number' ? <span className="pf-count">{c}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PortfolioFilter;

