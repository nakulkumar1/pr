import React from 'react'
const App = () => {
  return (
    <div>
      <h1>Live Input Update</h1>

       <input
       type="text"
        placeholder="Enter your name"
        value={name}
         onChange={(e) => setName(e.target.value)}
          />

           <h2>Your Name: {name}</h2>
    </div>
  )
}

export default App
