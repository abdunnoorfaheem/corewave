
import { Route, Routes } from 'react-router-dom'
import './App.css'
import RootLayout from './components/layouts/RootLayout'
import Home from './components/pages/Home'
import ProductDetails from './components/pages/ProductDetails'

function App() {


  return (
    <>
    <Routes>
      <Route path='/' element={<RootLayout/>}>
       <Route index element={<Home/>}/>
       <Route path="/product/:id" element={<ProductDetails/>} />
      </Route>
    </Routes>
    </>
  )
}

export default App
