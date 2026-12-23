import { CheckIcon } from "./Icons.tsx";
import "./ProvenResults.css";

const results = [
  "Unblock Sinus Pressure",
  "Reduce Migraines",
  "Alleviate Headaches",
  "Release Sciatic Pain",
  "Diminish Stress",
  "Decrease Anxiety",
  "Alleviate Depression",
  "Lower High Blood Pressure",
  "Lower Risk of Heart Attack",
  "Decrease Pain of Sore Muscles",
];

export function ProvenResults({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="card proven-results" aria-labelledby="proven-results-heading">
      <p className="eyebrow">Benefits of regular massage</p>
      <h2 id="proven-results-heading">Proven Results</h2>
      <ul>
        {results.map((r) => (
          <li key={r}>
            <CheckIcon />
            {r}
          </li>
        ))}
      </ul>
      {showLink && (
        <a className="text-link" href="/why-massage-therapy">
          Why massage therapy? &rarr;
        </a>
      )}
    </section>
  );
}
