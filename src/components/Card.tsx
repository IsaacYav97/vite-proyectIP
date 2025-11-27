import React from "react";

// Componente Card para productos
function Card({ titulo, descripcion, imagen, precio }) {
  function CardHeader() {
    return (
      <img
        src={imagen}
        className="card-img-top"
        alt={titulo}
      />
    );
  }

  function CardBody() {
    return (
      <div className="card-body">
        <h5 className="card-title text-info fw-bold">{titulo}</h5>
        <p className="card-text">{descripcion}</p>
        <p className="fw-bold">Precio: ${precio}</p>
        <div className="d-flex justify-content-between">
          <a href="#" className="btn btn-success">Comprar</a>
          <button className="btn btn-outline-danger">Detalles</button>
        </div>
      </div>
    );
  }

  function CardFooter() {
    return (
      <div className="card-footer text-muted text-center">
        Disponible ahora
      </div>
    );
  }

  return (
    <div className="card shadow-lg border-0" style={{ width: "18rem" }}>
      <CardHeader />
      <CardBody />
      <CardFooter />
    </div>
  );
}

// Página principal con banner y productos
export default function TiendaOnline() {
  const productos = [
    {
      titulo: "Audífonos Gamer",
      descripcion: "Sonido envolvente RGB.",
      precio: 45,
      imagen: "https://jefepanda.com/cdn/shop/products/D_NQ_NP_2X_794835-MCO41894406004_052020-F_800x.jpg?v=1612828383",
    },
    {
      titulo: "Mouse Inalámbrico",
      descripcion: "Ergonómico y preciso para oficina.",
      precio: 18,
      imagen: "https://www.syscaribe.com/wp-content/uploads/2024/02/D_NQ_NP_2X_830336-MLU72605986040.png",
    },
    {
      titulo: "Teclado Mecánico",
      descripcion: "Switch azul, retroiluminado.",
      precio: 60,
      imagen: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=60",
    },
    {
      titulo: "Webcam HD",
      descripcion: "1080p ideal para videollamadas.",
      precio: 30,
      imagen: "https://http2.mlstatic.com/D_NQ_NP_662412-MLU73760601837_012024-O.webp",
    },
  ];

  return (
    <div>
      {/* Banner */}
      <div className="bg-dark text-white text-center py-5 mb-4">
        <h1 className="fw-bold">Tienda Online</h1>
        <p>Los mejores productos tecnológicos al mejor precio</p>
      </div>

      {/* Contenedor de productos */}
      <div className="container py-4">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {productos.map((p, index) => (
            <div className="col" key={index}>
              <Card
                titulo={p.titulo}
                descripcion={p.descripcion}
                precio={p.precio}
                imagen={p.imagen}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ACOLITE CON BUENA NOTA ING, TENGO 6 EN EL PRIMER PARCIAL :(