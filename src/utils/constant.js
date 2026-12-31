export const newsApiBaseUrl =
  process.env.NODE_ENV === "production"
    ? "https://nomoreparties.co/news/v2/everything"
    : "https://newsapi.org/v2/everything";

// export const isSaved = saveArticles.some((saveArticle) => {
//   return saveArticle.url === article.url;
// });
export const newsApiKey = "fd1c76d253ed464b8e47df93f6c5b4ac";

export const cardSteps = 3;
export const initialCards = 3;
