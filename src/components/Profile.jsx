import { useAuth0 } from '@auth0/auth0-react'   
import React, { use } from 'react'

const Profile = () => {
    const {user, isAuthenticated} = useAuth0();
  return (
    isAuthenticated && (
    <article class='profile'>
      {user?.picture && <img src = {user.picture} alt={user?.name} />}  
       {/*github profile pic will be displayed on the website */}
       <h2>
        {user?.name}
       </h2>
       <ul>
        {Object.keys(user).map((objKey, i) => <li key={i}>{objKey}:{user[objKey]} </li>)}
       </ul>
    </article>
    )
    
  )
}

export default Profile
