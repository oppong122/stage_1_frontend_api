import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import { initialCards, cardSteps } from "../../utils/constant";
import { newsArticles } from "../../utils/newsApi";

import "./App.css";
import Header from "../Header/Header";

import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import LoginModal from "../LoginModal/LoginModal";

import RegisterModal from "../RegisterModal/RegisterModal";
import SavedArticle from "../SavedArticle/SavedArticle";

function App() {
  const [activeModal, setActiveModal] = useState("");
  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [article, setArticle] = useState([]);
  const [isFileLoading, setIsFileLoading] = useState(false);
  const [visibleCount, setVisbleCount] = useState(initialCards);
  const [errorMessage, setErrorMessage] = useState("");
  const [keywordError, setkeywordError] = useState("");
  const [isNothingFound, setIsNothingFound] = useState(false);
  const [saveArticles, setSaveArticles] = useState([]);

  // const [currentUser, setCurrentUser] = useState(null);

  const handleOpenModal = () => {
    console.log(activeModal);
    setActiveModal("login");
  };

  const handleSaveArticles = (article) => {
    setSaveArticles((prev) => {
      return [...prev, article];
    });
  };

  console.log(isLoggedIn);

  const handleLoggin = (data) => {
    console.log("Handle LoggIns:", data);
    setisLoggedIn(true);
    // setCurrentUser()
    handleCloseModal();

    return Promise.resolve();
  };

  const handleLoginSwitch = () => {
    setActiveModal("login");
  };

  const handleRegisterSwitch = () => {
    setActiveModal("register");
  };
  const handleRegiterModal = ({ email, password, name }) => {
    setActiveModal("register");

    console.log("Register data:", email, password, name);
    return Promise.resolve();
  };

  const handleCloseModal = () => {
    setActiveModal("");
  };

  const handleSearch = (keyword) => {
    const trimmed = keyword.trim();

    if (!trimmed) {
      setkeywordError("Please enter a keyword");
      return;
    }

    setkeywordError("");
    setIsFileLoading(true);
    setErrorMessage("");
    setIsNothingFound(false);
    setArticle([]);
    setVisbleCount(initialCards);

    newsArticles(trimmed)
      .then((result) => {
        if (result.length === 0) {
          setIsNothingFound(true);
          return;
        }
        setArticle(result);
      })
      .catch((err) => {
        console.error(err);
        setErrorMessage("Sorry,something went wrong. Please try again");
      })
      .finally(() => {
        setIsFileLoading(false);
      });
  };

  const visibleArticles = article.slice(0, visibleCount);
  const isShowMoreVisible = article.length > 0 && visibleCount < article.length;

  const handleShowMore = () => {
    setVisbleCount((prev) => prev + cardSteps);
  };

  return (
    <div className="page">
      <div className="page_content">
        <Header
          onRegisterClick={handleRegisterSwitch}
          onLoginClick={handleLoginSwitch}
          handleOpenModal={handleOpenModal}
          handleRegiterModal={handleRegiterModal}
          isLoggedIn={isLoggedIn}
        />

        <Routes>
          <Route path="/SavedArticle" element={<SavedArticle />} />

          <Route
            path="/"
            element={
              <Main
                saveArticles={saveArticles}
                handleSaveArticles={handleSaveArticles}
                onShowMore={handleShowMore}
                onSearch={handleSearch}
                keywordError={keywordError}
                isNothingFound={isNothingFound}
                errorMessage={errorMessage}
                article={visibleArticles}
                isLoggedIn={isLoggedIn}
                isFileLoading={isFileLoading}
                isShowMoreVisible={isShowMoreVisible}
                visibleCount={visibleCount}
              />
            }
          />
        </Routes>

        <LoginModal
          isOpen={activeModal === "login"}
          handleCloseModal={handleCloseModal}
          onRegisterSwitch={handleRegisterSwitch}
          onLogin={handleLoggin}
        />
        <RegisterModal
          isOpen={activeModal === "register"}
          handleCloseModal={handleCloseModal}
          onLoginSwitch={handleLoginSwitch}
          onRegister={handleRegiterModal}
        />
        <Footer />
      </div>
    </div>
  );
}

export default App;
