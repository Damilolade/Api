import React from 'react'
import ProfileList from './pages/profile/ProfileList'
import Navbar from './component/Navbar'
import Home from './pages/home/Home'
import AboutUs from './pages/about/AboutUs'
import Blog from './pages/blog/Blog'
import Contact from './pages/contact/Contact'
import ServicesPage from './pages/services/ServicesPage'  
import {Routes, Route} from 'react-router-dom'  
import PageNotFound from './pages/notfound/PageNotFound'
import ProfileCard from './pages/profile/ProfileCard'

const App = () => {

  return (
    <>
    <ProfileList />
    {/*<Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/profile" element={<ProfileList />} /> 
      <Route path='*' element={<PageNotFound />} />
    </Routes> */}
    </> 
  )
}

export default App
