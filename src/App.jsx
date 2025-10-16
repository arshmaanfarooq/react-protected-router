import React from "react"
import 'mdb-react-ui-kit/dist/css/mdb.min.css';

import { MDBBtn } from 'mdb-react-ui-kit';
import { BrowserRouter } from "react-router"
import AppRoute from "./route/route"
function App() {
 return(
  <BrowserRouter>
    <AppRoute/>
  </BrowserRouter>
 )
}

export default App
