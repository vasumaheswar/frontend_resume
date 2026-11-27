import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Download from './pages/Download'
import Info from './pages/Info'
import Pnf from './pages/Pnf'
import Resume from './pages/Resume'
import Saved from './pages/Saved'
import View from './pages/View'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/download' element={<Download/>}/>
      <Route path='/info' element={<Info/>}/>
      <Route path='/resume' element={<Resume/>}/>
      <Route path='/saved' element={<Saved/>}/>
      <Route path='/resume/:id' element={<View/>}/>
      <Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
