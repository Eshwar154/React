import Chai  from "./chai";
function App() {
    const username = "chai aur code"
  return (
    <>                    { /* this is fragment tag in react wants us to return only one element or tag henece instead of div we use this */}
     <Chai/>
     <h1>chai aur react {username}</h1>         {/* {username} is evaluated expression means js final output we write*/}
     <p>test para</p>

    </>
    
  )
}

export default App
