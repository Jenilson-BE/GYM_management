import './App.css'
import Gym from './Gym'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
function App() {

  return (
    <>
      <Toaster />
       <BrowserRouter>
            <Gym />
       </BrowserRouter>
    </>
  )
}

export default App
