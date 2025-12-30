  export default function Increment({count,setcount}){
  return (
   <>
    <h2>counter is {count}</h2>
    <button onClick={()=>setcount(count+1)}>Increment</button>

    {/* ram ram  */}
    
   </>
  )
}