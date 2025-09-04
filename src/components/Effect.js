import React, { useEffect, useState } from 'react'

function Effect() {
    //State Variable
    const[name, setName] = useState('');

    useEffect( () =>{
        const saved = localStorage.getItem('name');
        if(saved) setName(saved);
    }, []

    )

    const handleChange=(e) =>{
        setName(e.target.value);
        //Get name from value from inputfield and store in local storage web browser
        localStorage.setItem('name',e.target.value);
    }
  return (
    <div>
      <input type='text' placeholder='Enter your Name' value={name} onChange={handleChange}/>
      <p>Hello, {name || 'Stranger'}</p>
    </div>
  )
}

export default Effect
