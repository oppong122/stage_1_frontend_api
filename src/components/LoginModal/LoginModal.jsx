import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useState } from "react";
import "./LoginModal.css";

function LoginModal({ isOpen, handleCloseModal, onRegisterSwitch, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isDisabled = email.trim() === "" || password.trim() === "";

  const handleSubmit = (e) => {
    e.preventDefault();

    onLogin({ email, password })
      .then(() => {
        setEmail("");
        setPassword("");
      })
      .catch((err) => console.error(err));
  };

  return (
    <ModalWithForm
      buttonText="Sign in"
      title="Sign in"
      isOpen={isOpen}
      isDisabled={isDisabled}
      onSubmit={handleSubmit}
      handleCloseModal={handleCloseModal}
      secondaryButton={
        <button
          type="button"
          className="rendered_button"
          onClick={onRegisterSwitch}
        >
          Sign up
        </button>
      }
    >
      <label className="modal_form-label" htmlFor="email">
        Email
        <input
          name="email"
          id="email"
          className="modal_form-input"
          type="email"
          placeholder="Enter email"
          required
          minLength="2"
          maxLength="30"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="modal_form-label2" htmlFor="password">
        Password
        <input
          name="password"
          id="password"
          className="modal_form-input"
          type="password"
          placeholder="Enter password"
          required
          minLength="2"
          maxLength="30"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
    </ModalWithForm>
  );
}

export default LoginModal;
