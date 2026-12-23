const results = [
  "Unblock Sinus Pressure",
  "Reduce Migraines",
  "Alleviate Headaches",
  "Release Sciatic Pain",
  "Diminish STRESS",
  "Decrease ANXIETY",
  "Alleviate DEPRESSION",
  "Lower High Blood Pressure",
  "Lower Risk of Heart Attack",
  "Decrease Pain of Sore Muscles",
];

export function ProvenResults() {
  return (
    <>
      <div className="box">
        <span className="box_top" />
        <h2 id="pr">Proven Results</h2>
        <ul>
          {results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <a id="lm" href="/why-massage-therapy">
          Learn More
        </a>
        <div className="clear" />
      </div>
      <div className="box_bottom" />
    </>
  );
}
