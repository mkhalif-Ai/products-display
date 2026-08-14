
import {Card} from "./components/Card"
function App() {
  

  return ( <>
    <h1>Marwo's Store</h1>
    <Card name = "Laptop" price = {899}/>
    <Card name = "Headphones" price = {49}/>
    <Card name = "keyboard" price = "sold out"/> 
    <Card name = "monitor" price = {299}/>
  </> 
  )
  }

export default App
