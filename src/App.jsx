import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/header'
import ButtonLocation from './components/ButtonLocation'
import Forms from './components/Forms'
import Cards from './components/Cards'

function App() {
  const [userName, setUserName] = useState("")

  return (
    <>
      <Header />

      <ButtonLocation
      name={userName}/>

      <div className="content-container">
        <Forms 
        setUserName={setUserName}/>
      </div>
    </>
  )
}

export default App
