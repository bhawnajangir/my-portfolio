import React from 'react';
import Navbar from './components/Navbar';
// import Container from './components/Container';
import Main from './components/Main';
import Footer from './components/Footer';
import { BrowserRouter as Router,Routes,Route,} from "react-router-dom";
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';


function App() {
  return (
    <>
    <Router>
      <Navbar/>
      
  
      <Routes>
        <Route path="/"element={<Home/>}></Route>
   <Route path="/home"element={<Home/>}></Route>
    <Route path="/about" element={<About/>}></Route>
    <Route path="/projects" element={<Projects/>}></Route>
    <Route path="/contact" element={<Contact/>}></Route>
   </Routes>
  
       <Footer/>
   </Router>
       
    </>
  );
}

export default App;
