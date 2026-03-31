import "./Header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">LoL Esports</div>

      <nav className="header__nav" aria-label="Primary navigation">
        <a href="#">Matches</a>
        <a href="#">Schedule</a>
        <a href="#">Standings</a>
        <a href="#">Teams</a>
        <a href="#">News</a>
        <a href="#">Videos</a>
      </nav>

      <button className="header__btn" type="button">
        Watch Live
      </button>
    </header>
  );
};

export default Header;