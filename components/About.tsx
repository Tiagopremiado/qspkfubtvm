
import React from 'react';
import { ShieldCheckIcon, StarIcon, UsersIcon } from './icons';

const About: React.FC = () => {
  return (
    <section id="quem-somos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">Quem Somos Nós</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Compromisso com a Segurança e a Vida
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            A ProjetaSul é a sua referência em consultoria e capacitação em segurança do trabalho na cidade de Pelotas - RS. Nosso compromisso é formar profissionais de excelência e promover a cultura da prevenção.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-10">
              <div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 rounded-md bg-red-600 text-white flex items-center justify-center">
                    <ShieldCheckIcon className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-lg leading-6 font-medium text-gray-900">Nossa Missão</h3>
                </div>
                <div className="mt-2 ml-16 text-base text-gray-500">
                  Conscientizar sobre a importância da prevenção de acidentes e incêndios, oferecer serviços de alta qualidade que atendam às normas vigentes e formar profissionais especializados para atuar em situações de urgência e emergência.
                </div>
              </div>
              <div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 rounded-md bg-red-600 text-white flex items-center justify-center">
                     <StarIcon className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-lg leading-6 font-medium text-gray-900">Nossa Visão</h3>
                </div>
                <div className="mt-2 ml-16 text-base text-gray-500">
                  Ser a empresa líder e de maior referência em segurança do trabalho na região sul, reconhecida pela excelência, inovação e pelo impacto positivo na comunidade e nas empresas parceiras.
                </div>
              </div>
              <div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 rounded-md bg-red-600 text-white flex items-center justify-center">
                    <UsersIcon className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-lg leading-6 font-medium text-gray-900">Nossos Valores</h3>
                </div>
                <div className="mt-2 ml-16 text-base text-gray-500">
                  Ética, Qualidade, Comprometimento com o cliente, Responsabilidade social e Inovação contínua. Pilares que guiam cada treinamento e consultoria que realizamos.
                </div>
              </div>
            </div>
            <div className="mt-10 md:mt-0">
                <img className="rounded-lg shadow-xl" src="https://i.imgur.com/cCcyFTs.png" alt="Equipe ProjetaSul"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;