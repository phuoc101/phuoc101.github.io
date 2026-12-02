/**
 * Speech bubble attached to the mascot. Before the first click it shows a
 * nudge; after that it shows the fact the visitor landed on, with a control
 * for another one. Facts come from `fun_facts` in content/pages/about.md.
 */
export default function FunFactBubble({ fact, round, onNext }) {
  return (
    <div className="fact-bubble">
      <div className="fact-bubble__live" role="status" aria-live="polite">
        {fact ? (
          <p className="fact-bubble__text fact-bubble__pop" key={round}>
            {fact}
          </p>
        ) : (
          <p className="fact-bubble__hint">
            <span aria-hidden="true">👀</span>
            <span>
              Psst — <em>tap the penguin</em> for a random fact.
            </span>
          </p>
        )}
      </div>
      {fact ? (
        <button type="button" className="fact-bubble__again" onClick={onNext}>
          Another one <span aria-hidden="true">→</span>
        </button>
      ) : null}
    </div>
  );
}
