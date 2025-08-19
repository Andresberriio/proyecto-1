import { useState } from 'react'
import { Form, Button, Alert, InputGroup } from 'react-bootstrap'

export default function Divisas() {
  const [valor, setValor] = useState("")
  const [resultado, setResultado] = useState(null)
  const tasa = 4000 // Ejemplo: 1 USD = 4000 COP

  const convertir = () => {
    if (isNaN(parseFloat(valor))) return alert("Ingrese un valor numérico")
    setResultado((valor * tasa).toFixed(2))
  }

  return (
    <div>
      <h2 className="mb-3">💱 Conversor de Divisas</h2>
      <InputGroup className="mb-3" style={{ maxWidth: "400px" }}>
        <Form.Control value={valor} onChange={e => setValor(e.target.value)} placeholder="USD" />
        <Button variant="warning" onClick={convertir}>Convertir a COP</Button>
      </InputGroup>
      {resultado && <Alert variant="info">{valor} USD = {resultado} COP</Alert>}
    </div>
  )
}


