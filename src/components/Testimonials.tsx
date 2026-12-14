import { testimonials } from '../content';
import { Line } from './Line';

/**
 * Renders only real entries. With none supplied the section does not exist on
 * the page at all: no placeholder cards, no invented names.
 *
 * To publish one, add to `testimonials` in src/content.ts:
 *   { quote: '…', name: '…', role: '…', company: '…' }
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="section-head">
        <h2 className="label" id="testimonials-title">
          <Line>Testimonials</Line>
        </h2>
        <p className="label label--dim">What clients say</p>
      </div>
      <ul className="quotes">
        {testimonials.map((entry) => (
          <li className="quote" key={`${entry.name}-${entry.company}`}>
            <blockquote>{entry.quote}</blockquote>
            <p className="quote__by">
              {entry.name}
              <span className="quote__role">
                {entry.role}, {entry.company}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
