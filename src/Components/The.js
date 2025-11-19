import React from "react";

const App = () => {
  const [darktheme, setDarkTheme] = React.useState(false);

  const style = {
    color: darktheme ? "white" : "black",
    background: darktheme ? "black" : "white",
    width: "100%",
    height: "100vh",   // FIXED (added quotes)
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "40px",
    cursor: "pointer"
  };

  return (
    <div style={style} onClick={() => setDarkTheme(!darktheme)}>
      click
    </div>
  );
};

export default App;
