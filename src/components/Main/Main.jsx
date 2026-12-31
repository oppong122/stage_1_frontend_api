import "./Main.css";
import About from "../About/about";
import NewsCard from "../NewsCard/NewsCard";
import SearchForm from "../SearchForm/SearchForm";
import Preloader from "../Preloader/Preloader";

function Main({
  saveArticles,
  handleSaveArticles,
  isLoggedIn,
  isFileLoading,
  errorMessage,
  isNothingFound,
  keywordError,
  article,
  onSearch,
  onShowMore,
  isShowMoreVisible,
}) {
  return (
    <main className="main">
      <div className="page_section">
        <SearchForm onSearch={onSearch} />
        {keywordError && <p className="search_form_error">Nothing Found</p>}
      </div>
      {isFileLoading && <Preloader />}

      {!isFileLoading && errorMessage && (
        <p className="news_card-error">{errorMessage}</p>
      )}

      {!isFileLoading && isNothingFound && (
        <p className="news_card-not-found">Nothing is found</p>
      )}

      {!isFileLoading && article.length > 0 && (
        <div className="news_card-container">
          <h2 className="news_card-title">Search results</h2>
          <div className="news_card-list">
            {article.map((item, index) => (
              <NewsCard
                handleSaveArticles={handleSaveArticles}
                key={item.url || index}
                isLoggedIn={isLoggedIn}
                article={item}
                saveArticles={saveArticles}
              />
            ))}
          </div>
          <div className="search_icon">
            {isShowMoreVisible && (
              <button className="search_more" onClick={onShowMore}>
                Show more
              </button>
            )}
          </div>
        </div>
      )}

      <About />
    </main>
  );
}

export default Main;
