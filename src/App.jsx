import Header from "./components/Header"
import SideNav from "./components/SideNav"
import PokeCard from "./components/PokeCard"

import { useState } from "react"

function App() {
  
  const [selectedPokemon, setSelectedPokemon] = useState(0)
  const [showSideMenu, setShowSideMenu] = useState(true)

  function handleToggleMenu(){
    setShowSideMenu(!showSideMenu)
  }

  function handleCloseMenu(){
    setShowSideMenu(true)
  }

  return (
    <>
      <Header handleToggleMenu={handleToggleMenu}/>
      <SideNav selectedPokemon={selectedPokemon} 
          showSideMenu={showSideMenu}
          setSelectedPokemon={setSelectedPokemon} 
          handleCloseMenu={handleCloseMenu}/>
      <PokeCard selectedPokemon={selectedPokemon} />
    </>
  )
}

export default App
