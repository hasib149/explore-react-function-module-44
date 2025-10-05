import React from "react";

const ContorledField = () => {
  const handleSunmit = (e) => {
    e.preventDefault();
    console.log("submitted");
  };
  return (
    <div>
      <form onSubmit={handleSunmit}>
        <input type="email" name="email" id="1" placeholder="EMAIL" required />
        <br />
        <input
          type="password"
          name="password"
          id="2"
          placeholder="Passwoed"
          required
        />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default ContorledField;
