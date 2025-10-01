import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchProperty } from '../api'

export default function Detail(){
  const { id } = useParams()
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    fetchProperty(id).then(setData).catch(e => setError(String(e)))
  }, [id])

  if (error) return <div className="detail">Error: {error}</div>
  if (!data) return <div className="detail">Loading...</div>

  return (
    <div>
      <div className="header">
        <Link to="/" className="link">← Back</Link>
        <div style={{fontWeight:700}}>${Number(data.price).toLocaleString()}</div>
        <button className="btn primary">Contact Agent</button>
      </div>
      <div className="detail">
        <h1>{data.title}</h1>
        <div style={{margin:'8px 0 16px 0'}}>{data.address}, {data.city}, {data.state} {data.zipcode}</div>
        <div><span className="badge">{data.bedrooms} bd</span><span className="badge">{data.bathrooms} ba</span><span className="badge">{data.sqft || '--'} sqft</span></div>
        <div className="gallery" style={{marginTop:16}}>
          {data.images?.slice(0,6).map((img:any) => (
            <img key={img.id} src={img.image} alt={img.caption}/>
          ))}
        </div>
        <p style={{marginTop:16}}>{data.description}</p>
      </div>
    </div>
  )
}
