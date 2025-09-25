import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./component/header";
import Store from "./pages/Store";
import Help from "./pages/Help";
import Join from "./pages/Join";
import SignIn from "./pages/SignIn";
import New from "./pages/New";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Jordan from "./pages/Jordan";
import Converse from "./pages/Converse";
import Sport from "./pages/Sport";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Header />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/help" element={<Help />} />
          <Route path="/join" element={<Join />} />
          <Route path="/sign" element={<SignIn />} />
          <Route path="/new" element={<New />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/jordan" element={<Jordan />} />
          <Route path="/converse" element={<Converse />} />
          <Route path="/sports" element={<Sport />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
