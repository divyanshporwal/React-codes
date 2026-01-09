import React, { useContext } from 'react'
import userContext from '../Context/UserContext'

function Profile() {
    const {user} = useContext(userContext);
    if(!user)
    return <div>Please login First</div>
  return (
    <div>your Welcome : {user.username}</div>
  )
}

export default Profile