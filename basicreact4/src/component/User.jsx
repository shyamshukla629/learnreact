import React from 'react'

 const user={
  name:'Abhi Singh',
  imageUrl:'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
  imageSize:90,
 };
export default function Profile(){

  
  return (
    <>
    <h1>{user.name}</h1>
    <img 
    className="avatar"
    src={user.imageUrl} ALT={'Photo of' + user.name}
    style={{ 
      width:user.imageSize,
      height: user.imageSize
    }}
    />
    </>
  );
}

