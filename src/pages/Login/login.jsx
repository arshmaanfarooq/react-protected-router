import React, { use } from 'react';
import { useState } from 'react';
import "../Login/login.css"

import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBIcon,
  MDBInput
}
from 'mdb-react-ui-kit';
import { useNavigate } from 'react-router';

import Swal from 'sweetalert2';


function Login() {
  
  
    

  const Navigate =  useNavigate();
    const [email , setemail] = useState("")
    const [password , setpassword] = useState("")
    const login = () => {
      const getuser = localStorage.getItem("user")
      const jsonuser = JSON.parse(getuser)
      if(!jsonuser){
      
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          
        });
      }
      else if(jsonuser){
        if(
          email.trim().toLowerCase() === jsonuser.email.trim().toLowerCase() && 
          password.trim().toLowerCase() === jsonuser.password.trim().toLowerCase()
        ) {Navigate('/')
         window.location.reload()}
        
        else{
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            
          })
        }
      }
    }

  return (
    
           <MDBContainer className="my-5" >

<MDBCard>
  <MDBRow className='g-0'>

    <MDBCol md='6'>
      <MDBCardImage src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/img1.webp' alt="login form" className='rounded-start w-100' height={"600px"}/>
    </MDBCol>

    <MDBCol md='6'>
      <MDBCardBody className='d-flex flex-column'>

        <div className='d-flex flex-row mt-2'>
          <MDBIcon fas icon="cubes fa-3x me-3" style={{ color: '#ff6219' }}/>
          <span className="h1 fw-bold mb-0">Logo</span>
        </div>

        <h5 className="fw-normal my-4 pb-3" style={{letterSpacing: '1px'}}>Sign into your account</h5>

          <MDBInput wrapperClass='mb-4' label='Email address' id='formControlLg' type='email' size="lg" value={email} onChange={(e)=>setemail(e.target.value)} />
          <MDBInput wrapperClass='mb-4' label='Password' id='formControlLg' type='password' size="lg" value={password} onChange={(e)=>setpassword(e.target.value)} />

        <MDBBtn className="mb-4 px-5" color='dark' size='lg'onClick={login} >Login</MDBBtn>
        <a className="small text-muted" href="#!">Forgot password?</a>
        <p className="mb-5 pb-lg-2" style={{color: '#393f81'}}>Don't have an account? <a href="/signup" style={{color: '#393f81'}}>Register here</a></p>

        <div className='d-flex flex-row justify-content-start'>
          <a href="#!" className="small text-muted me-1">Terms of use.</a>
          <a href="#!" className="small text-muted">Privacy policy</a>
        </div>

      </MDBCardBody>
    </MDBCol>

  </MDBRow>
</MDBCard>

</MDBContainer>

   
  );
}

export default Login;


