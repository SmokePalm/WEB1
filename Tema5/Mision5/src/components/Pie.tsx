const columnas = [
  { titulo: 'Producto', enlaces: ['Funciones', 'Cómo funciona', 'Preguntas'] },
  { titulo: 'Equipo', enlaces: ['Quiénes somos', 'Contacto'] },
  { titulo: 'Legal', enlaces: ['Privacidad', 'Cookies'] },
]

export default function Pie() {
  return (
    <footer className="border-t border-arena dark:border-musgo">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-bold text-bosque dark:text-crema">
            Cash<span className="text-hoja dark:text-menta">Mates</span>
          </p>
          <p className="mt-2 text-salvia dark:text-niebla">Cuentas claras, relaciones largas.</p>
        </div>
        {columnas.map((columna) => (
          <div key={columna.titulo}>
            <h2 className="font-bold">{columna.titulo}</h2>
            <ul className="mt-3 flex flex-col gap-2 text-salvia dark:text-niebla">
              {columna.enlaces.map((enlace) => (
                <li key={enlace}>
                  <a href="#inicio" className="underline-offset-4 hover:text-hoja hover:underline dark:hover:text-menta">
                    {enlace}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="pb-8 text-center text-sm text-salvia dark:text-niebla">
        Proyecto de clase de U-tad · 2026
      </p>
    </footer>
  )
}
