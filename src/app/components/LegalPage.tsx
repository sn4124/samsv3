import type { LegalBlock } from "../content/legal";

export default function LegalPage({
  title,
  blocks,
}: {
  title: string;
  blocks: LegalBlock[];
}) {
  return (
    <section className="legal-section">
      <div className="container">
        <article className="legal-sheet">
          <h1 className="legal-title">{title}</h1>
          <div className="legal-body">
            {blocks.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="legal-h2">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={i} className="legal-h3">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="legal-ul">
                    {block.items.map((item, j) => (
                      <li key={j} className="legal-li">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="legal-p">
                  {block.text}
                </p>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
