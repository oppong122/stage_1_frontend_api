import { newsApiBaseUrl, newsApiKey } from "../utils/constant";
import { getLast7DaysRange } from "../utils/date";

export function newsArticles({ keyword }) {
  const { from, to } = getLast7DaysRange();

  const url = new URL(newsApiBaseUrl);

  url.searchParams.set("q", keyword);
  url.searchParams.set("from", from);
  url.searchParams.set("to", to);
  url.searchParams.set("pageSize", "100");
  url.searchParams.set("apiKey", newsApiKey);

  return fetch(url.toString())
    .then((res) => {
      if (!res.ok) {
        return Promise.reject(`News API error: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      if (data.status !== "ok") {
        return Promise.reject("News Api return non-ok status");
      }
      return data.articles || [];
    });
}
