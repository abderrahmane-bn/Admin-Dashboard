import { React, useState } from "react";
import Main from "./Sections/Main.jsx";
import Sidebar2 from "./Sections/Sidebar2.jsx";
import Sidebar from "./Sections/Sidebar.jsx";
import SidebarDemo from "./Components/SidebarDemo.jsx";
function App() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="flex h-screen">
      <Sidebar2 isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      <div
        className={`flex-1 transition-all duration-300 ${
          isExpanded ? "md:ml-64" : "md:ml-20"
        } ml-0`}
      >
        <Main/>
      </div>
    </div>
  );
}

export default App;
