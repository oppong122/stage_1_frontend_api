import "./Header.css";

function Header({ handleOpenModal, isLoggedIn }) {
  return (
    <header className="header">
      <div className="header_title">NewsExplorer</div>
      <div className="header_sub">
        <p className="header__link header__link-active">Home</p>
        {isLoggedIn ? (
          <>newsArticles</>
        ) : (
          <button className="sign_in-button" onClick={handleOpenModal}>
            Sign in
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
