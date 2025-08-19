import { useState } from 'react'
import { Form, Button, ListGroup, InputGroup } from 'react-bootstrap'

export default function Estudiantes() {
  const [nombre, setNombre] = useState("")
  const [lista, setLista] = useState(["Ana", "Pedro", "Luis"])

  const agregar = () => {
    if (nombre.trim() === "") return
    setLista([...lista, nombre])
    setNombre("")
  }

  return (
    <div>
      <h2 className="mb-3">👨‍🎓 Estudiantes</h2>
      <InputGroup className="mb-3" style={{ maxWidth: "400px" }}>
        <Form.Control value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Nombre" />
        <Button variant="success" onClick={agregar}>Agregar</Button>
      </InputGroup>
      <ListGroup style={{ maxWidth: "400px" }}>
        {lista.map((est, i) => <ListGroup.Item key={i}>{est}</ListGroup.Item>)}
      </ListGroup>
    </div>
  )
}


