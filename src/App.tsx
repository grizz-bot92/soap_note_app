import { BrowserRouter, Routes, Route } from 'react-router';
import SoapNote from "./pages/SoapNote";


const App = () => {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/soap_note" element={
          <SoapNote />
        }/>
      </Routes>
    </BrowserRouter>
  )
}



export default App;