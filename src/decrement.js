  export default function Decrement({count,setcount}){
     return (
   <>
   
    <button onClick={()=>setcount(count-1)}>Decrement</button>

   </>
  )
}