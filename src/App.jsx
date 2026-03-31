import React, { useEffect, useRef, useState } from 'react'
import ProviderCard from './components/ProviderCard/ProviderCard';

const App = () => {
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const searchRef = useRef(null);
  useEffect(() => {
    const fetchdata=async()=>{
      try{
        const res=await fetch("https://jsonplaceholder.typicode.com/users");
        const data=await res.json();
        setProviders(data);
             console.log(data);
      }
      catch (err){
         setError("Failed to fetch data"+err)
      }
      finally{
        setLoading(false);
      }
  
    }
    fetchdata();
  

  }, [refresh])
   const filteredProviders=providers.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))

  useEffect(() => {
    document.title=`Tifstay - ${filteredProviders.length} Providers found`;
  
   
  }, [filteredProviders])

   useEffect(() => {
    if(!loading){
   searchRef.current?.focus();
 }
 }, [loading])
  
  if(loading) return <div className='loader'>Loading...</div>
  if(error) return 
  <div className='errorBox' >
    <p>{error}</p>
    <button className='retryBtn'  onClick={()=>setRefresh((prev)=>prev+1)}>Retry</button>
  </div>


 
  
  return (
    <div className='container'>
      <input ref={searchRef}  type='text' placeholder='Search providers' className='searchInput'  value={search} onChange={(e)=>setSearch(e.target.value)}/>

      <div className='cardContainer'>
        {filteredProviders.map((item)=>(
           <ProviderCard key={item.id} provider={item} />
        ))}
      </div>

    
    </div>
  )
}

export default App
