import React from 'react';
import { SparklesIcon } from './icons';

const KidsProject: React.FC = () => {
    
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
    
  return (
    <section id="projeto-infantil" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">Nosso Projeto Infantil</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Ensinando Segurança para os Pequenos Heróis
            </p>
            <p className="mt-4 text-xl text-gray-500">
              Acreditamos que a prevenção começa na infância. Com o nosso projeto infantil, levamos conhecimento de primeiros socorros e prevenção de acidentes para escolas e eventos, utilizando uma abordagem lúdica e interativa que cativa a atenção das crianças.
            </p>
            <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                        <SparklesIcon className="h-4 w-4"/>
                    </div>
                    <p className="ml-3 text-gray-600">Palestras divertidas e material didático adaptado para cada faixa etária.</p>
                </li>
                 <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                        <SparklesIcon className="h-4 w-4"/>
                    </div>
                    <p className="ml-3 text-gray-600">Atividades práticas que ensinam como agir em pequenas emergências.</p>
                </li>
            </ul>
            <div className="mt-8">
              <a
                href="#contato"
                onClick={(e) => { e.preventDefault(); scrollTo('#contato'); }}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105"
              >
                Leve este projeto para sua escola
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              className="rounded-lg shadow-xl w-full h-auto object-cover" 
              src="https://i.imgur.com/6DzTrzm.jpeg" 
              alt="Crianças participando do projeto infantil da ProjetaSul"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default KidsProject;
