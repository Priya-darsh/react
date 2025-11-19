import react from "react";
import React, { useState } from 'react';

function SubmitButton() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // Your form submission logic here
    setSubmitted(true); // Update state to indicate success
  };

  return (
    <div>
      <button onClick={handleSubmit}>Submit</button>
      {submitted && <p>Form submitted successfully!</p>}
    </div>
  );
}

export default SubmitButton;