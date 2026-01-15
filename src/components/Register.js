import { useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function Register() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const courseRef = useRef(null);
  const navigate = useNavigate();
  function handleSubmit(event) {
    event.preventDefault();
    navigate("/confirmed", {
      state: { name: nameRef.current.value, email: emailRef.current.value, courseName: courseRef.current.value },
    });
  }

  return (
    <div className="container">
      <h1>Register</h1>
      <p>
        Make sure to grab your spot for this year's registration! We'll contact
        you via email after you submit your details.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" ref={nameRef} />
        </label>
        <label>
          Email:
          <input type="text" name="email" ref={emailRef} />
        </label>
        <label>
          Course:
          <input type="text" name="course" ref={courseRef} />
        </label>
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
