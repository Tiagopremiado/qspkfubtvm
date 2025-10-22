import React from 'react';
import { FacebookIcon, InstagramIcon, ProjetaSulLogo } from './icons';

const Footer: React.FC = () => {
  const navLinks = [
    { href: '#inicio', label: 'Início' },
    { href: '#quem-somos', label: 'Quem Somos' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#contato', label: 'Contato' },
  ];

  const socialLinks = [
    { href: 'https://facebook.com/projetasulrs', icon: <FacebookIcon className="h-6 w-6" />, label: 'Facebook' },
    { href: 'https://instagram.com/projetasul', icon: <InstagramIcon className="h-6 w-6" />, label: 'Instagram' },
  ];

  const businessHours = [
    { day: 'Segunda-feira', hours: '09:00–18:00' },
    { day: 'Terça-feira', hours: '09:00–18:00' },
    { day: 'Quarta-feira', hours: '09:00–18:00' },
    { day: 'Quinta-feira', hours: '09:00–18:00' },
    { day: 'Sexta-feira', hours: '09:00–19:00' },
    { day: 'Sábado', hours: '09:00–00:00' },
    { day: 'Domingo', hours: '00:00–08:00' },
  ];

  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-red-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollTo('#inicio'); }} className="flex items-center">
              <ProjetaSulLogo className="text-3xl" isWhite={true} />
            </a>
            <p className="text-red-200 text-base">
              Capacitação e consultoria em segurança do trabalho. Promovendo ambientes seguros em Pelotas-RS.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="text-red-200 hover:text-white">
                  <span className="sr-only">{item.label}</span>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Navegação</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href); }} className="text-base text-red-200 hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Contato</h3>
                <ul className="mt-4 space-y-4">
                   <li>
                    <span className="text-base text-red-200">R. Padre Anchieta, 4100 - Centro, Pelotas - RS, 96015-420</span>
                  </li>
                  <li>
                    <a href="https://wa.me/5553999302880" target="_blank" rel="noopener noreferrer" className="text-base text-red-200 hover:text-white">(53) 99930-2880</a>
                  </li>
                  <li>
                    <a href="mailto:projetasul@gmail.com" className="text-base text-red-200 hover:text-white">projetasul@gmail.com</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Horário de Funcionamento</h3>
                <ul className="mt-4 space-y-2">
                  {businessHours.map((item) => (
                     <li key={item.day} className="text-base text-red-200 flex justify-between">
                       <span>{item.day}</span>
                       <span>{item.hours}</span>
                     </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/20 pt-8">
          <p className="text-base text-red-300 text-center">&copy; {new Date().getFullYear()} ProjetaSul. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;