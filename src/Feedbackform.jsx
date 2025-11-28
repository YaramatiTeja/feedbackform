import { useState } from "react";

export default function FeedbackForm() {
  const [form, setForm] = useState({
    name: "",
    course: "",
    rating: "",
    comments: "",
    file: null
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.course || !form.rating) {
      alert("Please fill all required fields!");
      return;
    }


    console.log("Submitted Data:");
    console.log("Name:", form.name);
    console.log("Course:", form.course);
    console.log("Rating:", form.rating);
    console.log("Comments:", form.comments);
    console.log("File:", form.file);

    setSuccess("Feedback Submitted Successfully!");


    setForm({
      name: "",
      course: "",
      rating: "",
      comments: "",
      file: null
    });

    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="form-box">

      {success && <p className="success">{success}</p>}

      <label>Name*</label>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />

      <label>Course*</label>
      <input
        type="text"
        name="course"
        value={form.course}
        onChange={handleChange}
        placeholder="Course Name"
      />

      <label>Rating (1-5)*</label>
      <input
        type="number"
        name="rating"
        value={form.rating}
        onChange={handleChange}
        min="1"
        max="5"
      />

      <label>Comments</label>
      <textarea
        name="comments"
        value={form.comments}
        onChange={handleChange}
        placeholder="Write your feedback..."
      ></textarea>

      <label>Upload File</label>
      <input type="file" name="file" onChange={handleChange} />

      <button type="submit">Submit</button>
    </form>
  );
}
