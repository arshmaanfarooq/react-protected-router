import React from "react";
import { Routes , Route } from "react-router";

import Login from "../pages/Login/login";
import Signup from "../pages/Signup/signup";
import Home from "../pages/home/home";

const UnprotectedRoutes = ()=> {
   return (
    <Routes>
        
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
     </Routes>
   )
};

export default UnprotectedRoutes