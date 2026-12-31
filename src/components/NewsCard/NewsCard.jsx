import "./NewsCard.css";
import bookmark from "../../assets/bookmark.png";
import bookmarkBlue from "../../assets/bookmarkBlue.png";

function formatDateForUi(uiDate) {
  const date = new Date(uiDate);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function NewsCard({ article, isLoggedIn, handleSaveArticles, saveArticles }) {
  if (!article) return null;

  const sourceName = article?.source.name || "Unknown source";
  const title = article?.title || "No title ";
  const date = article?.publishedAt ? formatDateForUi(article.publishedAt) : "";
  const description = article?.description || "No description available";
  const image = article?.urlToImage || "No image available";
  const itSaved = saveArticles.some((saveArticle) => {
    return saveArticle.url === article.url;
  });

  return (
    <div className="news_cards">
      <button
        className={`card_save ${isLoggedIn ? "" : "card_saved_disabled"}`}
        type="button"
        onClick={() => {
          if (!isLoggedIn) {
            return;
          } else {
            handleSaveArticles(article);
          }
        }}
      >
        <img
          src={isLoggedIn && itSaved ? bookmarkBlue : bookmark}
          alt="bookmark"
        />
      </button>
      {!isLoggedIn && (
        <span className="card_save_message">Sign in to save articles</span>
      )}
      <img src={image} alt={title} className="news_card-image" />
      <p className="news_card-text">
        {date && <span className="news_card-date">{date}</span>}
        <span className="news_card-sub-title">{title}</span>
        <span className="news_card-description">{description}</span>
      </p>
      <p className="news_card-footer">{sourceName}</p>
    </div>
  );
}

export default NewsCard;
