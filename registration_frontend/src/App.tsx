import { BrowserRouter, Routes, Route } from "react-router-dom";
import SelfRegistration from "./pages/SelfRegistration";
import RegistrationSuccess from "./pages/RegistrationSuccess";
import Landing from "./pages/Landing";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<SelfRegistration />} />
        <Route path="/success" element={<RegistrationSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}
