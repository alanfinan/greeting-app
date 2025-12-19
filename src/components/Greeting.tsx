import { useState } from "react";

export default function GreetingApp() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  const handleGreet = () => {
    if (!name.trim()) return;
    setGreeting(`Hello, ${name}! Welcome to the React Greeting App.`);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h4 className="card-title mb-4">React Greeting App</h4>

              <div className="form-group mb-3">
                <label className="form-label">Enter your name:</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <button className="btn btn-primary w-100" onClick={handleGreet}>
                Greet Me
              </button>

              {greeting && <p className="mt-4 fw-bold">{greeting}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
