import { clients, hero, stack } from '../content';
import { SceneCanvas } from './SceneCanvas';

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <SceneCanvas />

      <div className="hero__in">
        <div className="hero__top">
          <p className="status">
            <span className="dot" aria-hidden="true" />
            {hero.kicker}
          </p>

          <h1 id="hero-title">
            <span className="line">
              <span className="line__in">{hero.name}</span>
            </span>
          </h1>

          <p className="hero__role">{hero.role}</p>
          <p className="hero__years">
            <span className="hero__years-num">{hero.years.value}</span> {hero.years.text}
          </p>
          <p className="lede">{hero.lede}</p>

          <div className="cta-row">
            <a className="btn btn--solid" href="#projects">
              {hero.primary}
            </a>
            <a className="btn btn--ghost" href={hero.cv} download>
              {hero.secondary} <span className="arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="clients">
          <p className="label">Client work</p>
          <ul className="clients__list">
            {clients.map((client) => (
              <li key={client.name}>
                {client.href ? (
                  <a href={client.href} target="_blank" rel="noopener noreferrer">
                    {client.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  client.name
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__foot">
          <ul className="stack">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="scrollhint">
            Scroll down <span className="arrow" aria-hidden="true">↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
