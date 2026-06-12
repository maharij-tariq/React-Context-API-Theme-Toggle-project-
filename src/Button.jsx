import React, { useContext } from 'react'
import { ThemeDataContext } from './context API/ThemeContext'

const Button = () => {
    const[Theme,setTheme] = useContext(ThemeDataContext)
     const onChanged = () =>{
        setTheme(Theme === 'Light' ? 'Dark': 'Light');
     }

  return (
    <div>
      <button onClick={onChanged} className='text-3xl bg-amber-400 px-4 py-2 active:scale-95'>Changed Theme {Theme} </button>
    </div>
  )
}

export default Button
