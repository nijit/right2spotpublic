import { useState } from "react";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="email-signup-container">
      {!submitted ? (
        <>
          <form onSubmit={handleSubmit} className="email-form">
            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              required
              className="email-input"
            />
            <button type="submit" className="email-button">
              Notify Me
            </button>
          </form>
          <div className="email-microcopy">
            No spam, ever. We’ll only contact you when we launch.
          </div>
        </>
      ) : (
        <p className="email-success-message">
          Thank you for signing up! We'll notify you when we launch.
        </p>
      )}
    </div>
  );
}
