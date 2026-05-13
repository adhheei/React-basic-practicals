// import React, { useCallback, useState } from 'react'

// function Child ({ handleClick}){
//   console.log("Child rendered");
//   return <button onClick={handleClick}>Click Me</button>
// }

// export default function App() {
//   const [count,setCount] = useState(0);

//   const handleClick = useCallback(()=>{
//     console.log("Button Clicked");
//   },[])
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=> setCount(count + 1)}>increase</button>
//       <Child handleClick={handleClick} />
//     </div>
//   )
// }

// import React, { useCallback, useState } from 'react'

// function Child ({handleChick}){
//   console.log("Child rendered");
//   return <button onClick={handleClick}>Click Me</button>
// }


// export default function App() {
//   const [count,setCount]=useState(0);
//   const handleClick = useCallback(()=>{
//     console.log("Button Clicked"); 
//   },[])

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>{setCount(count+1)}}>Increase</button>
//       <Child handleChick={handleClick} />
//     </div>
//   )
// }


import React, { useCallback, useState } from 'react'

function Child({handleClick}){
  console.log("Child Rendered");
  return <button onClick={handleClick}>Click Me</button>
}

export default function App() {
  const [count,setCount] = useState(0);

  const handleClick =useCallback(()=>{
    console.log("Button Clicked")
  },[])
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increase</button>
      <Child handleClick={handleClick} />
    </div>
  )
}
