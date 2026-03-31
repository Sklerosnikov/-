import "./MatchesSection.scss";

const MOCK_MATCHES = [
  {
    id: "m1",
    team1: "T1",
    team2: "Gen.G",
    time: "Today • 18:00",
  },
  {
    id: "m2",
    team1: "G2",
    team2: "Fnatic",
    time: "Tomorrow • 20:00",
  },
  {
    id: "m3",
    team1: "BLG",
    team2: "JDG",
    time: "Sat • 14:00",
  },
  {
    id: "m4",
    team1: "C9",
    team2: "TL",
    time: "Sun • 16:00",
  },
];

const MatchesSection = () => {
  return (
    <section className="matches" aria-label="Upcoming matches">
      <div className="matches__container">
        <div className="matches__header">
          <h2 className="matches__title">Upcoming Matches</h2>
          <button className="matches__cta" type="button">
            View All
          </button>
        </div>

        <div className="matches__grid">
          {MOCK_MATCHES.map((m) => (
            <article className="matches__card" key={m.id}>
              <div className="matches__teams">
                <span className="matches__team">{m.team1}</span>
                <span className="matches__vs">vs</span>
                <span className="matches__team">{m.team2}</span>
              </div>
              <div className="matches__meta">{m.time}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MatchesSection;
