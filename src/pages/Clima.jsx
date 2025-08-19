import { useState } from 'react'
import { Form, Button, Alert, InputGroup } from 'react-bootstrap'

export default function Clima() {
  const [ciudad, setCiudad] = useState("")
  const [clima, setClima] = useState(null)

  const consultar = async () => {
    if (ciudad.trim() === "") return
    // Coordenadas de ejemplo: Medellín
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=6.25&longitude=-75.56&current_weather=true`)
    const data = await res.json()
    setClima(data.current_weather)
  }

  return (
    <div>
      <h2 className="mb-3">🌤️ Clima</h2>
      <InputGroup className="mb-3" style={{ maxWidth: "400px" }}>
        <Form.Control value={ciudad} onChange={e => setCiudad(e.target.value)} placeholder="Ciudad" />
        <Button variant="primary" onClick={consultar}>Consultar</Button>
      </InputGroup>
      {clima && (
        <Alert variant="info">
          <p><strong>Temperatura:</strong> {clima.temperature}°C</p>
          <p><strong>Viento:</strong> {clima.windspeed} km/h</p>
        </Alert>
      )}
    </div>
  )
}

