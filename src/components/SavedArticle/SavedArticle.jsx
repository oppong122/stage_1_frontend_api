import NewsCard from "../NewsCard/NewsCard";

function SavedArticle() {
  return (
    <div className="saved_article">
      <p className="article_header">Saved article</p>
      <h2 className="article_titel">Elise, you have 5 saved articles</h2>
      <p className="article_keywords">
        By keywords
        <span className="keywords">Nature, Yellowstones, and 2 othrs</span>
      </p>
      <div className="article_content">
        <NewsCard />
      </div>
    </div>
  );
}

export default SavedArticle;
