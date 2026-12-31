import { useEffect } from "react";

import "./ModalWithForm.css";
import closeButton from "../../assets/close.png";

function ModalWithForm({
  children,
  isOpen,
  title,
  buttonText,
  onSubmit,
  isDisabled,

  secondaryButton,
  handleCloseModal,
}) {
  useEffect(() => {
    function handleEsc(event) {
      if (event.key === "Escape") {
        handleCloseModal();
      }
    }
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, handleCloseModal]);

  return (
    <div
      onClick={handleCloseModal}
      className={`modal ${isOpen ? "modal_opened" : ""}`}
    >
      <div onClick={(e) => e.stopPropagation()} className="modal_container">
        <h2 className="modal_title">{title}</h2>
        <button type="button" className="modal_close-button">
          <img
            onClick={handleCloseModal}
            className="close_btn"
            src={closeButton}
            alt="close"
          />
        </button>
        <form className="modal_form">
          {children}
          <div className="signin_signup-btn">
            <button
              onClick={onSubmit}
              type="submit"
              className="modal_submit"
              disabled={isDisabled}
            >
              {buttonText}
            </button>
          </div>
          <span className="secondary_button">
            or
            {secondaryButton}
          </span>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
