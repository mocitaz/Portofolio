// src/sections/Playground.jsx
import React, { useMemo, useState } from 'react';
import FadeInSection from '../components/FadeInSection';
import SectionShell from '../components/SectionShell.jsx';
import './Playground.css';

const positive = [
  'great','love','awesome','amazing','excellent','brilliant','superb','cool','nice','wonderful','fantastic','incredible','solid','stellar','marvelous','outstanding','impressive','sleek','elegant','clean','fast','snappy','responsive','reliable','stable','smooth','polished','refined','powerful','intuitive','friendly','usable','accessible',
  'bagus','mantap','keren','hebat','luar biasa','wah','wow','top','mantul','kenceng','stabil','rapih','cepat','halus','ringan','canggih','modern','kekinian','intuitif','mudah','bersih','rapi','unggul','mantaff','maksimal'
];
const negative = [
  'bad','hate','terrible','awful','poor','buggy','slow','laggy','crash','broken','ugly','worse','confusing','clunky','unusable','unintuitive','inconsistent','bloated','heavy','unstable','sluggish','delay','freeze','hang',
  'jelek','buruk','parah','lemot','ngelag','error','gagal','ngehang','berantakan','membingungkan','berat','lambat','bikin pusing','ga jelas','kurang','cacat','kacau','nge-crash'
];

const analyze = (text) => {
  const t = text.toLowerCase();
  let score = 0;
  positive.forEach(w => { if (t.includes(w)) score += 1; });
  negative.forEach(w => { if (t.includes(w)) score -= 1; });
  return score > 0 ? 'Positive' : score < 0 ? 'Negative' : 'Neutral';
};

const highlight = (text) => {
  const words = text.split(/(\s+)/);
  return words.map((w, i) => {
    const lw = w.toLowerCase();
    if (positive.includes(lw)) return <span key={i} style={{ background: '#DCFCE7', color: '#166534', borderRadius: 4, padding: '0 4px' }}>{w}</span>;
    if (negative.includes(lw)) return <span key={i} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 4, padding: '0 4px' }}>{w}</span>;
    return <span key={i}>{w}</span>;
  });
};

const Playground = () => {
  const [input, setInput] = useState('This project is awesome!');
  const output = useMemo(()=> analyze(input), [input]);
  return (
    <SectionShell id="playground" className="playground-section">
      <div className="container">
        <FadeInSection><h2>Playground</h2></FadeInSection>
        <FadeInSection>
          <div className="pg-box">
            <div className="pg-left">
              <label htmlFor="pg-input">Coba kalimat (English atau Indonesia)</label>
              <textarea id="pg-input" value={input} onChange={(e)=> setInput(e.target.value)} />
            </div>
            <div className="pg-right">
              <div className={`pg-result ${output.toLowerCase()}`}>{output}</div>
              <p className="pg-hint">{highlight(input)}</p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </SectionShell>
  );
};

export default Playground;

