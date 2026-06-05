import React, { useState, useRef } from "react";
import "../classCss/ClassAddStudent.css";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PaymentIcon from "@mui/icons-material/Payment";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const AddStudentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    phoneNumber: "",
    emailAddress: "",
    courseName: "Badminton",
    trainingLevel: "Beginner",
    paymentMethod: "KPay",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        {/* Header with Back Button */}
        <div className="form-header">
          <button className="back-btn">
            <ArrowBackIcon fontSize="small" />
          </button>
          <h2>Add New Student</h2>
        </div>

        <div className="form-content">
          {/* Left Side: Personal & Course Details */}
          <div className="left-section">
            <div className="card">
              {/* Personal Details Section */}
              <div className="section-title">
                <PersonIcon className="icon" />
                <h3>Personal Details</h3>
              </div>

              <div className="form-group">
                <label>FULL NAME</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="e.g. Kaung"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="row-group">
                <div className="form-group flex-2">
                  <label>AGE</label>
                  <input
                    type="text"
                    name="age"
                    placeholder="Years"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group flex-1">
                  <label>GENDER</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={formData.gender === "Male"}
                        onChange={handleChange}
                      />{" "}
                      Male
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={formData.gender === "Female"}
                        onChange={handleChange}
                      />{" "}
                      Female
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>PHONE NUMBER</label>
                <input
                  type="text"
                  name="phoneNumber"
                  placeholder="09 xxxxxxxxx"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>EMAIL ADDRESS</label>
                <input
                  type="email"
                  name="emailAddress"
                  placeholder="example@mail.com"
                  value={formData.emailAddress}
                  onChange={handleChange}
                />
              </div>

              {/* Course Enrollment Section */}
              <div className="section-title margin-top-lg">
                <SearchIcon className="icon" />
                <h3>Course Enrollment</h3>
              </div>
              <div className="row-group">
                <div className="form-group flex-1">
                  <label>COURSE NAME</label>
                  <select
                    name="courseName"
                    value={formData.courseName}
                    onChange={handleChange}
                  >
                    <option value="Badminton">Badminton</option>
                    <option value="Tennis">Tennis</option>
                  </select>
                </div>
                <div className="form-group flex-1">
                  <label>TRAINING LEVEL</label>
                  <select
                    name="trainingLevel"
                    value={formData.trainingLevel}
                    onChange={handleChange}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Fees & Payment */}
          <div className="right-section">
            {/* Total Fees Card */}
            <div className="card total-fees-card">
              <span className="fees-label">TOTAL FEES</span>
              <div className="fees-amount">
                25,000 <span className="currency">Ks</span>
              </div>
              <span className="fees-subtext">
                Standard monthly training rate
              </span>
            </div>

            {/* Payment Details Card */}
            <div className="card margin-top-md">
              <div className="section-title payment-title">
                <PaymentIcon className="icon-red" fontSize="small" />
                <h3>Payment Details</h3>
              </div>

              <div className="form-group">
                <label>PAYMENT METHOD</label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="KPay">KPay</option>
                  <option value="WaveMoney">WaveMoney</option>
                </select>
              </div>

              <div className="form-group">
                <label>PAYMENT INFO</label>
                <div className="info-box">
                  <div className="info-row">
                    <span className="info-label">Kpay Name</span>
                    <span className="info-value">Admin Name</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Kpay Number</span>
                    <span className="info-value text-muted">09 xxxxxxxxx</span>
                  </div>
                </div>
              </div>

              {/* Upload Area */}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              <div className="upload-zone" onClick={handleUploadClick}>
                <CloudUploadIcon className="upload-icon" />
                <span>
                  {selectedFile ? selectedFile.name : "Click to upload receipt"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="btn-cancel">Cancel</button>
              <button className="btn-create">Create</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStudentForm;
