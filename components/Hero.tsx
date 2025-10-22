import React from 'react';

const Hero: React.FC = () => {
    
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative bg-gray-800 text-white">
      <div className="absolute inset-0">
        <img 
          src="https://i.imgur.com/8YAx3Gv.png" 
          alt="Equipe de segurança em treinamento" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
          <span className="block">PROJETASUL:</span>
        </h1>
        <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-wider text-red-600 uppercase">
          Consultoria e Prestação de Serviços
        </h2>
        <p className="mt-8 max-w-lg mx-auto text-lg md:text-xl text-gray-200">
          Especialistas em segurança do trabalho em Pelotas-RS. Formando profissionais qualificados e garantindo ambientes mais seguros para todos.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
            <a
              href="#servicos"
              onClick={(e) => { e.preventDefault(); scrollTo('#servicos'); }}
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-lg text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105"
            >
              Conheça os Cursos
            </a>
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); scrollTo('#contato'); }}
              className="flex items-center justify-center px-8 py-3 border border-red-600 text-base font-medium rounded-md shadow-lg text-red-600 bg-white hover:bg-gray-100 transition-transform transform hover:scale-105"
            >
              Serviços para Empresas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;