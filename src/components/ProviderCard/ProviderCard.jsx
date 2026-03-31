import React, { useState } from 'react'
import styles from './ProviderCard.module.css'

const ProviderCard = ({provider}) => {
  const [reviewsCount, setReviewsCount] = useState(null)
  const [loadingReviews, setLoadingReviews] = useState(false)
  const loadReviews=async()=>{
    setLoadingReviews(true)
    try{
      const res=await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${provider.id}`)
      const data=await res.json()
      setReviewsCount(data.length)
    }
    catch{
      console.log("Error fetching reviews")
    }
    finally{
      setLoadingReviews(false);
    }
  }
  return (
    <div className={styles.card}>
      <h3>{provider.name}</h3>
      <p>Username: {provider.username}</p>
      <p>Email: {provider.email}</p>
      <p>City: {provider.address.city}</p>
      <p>Phone: {provider.phone}</p>
      <p>{provider.id%2===0?"Veg":"Non-veg"}</p>
   <div className={styles.reviewSection}>
      {loadingReviews?(<p className={styles.loadingText}>Loading...</p>):reviewsCount!==null?(<p className={styles.reviewText}>{reviewsCount} Reviews</p>):(
<button className={styles.reviewBtn} onClick={loadReviews}>Load Reviews</button>
      )}
      </div>
      
    
    
    
    </div>
  )
}

export default ProviderCard