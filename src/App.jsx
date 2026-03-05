import { useState } from 'react'
import './App.css'
import Header from "./component/header.jsx"
import Japan from "./component/entry.jsx"
import data from "./data.js"
function App() {
  const entry=data.map((dat)=>{
        return(<Japan
          img={dat.img}
          href={dat.googleMapsLink}
          countryname={dat.country}
          place={dat.title}
          date={dat.dates}
          text= {dat.text}
          />
        )
      })
  return(
    <>
    <Header/>
    <main className='container'>
      {entry}

    </main>
    
    </>
  )
}
  

export default App
