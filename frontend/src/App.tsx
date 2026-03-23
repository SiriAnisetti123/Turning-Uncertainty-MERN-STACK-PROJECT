import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";

import After10Streams from "./pages/After10Streams";
import After12Streams from "./pages/After12Streams";

import Quiz10 from "./pages/Quiz10";
import Quiz12 from "./pages/Quiz12";
import QuizHistory from "./pages/QuizHistory";

import Result from "./pages/Result";
import Result12 from "./pages/Result12";


import MPCInfo from "./pages/MPCInfo";
import BiPCInfo from "./pages/BIPCInfo";
import CECInfo from "./pages/CECInfo";
import HECInfo from "./pages/HECInfo";
import DiplomaInfo from "./pages/DiplomaInfo";

import CollegePredictor from "./pages/CollegePredictor";
import Scholarship from "./pages/Scholarship";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import FinalReport from "./pages/FinalReport";

function App() {

const isLoggedIn = sessionStorage.getItem("token");

return (

<div>

<Navbar />

<Routes>

<Route path="/" element={<Home />} />
<Route path="/auth" element={<Auth />} />

{/* AFTER 10 */}

<Route
path="/after10"
element={isLoggedIn ? <After10Streams /> : <Navigate to="/auth" />}
/>

<Route
path="/quiz10"
element={isLoggedIn ? <Quiz10 /> : <Navigate to="/auth" />}
/>
<Route
path="/quiz-history"
element={isLoggedIn ? <QuizHistory /> : <Navigate to="/auth" />}
/>

<Route
path="/result"
element={isLoggedIn ? <Result /> : <Navigate to="/auth" />}
/>

{/* STREAM INFO */}

<Route path="/stream/mpc" element={<MPCInfo />} />
<Route path="/stream/bipc" element={<BiPCInfo />} />
<Route path="/stream/cec" element={<CECInfo />} />
<Route path="/stream/hec" element={<HECInfo />} />
<Route path="/stream/diploma" element={<DiplomaInfo />} />

{/* AFTER 12 */}

<Route
path="/after12streams"
element={isLoggedIn ? <After12Streams/> : <Navigate to="/auth"/>}
/>

<Route
path="/quiz12"
element={isLoggedIn ? <Quiz12 /> : <Navigate to="/auth" />}
/>
<Route
path="/result12"
element={isLoggedIn ? <Result12/> : <Navigate to="/auth"/>}
/>



{/* OTHER FEATURES */}

<Route
path="/dashboard"
element={isLoggedIn ? <Dashboard /> : <Navigate to="/auth" />}
/>

<Route
path="/college"
element={isLoggedIn ? <CollegePredictor /> : <Navigate to="/auth" />}
/>

<Route
path="/scholarship"
element={isLoggedIn ? <Scholarship /> : <Navigate to="/auth" />}
/>

<Route
path="/roadmap"
element={isLoggedIn ? <Roadmap /> : <Navigate to="/auth" />}
/>

<Route
path="/finalreport"
element={isLoggedIn ? <FinalReport /> : <Navigate to="/auth" />}
/>

</Routes>

</div>

);

}

export default App;