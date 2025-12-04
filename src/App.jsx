import {useEffect,useState} from 'react'
function App() {
  let [joke,setJoke]=useState("");
  useEffect(function(){
    async function fetchData(){
      let data1=await fetch("https://v2.jokeapi.dev/joke/Programming?type=single");
      let data2=await data1.json();
      setJoke(data2.joke); 
    }
    fetchData();
  },[]);
  return <>
    <p>{joke}</p>
  </>
}

export default App
