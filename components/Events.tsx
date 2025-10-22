import React from 'react';
import { ShieldCheckIcon, FireIcon, UserGroupIcon } from './icons';

const Events: React.FC = () => {
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="eventos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">ProjetaSul em Ação</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Segurança para Eventos de Todos os Portes
            </p>
            <p className="mt-4 text-xl text-gray-500">
              Do carnaval a shows de pequeno e grande porte, passando por festas particulares e eventos corporativos, a ProjetaSul tem a expertise para garantir que tudo ocorra com a máxima segurança.
            </p>
            <p className="mt-4 text-gray-600">
              Nossa missão é proporcionar tranquilidade para organizadores e público, com equipes de Bombeiros Civis e Brigadistas altamente qualificados, atuando de forma preventiva e prontos para qualquer eventualidade.
            </p>
            <ul className="mt-6 space-y-4">
                <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                        <UserGroupIcon className="h-4 w-4"/>
                    </div>
                    <p className="ml-3 text-gray-600"><span className="font-semibold">Cobertura Completa:</span> Atuamos em shows, feiras, eventos esportivos, festas particulares, carnavais e muito mais.</p>
                </li>
                 <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                        <ShieldCheckIcon className="h-4 w-4"/>
                    </div>
                    <p className="ml-3 text-gray-600"><span className="font-semibold">Análise de Risco:</span> Planejamento estratégico e preventivo para garantir um ambiente seguro para todos.</p>
                </li>
                 <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                        <FireIcon className="h-4 w-4"/>
                    </div>
                    <p className="ml-3 text-gray-600"><span className="font-semibold">Equipes Especializadas:</span> Bombeiros Civis, Brigadistas e equipes de apoio prontas para atuar com eficiência.</p>
                </li>
            </ul>
            <div className="mt-8">
              <a
                href="#contato"
                onClick={(e) => { e.preventDefault(); scrollTo('#contato'); }}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105"
              >
                Leve nossa expertise para seu evento
              </a>
            </div>
          </div>
          <div>
            <img 
              className="rounded-lg shadow-xl w-full h-auto object-cover" 
              src="https://i.imgur.com/FqEYpGf.png" 
              alt="Equipe ProjetaSul em evento de grande porte"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
