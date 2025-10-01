import React, { useEffect, useMemo, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { fetchProperties } from '../api'
import { Link } from 'react-router-dom'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || ''

type Property = {
  id: number
  title: string
  price: number
  bedrooms: number
  bathrooms: number
  sqft: number | null
  property_type: string
  address: string
  city: string
  state: string
  zipcode: string
  latitude: number
  longitude: number
  images: { id:number; image:string; caption:string }[]
}

export default function App(){
  const [params, setParams] = useState<Record<string,string>>({})
  const [data, setData] = useState<{results:Property[]; count:number} | null>(null)
  const [error, setError] = useState<string | null>(null)
  const mapRef = useRef<HTMLDivElement | null>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    let ignore = false
    fetchProperties(params).then(d => { if(!ignore) setData(d)}).catch(e => setError(String(e)))
    return () => { ignore = true }
  }, [JSON.stringify(params)])

  useEffect(() => {
    if (!mapRef.current || map.current || !mapboxgl.accessToken) return
    map.current = new mapboxgl.Map({
      container: mapRef.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-98.5795, 39.8283], // USA center
      zoom: 3.2
    })
  }, [])

  useEffect(() => {
    if (!map.current || !data) return
    // Clear previous markers
    ;(map.current as any).__markers?.forEach((m:mapboxgl.Marker) => m.remove())
    const markers: mapboxgl.Marker[] = []
    data.results.forEach(p => {
      const el = document.createElement('div')
      el.style.width = '16px'; el.style.height='16px'; el.style.borderRadius='999px'; el.style.background='#2563eb'; el.style.border='2px solid white'
      const marker = new mapboxgl.Marker(el).setLngLat([p.longitude, p.latitude]).setPopup(
        new mapboxgl.Popup({offset:12}).setHTML(`<div style="font-weight:700">${p.title}</div><div>$${Number(p.price).toLocaleString()}</div>`)
      ).addTo(map.current!)
      markers.push(marker)
    })
    ;(map.current as any).__markers = markers
  }, [data?.results])

  function updateParam(name:string, value:string){
    setParams(prev => {
      const next = {...prev}
      if (!value) delete next[name]
      else next[name] = value
      return next
    })
  }

  const list = data?.results || []

  return (
    <div className="container">
      <div className="sidebar">
        <div className="header">
          <div className="searchbar" style={{flex:1}}>
            <input placeholder="City, state, or ZIP" className="input" onKeyDown={e=>{
              if(e.key==='Enter'){
                const v = (e.target as HTMLInputElement).value
                updateParam('search', v)
              }
            }}/>
          </div>
          <a className="link" href="https://www.mapbox.com/">Mapbox</a>
        </div>
        <div className="filters">
          <input className="input" placeholder="Min $" onChange={e=>updateParam('price__gte', e.target.value)} />
          <input className="input" placeholder="Max $" onChange={e=>updateParam('price__lte', e.target.value)} />
          <select className="input" onChange={e=>updateParam('property_type', e.target.value)}>
            <option value="">Any type</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="condo">Condo</option>
            <option value="townhouse">Townhouse</option>
            <option value="land">Land</option>
          </select>
        </div>
        <div>
          {list.map(p => (
            <Link to={`/property/${p.id}`} className="card" key={p.id}>
              <div style={{display:'flex', gap:12}}>
                <img src={p.images?.[0]?.image || ''} alt="" style={{width:96,height:72,objectFit:'cover',borderRadius:8,background:'#f3f4f6'}}/>
                <div>
                  <div className="price">${Number(p.price).toLocaleString()}</div>
                  <div>{p.title}</div>
                  <div><span className="badge">{p.bedrooms} bd</span><span className="badge">{p.bathrooms} ba</span><span className="badge">{p.sqft || '--'} sqft</span></div>
                  <div>{p.city}, {p.state} {p.zipcode}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="map" ref={mapRef} />
    </div>
  )
}
