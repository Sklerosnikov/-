import "./Hero.scss";

const Hero = () => {
  return (
    <section className="hero" aria-label="Featured event">
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">LIVE EVENT</p>
          <h1 className="hero__title">Worlds 2024</h1>
          <p className="hero__subtitle">
            The biggest stage. The best teams. Watch the action live.
          </p>

          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary" type="button">
              Watch Live
            </button>
            <button className="hero__btn hero__btn--secondary" type="button">
              View Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
