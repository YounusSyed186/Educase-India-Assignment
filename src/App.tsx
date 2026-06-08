import type { FormEvent, ReactNode } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import profilePhoto from "./assets/profile-photo.png";
import "./App.css";

type RoutePath = "/" | "/login" | "/signup" | "/account";

type FieldProps = {
  id: string;
  label: string;
  className?: string;
  placeholder?: string;
  value?: string;
  type?: string;
  required?: boolean;
};

type ButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  tone?: "primary" | "secondary" | "muted";
  onClick?: () => void;
  type?: "button" | "submit";
};

function MobileShell({ children }: { children: ReactNode }) {
  return (
    <main className="stage" aria-label="PopX mobile app preview">
      <section className="phone" aria-label="PopX application">
        {children}
      </section>
    </main>
  );
}

function ActionButton({
  children,
  disabled = false,
  tone = "primary",
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      className={`actionButton actionButton--${tone}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

function Field({
  id,
  label,
  className = "",
  placeholder = "",
  value,
  type = "text",
  required = false,
}: FieldProps) {
  const requiredMark = required ? "*" : "";

  return (
    <label className={`field ${className}`} htmlFor={id}>
      <span>
        {label}
        {requiredMark && <em>{requiredMark}</em>}
      </span>
      <input
        aria-required={required}
        defaultValue={value}
        id={id}
        placeholder={placeholder}
        required={required}
        type={type}
      />
    </label>
  );
}

function Welcome({ navigate }: { navigate: (route: RoutePath) => void }) {
  return (
    <div className="screen screen--welcome">
      <h1 className="welcomeTitle">Welcome to PopX</h1>
      <p className="welcomeCopy">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <div className="buttonStack" aria-label="Authentication actions">
        <ActionButton onClick={() => navigate("/signup")}>
          Create Account
        </ActionButton>
        <ActionButton onClick={() => navigate("/login")} tone="secondary">
          Already Registered? Login
        </ActionButton>
      </div>
    </div>
  );
}

function Login({ navigate }: { navigate: (route: RoutePath) => void }) {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/account");
  };

  return (
    <div className="screen screen--form">
      <h1 className="loginTitle">Signin to your PopX account</h1>
      <p className="intro loginIntro">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      <form className="authForm authForm--login" onSubmit={onSubmit}>
        <Field
          className="field--loginEmail"
          id="email"
          label="Email Address"
          placeholder="Enter email address"
        />
        <Field
          className="field--loginPassword"
          id="password"
          label="Password"
          placeholder="Enter password"
          type="password"
        />
        <ActionButton tone="muted" type="submit">
          Login
        </ActionButton>
      </form>
    </div>
  );
}

function Signup({ navigate }: { navigate: (route: RoutePath) => void }) {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/account");
  };

  return (
    <div className="screen screen--signup">
      <h1 className="signupTitle">Create your PopX account</h1>
      <form className="authForm authForm--signup" onSubmit={onSubmit}>
        <Field
          className="field--fullName"
          id="fullName"
          label="Full Name"
          required
          value="Marry Doe"
        />
        <Field
          className="field--phone"
          id="phone"
          label="Phone number"
          required
          type="tel"
          value="Marry Doe"
        />
        <Field
          className="field--signupEmail"
          id="signupEmail"
          label="Email address"
          required
          value="Marry Doe"
        />
        <Field
          className="field--signupPassword"
          id="signupPassword"
          label="Password"
          required
          value="Marry Doe"
        />
        <Field
          className="field--company"
          id="company"
          label="Company name"
          value="Marry Doe"
        />
        <fieldset className="agencyGroup">
          <legend>
            Are you an Agency?<em>*</em>
          </legend>
          <label>
            <input defaultChecked name="agency" type="radio" value="yes" />
            <span>Yes</span>
          </label>
          <label>
            <input name="agency" type="radio" value="no" />
            <span>No</span>
          </label>
        </fieldset>
        <div className="signupCta">
          <ActionButton type="submit">Create Account</ActionButton>
        </div>
      </form>
    </div>
  );
}

function AccountSettings() {
  return (
    <div className="screen screen--account">
      <header className="accountHeader">
        <h1>Account Settings</h1>
      </header>
      <section className="profileCard" aria-labelledby="profile-name">
        <div className="profileTop">
          <div className="avatar" aria-hidden="true">
            <span className="avatarPhoto">
              <img alt="" src={profilePhoto} />
            </span>
            <span className="cameraBadge" />
          </div>
          <div>
            <h2 id="profile-name">Marry Doe</h2>
            <p>Marry@gmail.com</p>
          </div>
        </div>
        <p className="bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </section>
    </div>
  );
}

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const goTo = (route: RoutePath) => navigate(route);

  return (
    <MobileShell>
      <div className="routeFrame" key={location.pathname}>
        <Routes>
          <Route element={<Welcome navigate={goTo} />} path="/" />
          <Route element={<Login navigate={goTo} />} path="/login" />
          <Route element={<Signup navigate={goTo} />} path="/signup" />
          <Route element={<AccountSettings />} path="/account" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
      </div>
    </MobileShell>
  );
}

export default App;
