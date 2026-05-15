import Navigation from "./Navigation";

function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      
      {/* SIDEBAR (COMMON) */}
      <Navigation />

      {/* PAGE CONTENT */}
      <div style={{ flex: 1, padding: "30px", background: "#050b1a", color: "white" }}>
        {children}
      </div>

    </div>
  );
}

export default Layout;