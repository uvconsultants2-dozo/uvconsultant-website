import { process } from "@/data/content";

export function Process({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="steps">
      {process.map((s, n) => (
        <li key={s.name}>
          <span className="step-n" aria-hidden="true">{n + 1}</span>
          <div><h3>{s.name}</h3><p>{detailed ? s.detail : s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
