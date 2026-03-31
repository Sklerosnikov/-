import "./NewsSection.scss";

const MOCK_NEWS = [
  {
    id: "n1",
    title: "Worlds 2024: Power Rankings",
    description: "A quick look at the favorites heading into the tournament.",
    image:
      "https://images.unsplash.com/photo-1605902711622-cfb43c44367f?auto=format&fit=crop&w=1200&q=60",
  },
  {
    id: "n2",
    title: "Patch Notes Breakdown",
    description: "Meta shifts, champion changes, and what to watch for this week.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=60",
  },
  {
    id: "n3",
    title: "Top Plays: Week Highlights",
    description: "The biggest moments from the latest matches, all in one place.",
    image:
      "https://images.unsplash.com/photo-1520975958225-4f0b1d5b3b73?auto=format&fit=crop&w=1200&q=60",
  },
];

const NewsSection = () => {
  return (
    <section className="news" aria-label="Featured news">
      <div className="news__container">
        <div className="news__header">
          <h2 className="news__title">Featured News</h2>
          <button className="news__cta" type="button">
            View All
          </button>
        </div>

        <div className="news__grid">
          {MOCK_NEWS.map((item) => (
            <article className="news__card" key={item.id}>
              <div className="news__media">
                <img
                  className="news__image"
                  src={item.image}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="news__body">
                <h3 className="news__cardTitle">{item.title}</h3>
                <p className="news__cardDesc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
