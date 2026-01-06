import { useAuth0 } from '@auth0/auth0-react'   
import React, { use } from 'react'

const LoginButton = () => {
    const {loginWithRedirect, isAuthenticated} = useAuth0();
  return (
    !isAuthenticated && (
    <button onClick={() => loginWithRedirect()} 
    type="button" class="button"
    >

     <div class="button-top">Sign In</div>
  <div class="button-bottom"></div>
  <div class="button-base"></div>
    </button>
    )
  )
}

export default LoginButton
