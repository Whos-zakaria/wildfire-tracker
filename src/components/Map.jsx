import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import axios from "axios"
import { useEffect, useState } from "react";
export function Map() {
    const [events, setEvents] = useState([])
    const [test, setTest] = useState(false)
    const [type, setType] = useState("Normal")
    useEffect(() => {
        axios.get("https://eonet.gsfc.nasa.gov/api/v3/events?category=wildfires&status=open&limit=20")
            .then((res) => {
                setEvents(res.data.events)
            })
            .catch((err) => {
                console.log("ERROR:", err.message);
            });
    }, []);
    let http;
    if (type === "Normal") {
        http = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

    } else {
        http = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    }


    return (
        <>
            <p className="Wildfire">Wildfire Tracker (Powered by NASA)</p>
            <button onClick={() => setTest(!test)}>Type Of Map</button>
            {
                test && <ul>
                    <li>
                        <img src="/broche-de-localisation.png" title="Normal" onClick={() => setType("Normal")} />
                    </li>
                    <li>
                        <img src="/images.png" title="Satellite" onClick={() => setType("Satellite")} />
                    </li>
                </ul>

            }

            <MapContainer
                center={[20, 10]}
                zoom={2}
                style={{ height: "570px", width: "100%" }}
            >
                <TileLayer
                    url={http}
                />
                {
                    events.map((ev) => {

                        return ev.geometry.map((geo) => {
                            const [lon, lat] = geo.coordinates;
                            return (
                                <Marker position={[lat, lon]}
                                    key={`${ev.id}-${geo.date}`}
                                //   icon={fireIcon}
                                >
                                    <Popup> {new Date(geo.date).toLocaleDateString()}
                                        <p>{ev.title}</p>
                                    </Popup>
                                </Marker>
                            )
                        })

                    })
                }
            </MapContainer>
        </>

    )
}