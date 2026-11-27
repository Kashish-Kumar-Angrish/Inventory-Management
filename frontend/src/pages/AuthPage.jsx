import { useState } from "react";
import Icon from "../component/Icon";
import { apiRequest } from "../api";

function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isRegister = mode === "register";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const name = isRegister ? String(formData.get("name") || "").trim() : "";

    if (isRegister) {
      if (name.length < 2 || name.length > 100) {
        setError("Please enter a valid name (2 to 100 characters).");
        setIsSubmitting(false);
        return;
      }

      if (/[@#$%^&*]/.test(name) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(name)) {
        setError("Please enter your name as per your documents.");
        setIsSubmitting(false);
        return;
      }
    }

    if (isRegister && password.toLowerCase() === email) {
      setError("Your password must be different from your email address.");
      setIsSubmitting(false);
      return;
    }

    if (isRegister && !/[A-Z]/.test(password)) {
      setError("Your password must include at least one uppercase letter.");
      setIsSubmitting(false);
      return;
    }

    if (isRegister && !/[^A-Za-z0-9]/.test(password)) {
      setError("Your password must include at least one special character.");
      setIsSubmitting(false);
      return;
    }

    const payload = {
      email,
      password,
    };
    if (isRegister) payload.name = name;

    try {
      const result = await apiRequest(`/api/user/${isRegister ? "register" : "login"}`, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (!result.data?.token) {
        throw new Error(result.message || "We couldn't sign you in. Please try again.");
      }

      onAuthenticated({
        id: result.data.id,
        name: result.data.name,
        email: result.data.email,
        token: result.data.token,
      });
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? "Unable to connect to the server. Check your connection and try again."
          : requestError.message,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-story">
        <div className="auth-story-pattern" aria-hidden="true" />
        <a className="brand auth-brand" href="/" aria-label="Stockroom home">
          <span className="brand-mark"><Icon name="box" size={22} /></span>
          <span>stockroom<span className="brand-period">.</span></span>
        </a>
        <div className="auth-story-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> INVENTORY, IN SYNC</div>
          <h1>Make room for<br />better business.</h1>
          <p>One calm, clear place to keep every product, order, and detail moving in the right direction.</p>
          <div className="auth-preview">
            <div className="preview-top">
              <span className="preview-label">INVENTORY HEALTH</span>
              <span className="preview-live"><i /> Live overview</span>
            </div>
            <div className="preview-metric"><strong>2,840</strong><span>items in stock</span></div>
            <div className="preview-bars" aria-hidden="true">
              {[34, 48, 39, 61, 46, 70, 56, 76, 57, 84, 66, 94, 72, 81, 60, 100, 79, 91].map((height, index) => (
                <i key={index} style={{ height: `${height}%`, opacity: 0.35 + (index / 18) * 0.65 }} />
              ))}
            </div>
            <div className="preview-foot"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>TODAY</span></div>
          </div>
        </div>
        <div className="auth-story-footer">
          <span>BUILT FOR THE WAY YOU WORK</span>
          <span>© 2025 Stockroom, Inc.</span>
        </div>
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand brand">
            <span className="brand-mark"><Icon name="box" size={21} /></span>
            <span>stockroom<span className="brand-period">.</span></span>
          </div>
          <div className="auth-heading">
            <div className="auth-step">{isRegister ? "GET STARTED" : "WELCOME BACK"}</div>
            <h2>{isRegister ? "Create your account" : "Good to see you again."}</h2>
            <p>{isRegister ? "Set up your workspace in just a few steps." : "Sign in to pick up right where you left off."}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <label className="field-label">
                Your name
                <input name="name" type="text" placeholder="e.g. Alex Morgan" autoComplete="name" minLength={2} maxLength={100} pattern="[^@#$%^&*]+" title="Enter a valid name" required />
              </label>
            )}
            <label className="field-label">
              Work email
              <input name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
            </label>
            <label className="field-label">
              Password
              <span className="password-wrap">
                <input name="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={6} required />
                <button className="password-toggle" type="button" onClick={() => setShowPassword((show) => !show)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
                </button>
              </span>
            </label>
            {!isRegister && <button className="forgot-link" type="button" onClick={() => setError("Password reset is not set up yet. Please contact your workspace administrator.")}>Forgot password?</button>}
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button button-primary auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
              {!isSubmitting && <Icon name="arrowRight" size={17} />}
            </button>
          </form>

          <div className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Stockroom?"}
            <button type="button" onClick={() => { setError(""); setMode(isRegister ? "login" : "register"); }}>
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </div>
          <div className="auth-secure"><span className="secure-dot" /> Your workspace is private and secure</div>
        </div>
      </section>
    </div>
  );
}

export default AuthPage;
