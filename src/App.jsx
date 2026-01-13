import React from 'react'
import img from './assets/images/startup.png'
import SplineScene from './spline.jsx'
function NavBar() {
  return(
    <>
      <img src={img} width="50px" />
      <div>
        <button >About</button>
        <button >Contact</button>
        <button >Services</button>
        <button >LogIn</button>
      </div>
    </>
  );
  
}
function App() {

  return (
    <>
      <NavBar />
      <SplineScene /> 
    </>
  )
}

export default App
