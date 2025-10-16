import React from "react";
import { useEffect, useState ,  } from "react";
import ProtectedRoues from "./portectedroutes";
import UnprotectedRoutes from "./unprotectedroutes";
import { protectedroute , unprotectedroute } from "./allroutes";
import { useNavigate, useLocation } from "react-router";

const AppRoute = ()=> {

   const [authstatus , setauthstatus] = useState(null)
   const {pathname} = useLocation();
   const Navigate =  useNavigate();
   useEffect(
      ()=>{
         const getuser = localStorage.getItem("user")
         const jsonuser = JSON.parse(getuser)
         console.log(pathname)
         if(!jsonuser){
            if(!authstatus && protectedroute.includes(pathname)) Navigate(unprotectedroute[1])
         }
         else if(jsonuser){
            setauthstatus(jsonuser)
           Navigate('/')
         }
      }   , []  )
   return (
        <div>
         {
            (authstatus)
            ?
            (<ProtectedRoues/>)
            :
            (<UnprotectedRoutes/>)
         }
        </div>

   )
};

export default AppRoute