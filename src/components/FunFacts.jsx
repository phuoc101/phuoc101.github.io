import { useState } from 'react';

/**
 * A small "click for a random fact" card. Facts are authored in
 * content/pages/about.md under `fun_facts`, so adding one needs no code edits.
 */
export default function FunFacts({ facts = [] }) {
  const [index, setIndex] = useState(null);
  const [round, setRound] = useState(0);

  const pick = () => {
    if (!facts.length) return;
    let next = Math.floor(Math.random() * facts.length);
    if (facts.length > 1 && next === index) next = (next + 1) % facts.length;
    setIndex(next);
    setRound((n) => n + 1);
  };

  return (
    <section className="container section fun-facts" aria-label="Fun facts">
      <div className="fun-facts__panel">
        <div className="fun-facts__lead">
          <p className="fun-facts__kicker">off the clock</p>
          <h2 className="fun-facts__title">A little more human</h2>
          <p className="fun-facts__copy">
            Robots read the room for a living. I just collect random facts.
          </p>
          <button type="button" className="fun-facts__button" onClick={pick}>
            <span className="fun-facts__emoji" aria-hidden="true">🎉</span>
            Click me to see fun things
          </button>
        </div>

        <div className="fun-facts__stage" aria-live="polite">
          {index === null ? (
            <div className="fun-facts__empty">
              <span aria-hidden="true">👀</span>
              <p>No facts yet — hit the button.</p>
            </div>
          ) : (
            <div className="fun-facts__card" key={round}>
              <span className="fun-facts__spark" aria-hidden="true">✨</span>
              <p>{facts[index]}</p>
              <button type="button" className="fun-facts__again" onClick={pick}>
                Another one <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
