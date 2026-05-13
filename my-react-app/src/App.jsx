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

//props example

function Child(props){
  return <h2>Hello {props.name}</h2>
}

export default function parent(){
  return<Child name="ADHI" />;
}