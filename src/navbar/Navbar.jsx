import React, { useContext, useState } from 'react'
import Navbar2 from '../navbar2.jsx/Navbar2'
import { ThemeDataContext } from '../context API/ThemeContext'

const Navbar = () => {
  const [Theme,setTheme] = useContext(ThemeDataContext)
  
  return (
    <div className={Theme}>
        <h2 className='text-4xl font-bold'>login</h2>
         <Navbar2 />
  
      </div>
  )
}

export default Navbar
