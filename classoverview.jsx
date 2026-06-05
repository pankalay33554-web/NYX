import React, { useState } from "react";
import Swal from "sweetalert2";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AddIcon from "@mui/icons-material/Add";
import "../classCss/a.css";

const AddClassForm = () => {
  const [selectedDays, setSelectedDays] = useState("");
  const [classImage, setClassImage] = useState(null);

  const [learningImage, setLearningImage] = useState(null);
  const [coachImage, setCoachImage] = useState(null);

  const [level, setLevel] = useState("");
  const [endTime, setEndTime] = useState("");

  const [mainTitle, setMainTitle] = useState("");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [aboutTitle, setAboutTitle] = useState("");

  const [biography, setBiography] = useState("");

  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [learningDescription, setLearningDescription] = useState("");
  const [coachName, setCoachName] = useState("");

  const [startTime, setStartTime] = useState("");

  const toggleDay = (day) => {
    setSelectedDays([day]);
  };

  const handleImageChange = (e, setImage) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  const days = {
    M: 1,
    TU: 2,
    W: 3,
    TH: 4,
    F: 5,
    SA: 6,
    SU: 7,
  };

  const BASE_URL = "http://38.60.216.25:5000";

  const API = {
    CREATE: `${BASE_URL}/api/course/trainingprogram`,
    GET_BY_ID: (id) => `${BASE_URL}/api/course/showtraining/${id}`,
  };

  // ======================
  // POST API
  // ======================
  const handleCreate = async () => {
    const formData = new FormData();

    formData.append("main_title", mainTitle);
    formData.append("about_title", aboutTitle);
    formData.append("details", details);
    formData.append("title", title);
    formData.append("price", Number(price));
    formData.append("description", description);

    formData.append("instructor_name", coachName);
    formData.append("biography", biography);

    formData.append("category_card_image", classImage);
    formData.append("learning_image", learningImage);
    formData.append("coach_file", coachImage);

    formData.append("_level", "beginner");
    formData.append("course_id", Number(11));

    formData.append("start_time", Number(startTime));
    formData.append("end_time", Number(endTime));

    formData.append("learning_description", learningDescription);

    formData.append("day_id", Number(days[selectedDays]));

    try {
      const res = await fetch(API.CREATE, {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      console.log("Raw response text:", text);
      console.log(text);

      const data = await res.json();
      console.log("SUCCESS:", data);
      if (res.ok) {
        alert("Class created successfully!");
        // Optionally, reset form fields here
      } else {
        alert("Failed to create class. Please try again.");
      }
    } catch (err) {
      console.log([...formData.entries()], err);
      console.log("level =", level);
      console.log("selectedDays =", selectedDays);
    }
  };

  return (
    <div className="custom-admin-container">
      {/* Top Header Navigation */}
      <header className="custom-header">
        <div className="custom-header-title">
          <button className="custom-back-btn">
            <ChevronLeftIcon />
          </button>
          <span>Badminton Pro Training Center</span>
        </div>
        <div className="custom-tabs-container">
          <div className="custom-tab custom-active-tab">
            <AddIcon /> Add Class
          </div>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="custom-form-grid">
        {/* Left Column */}
        <div className="custom-form-column">
          {/* Main Class Photo Section */}
          <section className="custom-form-card">
            <div className="custom-section-title">Main Class Photo</div>
            <label
              className="custom-upload-box main-photo-box"
              style={{
                backgroundImage: classImage ? `url(${classImage})` : "none",
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e, setClassImage)}
                hidden
              />
              {!classImage && (
                <>
                  {/* MUI Photo Camera Icon */}
                  <PhotoCameraIcon className="custom-upload-icon-mui" />
                  <p className="custom-upload-text">Upload Class Image</p>
                </>
              )}
            </label>
          </section>

          {/* Training Levels Section */}
          <section className="custom-form-card">
            <div className="custom-section-title">Training Levels</div>

            <div className="custom-input-row">
              <div className="custom-input-group">
                <label>Level Title</label>
                <input
                  type="text"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                />
              </div>
              <div className="custom-input-group">
                <label>Price</label>
                <input
                  type="text"
                  placeholder="50,000 MMk"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
            <div className="custom-input-group custom-mt-3">
              <label>Description</label>
              <textarea
                placeholder="Establish a strong foundation with core footwork, grip techniques, and basic stroke play designed for new players entering the competitive arena."
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </section>

          {/* Training Schedule Section */}
          <section className="custom-form-card">
            <div className="custom-section-title">Training Schedule</div>
            <div className="custom-schedule-row">
              <span className="custom-days-label">Days:</span>
              <div>
                {" "}
                {["M", "TU", "W", "TH", "F", "S", "SU"].map((day, idx) => {
                  const dayNames = [
                    "MON",
                    "TUE",
                    "WED",
                    "THU",
                    "FRI",
                    "SAT",
                    "SUN",
                  ];
                  const isSelected = selectedDays === day;
                  return (
                    <div key={idx} className="custom-day-item">
                      <button
                        type="button"
                        className={`custom-day-btn ${isSelected ? "custom-day-selected" : ""}`}
                        onClick={() => toggleDay(day)}
                      >
                        {day}
                      </button>
                      <span className="custom-days-subtext">
                        {dayNames[idx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="custom-input-row custom-mt-3">
              <div className="custom-input-group">
                <label>Start Time</label>
                <div className="custom-icon--input-wrapper">
                  <input
                    type="text"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                  <AccessTimeIcon className="custom-input-icon-mui" />
                </div>
              </div>
              <div className="custom-input-group">
                <label>End Time </label>
                <div className="custom-icon--input-wrapper">
                  <input
                    type="text"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                  <AccessTimeIcon className="custom-input-icon-mui" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="custom-form-column">
          {/* What You'll Learn Section */}
          <section className="custom-form-card">
            <div className="custom-section-title">What You'll Learn</div>
            <div className="custom-flex-row">
              <label
                className="custom-upload-box small-photo-box"
                style={{
                  backgroundImage: learningImage
                    ? `url(${learningImage})`
                    : "none",
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setLearningImage)}
                  hidden
                />
                {!learningImage && (
                  <>
                    <PhotoCameraIcon className="custom-upload-icon-small-mui" />
                    <span className="custom-small-upload-text">
                      Upload Asset
                    </span>
                  </>
                )}
              </label>
              <div className="custom-input-group custom-flex-1">
                <label>Learning Description</label>
                <textarea
                  placeholder="Outline the key curriculum milestones and student outcomes..."
                  rows="4"
                  value={learningDescription}
                  onChange={(e) => setLearningDescription(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Meet Your Coach Section */}
          <section className="custom-form-card">
            <div className="custom-section-title">Meet Your Coach</div>
            <div className="custom-flex-row">
              <label
                className="custom-upload-box small-photo-box coach-box"
                style={{
                  backgroundImage: coachImage ? `url(${coachImage})` : "none",
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, setCoachImage)}
                  hidden
                />
                {!coachImage && (
                  <>
                    <PhotoCameraIcon className="custom-upload-icon-small-mui" />
                    <span className="custom-small-upload-text">
                      Upload Coach Asset
                    </span>
                  </>
                )}
              </label>
              <div className="custom-flex-1">
                <div className="custom-input-group">
                  <label>Coach Name</label>
                  <input
                    type="text"
                    value={coachName}
                    onChange={(e) => setCoachName(e.target.value)}
                  />
                </div>
                <div className="custom-input-group custom-mt-2">
                  <label>Biography</label>
                  <textarea
                    placeholder="Describe the instructor's background and experience..."
                    rows="3"
                    value={biography}
                    onChange={(e) => setBiography(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Optional Selection Section */}
          <section className="custom-form-card">
            <div className="custom-toggle-header">
              <div className="custom-section-title">Optional Selection</div>
              <label className="custom-switch">
                <input type="checkbox" defaultChecked />
                <span className="custom-slider"></span>
              </label>
            </div>
            <div className="custom-input-group custom-mt-2">
              <label>Main Title</label>
              <input
                type="text"
                placeholder="Exclusive Opening Offer"
                value={mainTitle}
                onChange={(e) => setMainTitle(e.target.value)}
              />
            </div>
            <div className="custom-input-row custom-mt-2">
              <div className="custom-input-group">
                <label>Title</label>
                <input
                  type="text"
                  placeholder="Early Bird Special"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="custom-input-group">
                <label>Details</label>
                <textarea
                  placeholder="Get a massive 50% discount on your first month's registration!&#10;&#10;Limited to the first 20 applicants this season. Don't miss out on this opportunity."
                  rows="3"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>
            </div>
            <div className="custom-input-group custom-mt-2 custom-half-width">
              <label>About Title</label>
              <input
                type="text"
                placeholder="50% off"
                value={aboutTitle}
                onChange={(e) => setAboutTitle(e.target.value)}
              />
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Footer Actions */}
      <footer className="custom-form-footer">
        <button className="custom-btn-cancel">Cancel</button>
        <button className="custom-btn-create" onClick={handleCreate}>
          Create
        </button>
      </footer>
    </div>
  );
};

export default AddClassForm;
