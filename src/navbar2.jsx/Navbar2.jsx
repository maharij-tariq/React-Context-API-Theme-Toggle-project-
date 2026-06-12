import React, { useContext } from 'react'
import { ThemeDataContext } from '../context API/ThemeContext'

const Navbar2 = () => {
   const [Theme,setTheme]= useContext(ThemeDataContext)
  return (
   
    <div >
      <nav className='flex gap-10 pr-8 text-xl font-medium'>
       <h4>home</h4>
       <h4>about</h4>
       <h4>Address</h4>
       <h4>contact</h4>
       <h4>breath</h4>
       <h4>{Theme}</h4>
      </nav>
    </div>
  )
}

export default Navbar2