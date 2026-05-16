export default function Home() {
  return (
    <main>
      <h1>Gozzon - Backend API</h1>
      <p>Bienvenido al backend de Gozzon</p>
      <section>
        <h2>Endpoints disponibles</h2>
        <ul>
          <li>
            <strong>GET /api/products</strong> - Lista todos los productos con paginación
          </li>
          <li>
            <strong>GET /api/products/[id]</strong> - Obtiene un producto por ID
          </li>
        </ul>
      </section>
      <section>
        <h2>Parámetros de consulta</h2>
        <ul>
          <li>
            <code>page</code> - Número de página (por defecto: 1)
          </li>
          <li>
            <code>limit</code> - Cantidad de elementos por página (por defecto: 10, máximo: 100)
          </li>
        </ul>
      </section>
    </main>
  );
}