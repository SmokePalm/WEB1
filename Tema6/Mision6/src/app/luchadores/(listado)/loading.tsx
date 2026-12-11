// Está dentro de (listado) y no en luchadores/ para que no envuelva también la ficha:
// si lo hiciera, la ficha empezaría a enviarse antes de notFound() y el 404 llegaría con estado 200.
export default function CargandoCartel() {
  return (
    <div aria-busy="true">
      <p className="text-gris">Cargando el cartel…</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className="h-32 animate-pulse rounded-tarjeta bg-lona" />
        ))}
      </ul>
    </div>
  );
}
