import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Career from './Pages/Career'
import Internship from './Pages/Internship'
import Testimonials from './Pages/Testimonials'
import StudentProject from './Pages/StudentProject'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Header from './Components/Header'
import {BrowserRouter,Routes,Route} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (



    <>
    <BrowserRouter>
    <Header/>
    <Routes>
     <Route element={<About/>} path='/'/>
       <Route element={<Career/>} path='/Career'/>
        <Route element={<Contact/>} path='/Contact'/>
         <Route element={<Internship/>} path='/Internship'/>
          <Route element={<StudentProject/>} path='/StudentProject'/>
           <Route element={<Testimonials/>} path='/Testimonials'/>

   




    </Routes>
    
    
    </BrowserRouter>



       {/* <Header/> */}
      {/* <Career/> */}
      {/* <Internship/> */}
      {/* <Testimonials/> */}
      {/* <StudentProject/> */}
      {/* <Contact/> */}
      {/* <About/> */}

    </>
  )
}

export default App
