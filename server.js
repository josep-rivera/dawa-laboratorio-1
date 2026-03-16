import { createServer } from "http";
import { areaOfSquare, areaOfTriangle, areaOfCircle } from "./src/modules/figure-area/figure-area.service.js";

const servidor = createServer((_req, res) => {
  const square = areaOfSquare(4);
  const triangle = areaOfTriangle(6, 3);
  const circle = areaOfCircle(5);

  res.end(
`Name: Josep D. Rivera
Career: Desarrollo de Software
Year: 2026

Area of square: ${square}
Area of triangle: ${triangle}
Area of circle: ${circle}`
  );
});

servidor.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});