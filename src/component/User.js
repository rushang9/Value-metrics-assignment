import React, { useState } from "react";
import axios from "axios";

const User = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    rollNo: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First Name required";

    if (!formData.lastName.trim())
      newErrors.lastName = "Last Name required";

    if (!formData.rollNo)
      newErrors.rollNo = "Roll Number required";

    if (!formData.gender)
      newErrors.gender = "Select Gender";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    await axios.post(
      "http://localhost/api/create.php",
      formData
    );

  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>student entry screen</h2>

      <input
        name="firstName"
        placeholder="First Name"
        onChange={handleChange}
      />
      <div style={{ color: "red" }}>{errors.firstName}</div>

      <input
        name="lastName"
        placeholder="Last Name"
        onChange={handleChange}
      />
      <div style={{ color: "red" }}>{errors.lastName}</div>

      <input
        name="rollNo"
        placeholder="Roll Number"
        onChange={handleChange}
      />
      <div style={{ color: "red" }}>{errors.rollNo}</div>

      <div>
        <input type="radio" name="gender" value="Male" onChange={handleChange}/> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange}/> Female
      </div>
      <div style={{ color: "red" }}>{errors.gender}</div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default User;
