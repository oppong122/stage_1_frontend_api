import "./SearchForm.css";
import { useState } from "react";

function SearchForm({ onSearch }) {
  const [keyword, setKewyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };
  return (
    <div className="search_form">
      <h1 className="search_form-title">What's going on in the world?</h1>
      <p className="search_form-sub">
        Find the latest news on any toppic and save them in your personal
        account
      </p>
      <form className="search_form_box" onSubmit={handleSubmit}>
        <input
          id="search-input"
          type="text"
          placeholder="Enter topic"
          className="search_box-input"
          value={keyword}
          onChange={(e) => setKewyword(e.target.value)}
        />
        <button className="search_button">Search</button>
      </form>
    </div>
  );
}

export default SearchForm;
