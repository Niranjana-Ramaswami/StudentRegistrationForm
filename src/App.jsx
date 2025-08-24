import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./App.css";
import swal from "sweetalert";

function App() {
  const formik = useFormik({
    initialValues: {
      name: "",
      address: "",
      mobile: "",
      email: "",
      gender: "",
      dob: "",
      course: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      address: Yup.string().required("Address is required"),
      mobile: Yup.string()
        .min(10, "Mobile must be 10 digits")
        .max(10, "Mobile must be 10 digits")
        .required("Mobile is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      gender: Yup.string().required("Gender is required"),
      dob: Yup.date().required("Date of birth is required"),
      course: Yup.string().required("Course selection is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      swal({
        title: " Data Stored Successfully!",
        text:
          `Name: ${values.name}\n` +
          `Address: ${values.address}\n` +
          `Mobile: ${values.mobile}\n` +
          `Email: ${values.email}\n` +
          `Gender: ${values.gender}\n` +
          `DOB: ${values.dob}\n` +
          `Course: ${values.course}`,
        icon: "success",
        button: "OK",
      }).then(() => {
        resetForm();
      });
    },
  });

  return (
    <div className="app-container">
      <div className="form-wrapper">
        {/* Image */}
        <div className="form-left">
          <img
            src="https://img.freepik.com/premium-vector/back-school-books-education-research-illustration_1893-2633.jpg?w=2000"
            alt="Form Logo"
          />
        </div>

        {/* Form */}
        <div className="form-right">
          <h2>Higher Secondary Admission Form</h2>

          <form onSubmit={formik.handleSubmit}>
            {/* Name */}
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                className="form-input"
                onChange={formik.handleChange}
                value={formik.values.name}
              />
              {formik.errors.name && <div className="error">{formik.errors.name}</div>}
            </div>

            {/* Address */}
            <div className="form-group">
              <label>Address:</label>
              <textarea
                name="address"
                className="form-textarea"
                rows="3"
                onChange={formik.handleChange}
                value={formik.values.address}
              />
              {formik.errors.address && <div className="error">{formik.errors.address}</div>}
            </div>

            {/* Mobile */}
            <div className="form-group">
              <label>Mobile:</label>
              <input
                type="text"
                name="mobile"
                className="form-input"
                onChange={formik.handleChange}
                value={formik.values.mobile}
              />
              {formik.errors.mobile && <div className="error">{formik.errors.mobile}</div>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                className="form-input"
                onChange={formik.handleChange}
                value={formik.values.email}
              />
              {formik.errors.email && <div className="error">{formik.errors.email}</div>}
            </div>

            {/* Gender */}
            <div className="form-group">
              <label>Gender:</label>
              <div>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    onChange={formik.handleChange}
                    checked={formik.values.gender === "Male"}
                  />{" "}
                  Male
                </label>{" "}
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    onChange={formik.handleChange}
                    checked={formik.values.gender === "Female"}
                  />{" "}
                  Female
                </label>
              </div>
              {formik.errors.gender && <div className="error">{formik.errors.gender}</div>}
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label>Date of Birth:</label>
              <input
                type="date"
                name="dob"
                className="form-input"
                onChange={formik.handleChange}
                value={formik.values.dob}
              />
              {formik.errors.dob && <div className="error">{formik.errors.dob}</div>}
            </div>

            {/* Course */}
            <div className="form-group">
              <label>Course:</label>
              <select
                name="course"
                className="form-select"
                onChange={formik.handleChange}
                value={formik.values.course}
              >
                <option value="">-- Select Course --</option>
                <option value="Biology">Biology</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Humanities">Humanities</option>
              </select>
              {formik.errors.course && <div className="error">{formik.errors.course}</div>}
            </div>

            {/* Buttons */}
            <div className="button-group">
              <button type="submit" className="btn-submit">
                Register
              </button>
              <button type="button" onClick={formik.resetForm} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
