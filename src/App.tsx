// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

// src/App.tsx
import { useState, useEffect } from "react";
import axios from "axios";
import VehicleForm, { type Vehicle } from "./vehiclesForm";
// Simulasi data dari Backend (Dummy Data)



export default function App() {
    const[Vehicle, setVehicles] = useState<Vehicle[]>([]);
    const[isLoading, setLoading] = useState<boolean>(true);
    const[error, setError] = useState<string | null> (null);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);

                const respon = await axios.get("https://rent-car-pkl.linkbee.id/api/vehicles")
                setVehicles(respon.data.data);
                setError(null);
            } catch (err) {
                console.error ("yahh ngambil datanya gagal :", err);
                setError("gagal muat data dari server, IDUPIN INTERNETNYA WOI!!");
            } finally {
                setLoading(false);
            }
        };
        fetchVehicles();
    }, []); // takut :(

    const handleAddvehicle = (newVehicle: Vehicle) => {
        setVehicles((prev) => [newVehicle, ...prev]);
    }

    if (isLoading) {
        return <div className="p-8 text-center text-blue-500 font-bold">Memuat Data Kendaraan...</div>;
    }

    if (error) {
        return <div className="p-8 text-center text-red-500 bg-red-100">{error}</div>;
    }

    return(
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Tambah Kendaraan!</h1>
                <VehicleForm AddVehicle={handleAddvehicle}/>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Katalog Kendaraan Sewaan</h1>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-4">
                {Vehicle.map((Vehicle) => (
                    <div key={Vehicle.id} className="bg-white p-4 rounded-lg shadow-md border-t-4 border-blue-500">
                        <h2 className="text-xl font-bold">{Vehicle.brand}{Vehicle.name}</h2>
                        <p  className="text-gray-600">plat:{Vehicle.plateNumber}</p>
                        <div className="mt-2 flex gap-2">
                        <span className="px-2 py-1 text-xs font-semibold bg-gray-100 rounded">
                            {Vehicle.transmission}
                        </span>
                        <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-700 rounded">
                            {Vehicle.category.name}
                        </span>
                    </div>
                </div>
                ))}
            </div>
        </div>
    );
}
