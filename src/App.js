import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Assignments from "./pages/Assignments";
import { useState } from "react";
import Skills from "./pages/Skills";
import Reflections from "./pages/Reflections";
import Activities from "./pages/Activities";
import AcademicLinks from "./pages/AcademicLinks";
import Contact from "./pages/Contact";



function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Sidebar setPage={setPage} />

  <main style={{ marginLeft: "280px", padding: "40px" }}>
        {page === "home" && <Home />}
        {page === "assignments" && <Assignments />}
        {page === "skills" && <Skills />}
        {page === "reflections" && <Reflections />}
        {page === "activities" && <Activities />}
        {page === "academic" && <AcademicLinks />}
        {page === "contact" && <Contact />}
      </main>
    </>
  );
}

export default App;
