import { useLocation } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();
  return (
    <div className="container">
      <h1>Thank You!</h1>
      {state && <p>{state.name}, you're now registered.</p>}
      {state && (
        <p>
          You have picked <strong>{state.courseName}</strong>. We've sent more details to <strong>{state.email}</strong>
        </p>
      )}
    </div>
  );
}
