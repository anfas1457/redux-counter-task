import { useSelector, useDispatch } from "react-redux";

function App(){
   const count = useSelector((state) => state.count)
   const dispatch = useDispatch()

   return (
    <div style={{textAlign : "center", marginTop : "50px"}}>
      <h1>count:{count}</h1>
       
       <button onClick={() =>dispatch({type:"INCREMENT"})}>INC</button>
       <button onClick={() =>dispatch({type:"DECREMENT"})}>DNC</button>

    </div>
   )
}

export default App ;