import React from 'react';
import { FireIcon, FirstAidIcon, BriefcaseIcon, BuildingIcon, ShieldCheckIcon, UserGroupIcon, SparklesIcon, CogIcon } from './icons';

const trainingCourses = [
  {
    icon: <FireIcon className="h-10 w-10 text-white" />,
    title: 'Formação de Bombeiro Civil',
    description: 'Curso completo e técnico para formação de bombeiros civis, preparando profissionais para atuar em Pelotas e região com excelência e segurança.',
  },
  {
    icon: <FirstAidIcon className="h-10 w-10 text-white" />,
    title: 'Primeiros Socorros (Lei Lucas)',
    description: 'Capacitação obrigatória (Lei nº 13.722) para profissionais de escolas e espaços de recreação. Curso presencial de 5 horas com certificação.',
  },
  {
    icon: <UserGroupIcon className="h-10 w-10 text-white" />,
    title: 'Brigada de Emergência',
    description: 'Formação e treinamento de equipes internas para atuarem como brigadistas em situações de emergência, conforme as normas regulamentadoras.',
  },
];

const businessServices = [
    { icon: <UserGroupIcon className="h-6 w-6 text-red-600"/>, name: "Portaria e Recepção" },
    { icon: <SparklesIcon className="h-6 w-6 text-red-600"/>, name: "Zeladoria e Higienização" },
    { icon: <ShieldCheckIcon className="h-6 w-6 text-red-600"/>, name: "Segurança Patrimonial" },
    { icon: <CogIcon className="h-6 w-6 text-red-600"/>, name: "Consultoria Empresarial" },
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">O Que Fazemos</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Soluções Completas em Segurança
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Desde a formação de profissionais de ponta até a gestão de serviços essenciais para o seu negócio.
          </p>
        </div>

        {/* Cursos de Capacitação */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-10">Cursos de Capacitação Profissional</h3>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {trainingCourses.map((course) => (
              <div key={course.title} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <div className="p-8">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-red-600 mx-auto">
                    {course.icon}
                  </div>
                  <h4 className="mt-6 text-xl font-bold text-center text-gray-900">{course.title}</h4>
                  <p className="mt-4 text-base text-gray-500 text-center">{course.description}</p>
                </div>
                 <div className="p-4 bg-gray-100 text-center">
                    <a href="#contato" className="text-sm font-semibold text-red-600 hover:text-red-800">Saiba Mais &rarr;</a>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Serviços Empresariais */}
        <div className="mt-20">
          <div className="bg-[#0b1e63] rounded-lg shadow-xl p-8 md:p-12 lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-0 lg:flex-1">
                <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Serviços para Empresas, Condomínios e Escolas</h3>
                <p className="mt-3 max-w-3xl text-lg leading-6 text-blue-200">
                Garantimos ambientes seguros e bem administrados em toda a área de Pelotas, atendendo empresas, escolas, hospitais e condomínios com a máxima eficiência.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
                    {businessServices.map((service) => (
                        <div key={service.name} className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
                                {React.cloneElement(service.icon, {className: 'h-5 w-5 text-white'})}
                            </div>
                            <p className="ml-3 text-base font-medium text-white">{service.name}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-8 lg:mt-0 lg:ml-8 lg:flex-shrink-0">
                <div className="inline-flex rounded-md shadow">
                    <a href="#contato" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-[#0b1e63] bg-white hover:bg-gray-100 transition-transform transform hover:scale-105">
                        Solicitar Orçamento
                    </a>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;