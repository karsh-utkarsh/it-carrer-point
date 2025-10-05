import React, { useState } from "react";
import "./SignupPage.css";
 

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    branch: "",
    position: "",
    dob: "",
    gender: "",
    description: "",
    education: [{ degree: "", university: "", grade: "" }],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;
    const updatedEducation = [...formData.education];
    updatedEducation[index][name] = value;
    setFormData({ ...formData, education: updatedEducation });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { degree: "", university: "", grade: "" }],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div className="signup-page">
      {/* Background mini images */}
      <img src= "/generated.png"></img>
     

      <div className="signup-card">
        <div className="signup-header">
          <h2>Sign Up</h2>
          <p>
            Already Member? <a href="#">Sign In</a>
          </p>
        </div>

        {/* Stepper */}
        <div className="stepper">
          <div className="step active">1 <span>Basic Details</span></div>
          <div className="step">2 <span>Contact Details</span></div>
          <div className="step">3 <span>Verification</span></div>
        </div>

        <form onSubmit={handleSubmit}>
          <h3 className="section-title">Basic Details</h3>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter Full Name"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Select Branch</label>
              <select name="branch" value={formData.branch} onChange={handleChange}>
                <option value="">Select Branch</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="IT">IT</option>
              </select>
            </div>

            <div className="form-group">
              <label>Position</label>
              <select name="position" value={formData.position} onChange={handleChange}>
                <option value="">Position</option>
                <option value="Student">Student</option>
                <option value="Faculty">Faculty</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                  />
                  Male
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                  />
                  Female
                </label>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Your description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
            />
          </div>

          <h3 className="section-title">Add Education</h3>
          {formData.education.map((edu, index) => (
            <div className="form-row" key={index}>
              <input
                type="text"
                name="degree"
                value={edu.degree}
                onChange={(e) => handleEducationChange(index, e)}
                placeholder="Degree Name"
              />
              <input
                type="text"
                name="university"
                value={edu.university}
                onChange={(e) => handleEducationChange(index, e)}
                placeholder="Select University"
              />
              <input
                type="text"
                name="grade"
                value={edu.grade}
                onChange={(e) => handleEducationChange(index, e)}
                placeholder="Grade"
              />
            </div>
          ))}
          <button type="button" className="add-btn" onClick={addEducation}>
            + Add Another Education
          </button>

          <div className="form-actions">
            <button type="button" className="cancel-btn">Cancel</button>
            <button type="submit" className="submit-btn">Save & Next</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
