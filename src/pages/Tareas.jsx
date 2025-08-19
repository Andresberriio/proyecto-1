import { useState } from 'react'
import { Form, Button, ListGroup, InputGroup } from 'react-bootstrap'

export default function Tareas() {
  const [tarea, setTarea] = useState("")
  const [lista, setLista] = useState([])

  const agregar = () => {
    if (tarea.trim() === "") return
    setLista([...lista, { texto: tarea, hecha: false }])
    setTarea("")
  }

  const toggle = (index) => {
    const nueva = [...lista]
    nueva[index].hecha = !nueva[index].hecha
    setLista(nueva)
  }

  return (
    <div>
      <h2 className="mb-3">✅ Tareas</h2>
      <InputGroup className="mb-3" style={{ maxWidth: "400px" }}>
        <Form.Control value={tarea} onChange={e => setTarea(e.target.value)} placeholder="Nueva tarea" />
        <Button onClick={agregar}>Agregar</Button>
      </InputGroup>
      <ListGroup style={{ maxWidth: "400px" }}>
        {lista.map((t, i) => (
          <ListGroup.Item
            key={i}
            onClick={() => toggle(i)}
            variant={t.hecha ? "success" : ""}
            style={{ cursor: "pointer" }}
          >
            {t.texto}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  )
}


