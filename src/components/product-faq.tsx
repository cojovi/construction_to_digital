import Link from "next/link";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { ProductQuestion } from "@/lib/product-details";
import { getSolution } from "@/lib/solutions";

export function ProductFaq({ questions }: { questions: readonly ProductQuestion[] }) {
  return (
    <div className="product-faq">
      {questions.map(({ question, answer, related }) => {
        const product = related && getSolution(related);
        return (
          <details key={question}>
            <summary>{question}<PlusIcon size={19} aria-hidden="true" /></summary>
            <p>
              {answer}
              {product && <Link className="hud-link" href={product.href}>Explore {product.shortName} ↗</Link>}
            </p>
          </details>
        );
      })}
    </div>
  );
}
