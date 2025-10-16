
import React from "react";
import { Routes , Route } from "react-router";


import Home from "../pages/home/home";

const ProtectedRoues = ()=> {
   return (
    <Routes>
        <Route path="/" element={<Home/>}/>
       
     </Routes>
   )
};

export default ProtectedRoues