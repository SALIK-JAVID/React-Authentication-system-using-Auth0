import React from 'react'
import LoginButton from './components/LoginButton'
import LogoutButton from './components/LogoutButton'
import Profile from './components/Profile'
import './App.css'
import Bitcoin from './components/Bitcoin'
const App = () => {
  return (
     
    <main >
     
      <h1 class="header-text">React Authentication System using Auth0</h1>
      <LoginButton />
      <LogoutButton />
      <Profile/>
      <Bitcoin />
      
    </main>
 
  )
}

export default App

