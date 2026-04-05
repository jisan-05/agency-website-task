import ScrollToTop from "react-scroll-to-top";

function App() {
  return (
    <div className="bg-black  text-white">
      


      <ScrollToTop
        smooth
        style={{
          backgroundColor: "#000",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        component={
          <span style={{ color: "#fff", fontSize: "24px" }}>
            ↑
          </span>
        }
      />
    </div>
  );
}

export default App;