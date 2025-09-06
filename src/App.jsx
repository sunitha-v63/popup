import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css"; 

export default function App() {
  const [formData, setFormData] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setFormData({ name, email });
    setErrors({});
    const modalEl = document.getElementById("myModal");
    const modal = window.bootstrap.Modal.getInstance(modalEl);
    modal.hide();

    setName("");
    setEmail("");
  };

  return (
    <div className="p-5 text-center">
      <h2 className="mb-4">Modal Form</h2>
      <button
        className="btn btn-lg btn-gradient"
        data-bs-toggle="modal"
        data-bs-target="#myModal"
      >
        Open Form
      </button>
      {formData && (
        <div className="alert alert-info mt-4 shadow-lg rounded">
          <h5 className="mb-2">Submitted Data </h5>
          <p>
            <strong>Name:</strong> {formData.name} <br />
            <strong>Email:</strong> {formData.email}
          </p>
        </div>
      )}

      <div className="modal fade" id="myModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 shadow-lg">
            
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold text-dark">
                Enter Your Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body px-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-start">
                  <label className="form-label fw-semibold">Name</label>
                  <input
                    type="text"
                    className={`form-control rounded-pill ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className={`form-control rounded-pill ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-gradient w-100 rounded-pill mt-3"
                >
                  Submit 
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
