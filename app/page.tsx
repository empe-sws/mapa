'use client';

import Image from "next/image";
import { useState, useEffect } from "react";
import {LeafletMap, TileLayer, Marker} from 'leaflet';
import 'leaflet/styles.css';


export default function Home() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    const map = new LeafletMap('map').setView([52.23, 21.00], 13);

    new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	  maxZoom: 19,
	  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    new Marker([52.23, 21.00]).addTo(map)
    .bindPopup('A pretty CSS popup.<br>Easily customizable.')
    .openPopup();

    return () => {
      map.remove();
    }


  }, []);

  function incrementCount() {
    setCount(count + 1);
  }

  return (
    <div className="mx-auto w-10/12 border-2 border-blue-200 p-6">
      <button onClick={incrementCount}>Zwieksz count</button>
      <p>count : {count}</p>
      Ala ma kota

      <div id="map" style = {{ height: '400px', width: '100%' }}></div>
    </div>
  );
}
