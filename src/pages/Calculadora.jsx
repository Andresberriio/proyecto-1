import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

export default function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");

  const operar = (op) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let res = 0;
    switch (op) {
      case "suma": res = n1 + n2; break;
      case "resta": res = n1 - n2; break;
      case "mul": res = n1 * n2; break;
      case "div": res = n2 !== 0 ? n1 / n2 : "Error"; break;
      case "sen": res = Math.sin(n1); break;
      case "cos": res = Math.cos(n1); break;
      case "tan": res = Math.tan(n1); break;
      default: res = "Operación inválida";
    }
    setResultado(res);
  };

  return (
    <Card className="shadow p-4" style={{ maxWidth: "400px" }}>
      <h4 className="mb-3">🧮 Calculadora</h4>
      <Form.Group className="mb-2">
        <Form.Control type="number" placeholder="Primer número" value={num1} onChange={e => setNum1(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Control type="number" placeholder="Segundo número" value={num2} onChange={e => setNum2(e.target.value)} />
      </Form.Group>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <Button onClick={() => operar("suma")}>Suma</Button>
        <Button onClick={() => operar("resta")}>Resta</Button>
        <Button onClick={() => operar("mul")}>Multiplicación</Button>
        <Button onClick={() => operar("div")}>División</Button>
        <Button onClick={() => operar("sen")}>Seno</Button>
        <Button onClick={() => operar("cos")}>Coseno</Button>
        <Button onClick={() => operar("tan")}>Tangente</Button>
      </div>
      <Form.Control readOnly value={resultado} placeholder="Resultado" />
    </Card>
  );
}



