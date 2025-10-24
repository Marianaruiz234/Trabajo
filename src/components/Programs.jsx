const programs = [
  { title: "ADSO", description: "Análisis y Desarrollo de Software" },
  { title: "Animación 3D", description: "Modelado y animación digital" },
  { title: "Redes de Datos", description: "Infraestructura y conectividad" },
];

const Programs = () => {
  return (
    <section id="programas" className="py-12 px-6 bg-white text-center">
      <h2 className="text-2xl font-bold mb-8 uppercase">Programas de Formación</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {programs.map((p, i) => (
          <div
            key={i}
            className="border border-gray-200 shadow-md rounded-lg p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;