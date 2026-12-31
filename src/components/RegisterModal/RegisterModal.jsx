import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useState } from "react";

function RegisterModal({
  isOpen,
  handleCloseModal,
  onLoginSwitch,
  onRegister,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const isDisabled =
    email.trim() === "" || password.trim() === "" || name.trim() === "";

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submit Register");
    onRegister({ email, password, name }).then(() => {
      setEmail("");
      setPassword("");
      setName("");
    });
  };

  return (
    <ModalWithForm
      buttonText="Sign up"
      title="Sign up"
      isOpen={isOpen}
      handleCloseModal={handleCloseModal}
      onSubmit={handleSubmit}
      isDisabled={isDisabled}
      //   onClick={onLoginSwitch}
      secondaryButton={
        <button
          type="button"
          className="rendered_button"
          onClick={onLoginSwitch}
        >
          Log In
        </button>
      }
    >
      <label htmlFor="register-email" className="modal_form-label">
        Email
        <input
          type="email"
          name="email"
          className="modal_form-input"
          placeholder="nana0249122@gmail.com"
          required
          id="register-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label htmlFor="register-password" className="modal_form-label">
        Password
        <input
          name="password"
          type="password"
          className="modal_form-input"
          placeholder="Enter password"
          required
          minLength="7"
          id="register-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>

      <label htmlFor="register-userName" className="modal_form-label">
        Name
        <input
          type="text"
          name="name"
          className="modal_form-input"
          placeholder="Enter name"
          id="user-name"
          required
          minLength="2"
          maxLength="30"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
    </ModalWithForm>
  );
}

export default RegisterModal;
