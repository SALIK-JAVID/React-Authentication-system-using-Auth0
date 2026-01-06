import { useAuth0 } from '@auth0/auth0-react'   
import React, { use } from 'react'

const LogoutButton = () => {
    const {logout, isAuthenticated} = useAuth0();
  return (
    isAuthenticated && (
    <button onClick={() => logout()} 
    type="button" class="button"
    >

     <div class="button-top">Sign Out</div>
  <div class="button-bottom"></div>
  <div class="button-base"></div>
    </button>
    )
  )
}

export default LogoutButton

