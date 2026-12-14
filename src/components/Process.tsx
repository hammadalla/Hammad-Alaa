import { process } from '../content';
import { Line } from './Line';

export function Process() {
  return (
    <section className="process" id="process" aria-labelledby="process-title">
      <div className="section-head">
        <h2 className="label" id="process-title">
          <Line>{process.label}</Line>
        </h2>
        <p className="label label--dim">{process.heading}</p>
      </div>
      <ol className="steps">
        {process.steps.map((step) => (
          <li className="step" key={step.index}>
            <p className="step__index label label--dim">{step.index}</p>
            <h3 className="step__title">{step.title}</h3>
            <p className="step__line">{step.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
