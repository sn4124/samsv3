import { useState } from "react";
import { Plus, X } from "lucide-react";

type FaqItem = { readonly q: string; readonly a: string };

export default function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
}: {
  items: readonly FaqItem[];
  heading?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-card">
      {heading && <h2 className="faq-heading">{heading}</h2>}
      <div className="faq-list">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="faq-item">
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="faq-question">{item.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? <X size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
