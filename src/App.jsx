import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Components/Home';


const App=()=>{
  return(
    <> 
    <div className='app overflow-x-hidden'>

    
    <Router >

      <Navbar /> 

      <Routes>
        <Route path='/' element={<Home/>} />
      </Routes>
    </Router>
    </div>
    </>
  )
}

export default App;