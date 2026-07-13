import React from 'react'

function Profile() {
  return (
    <img  src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
         alt ="Albert Nikhil"/>
  )
}

export default function Gallery(){
    return(
        <>
        <h1>this is the profile of abhivyakt singh</h1>
        <Profile/>
        <Profile/>
        <Profile/>
        <Profile/>
        </>
    )
}