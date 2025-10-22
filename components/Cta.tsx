import React, { useState, FormEvent } from 'react';
import { MailIcon, PhoneIcon } from './icons';

const Cta: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    setSubmitMessage('');

    // Simulate API call to a backend
    console.log('Form data submitted:', formData);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Obrigado pelo seu contato! Responderemos em breve.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      // Clear the success message after 5 seconds
      setTimeout(() => setSubmitMessage(''), 5000);
    }, 1000);
  };

  return (
    <section id="contato" className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="bg-red-700 rounded-lg shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
          <div className="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
            <div className="lg:self-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                <span className="block">Pronto para elevar sua segurança?</span>
                <span className="block text-red-200">Fale com nossos especialistas.</span>
              </h2>
              <p className="mt-4 text-lg leading-6 text-red-100">
                Seja para capacitar sua equipe, formar-se como bombeiro civil ou contratar nossos serviços empresariais, estamos aqui para ajudar.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center text-red-100">
                  <PhoneIcon className="h-6 w-6 text-white" />
                  <a href="https://wa.me/5553999302880" target="_blank" rel="noopener noreferrer" className="ml-3 text-lg hover:underline">(53) 99930-2880 (WhatsApp e Telefone)</a>
                </div>
                <div className="flex items-center text-red-100">
                  <MailIcon className="h-6 w-6 text-white" />
                  <a href="mailto:projetasul@gmail.com" className="ml-3 text-lg hover:underline">projetasul@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 sm:p-10 flex items-center">
            <div className="w-full bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Envie uma Mensagem</h3>
              {submitMessage ? (
                <div className="text-center p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg" role="alert">
                  {submitMessage}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="sr-only">Nome</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md"
                      placeholder="Seu nome completo"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md"
                      placeholder="Seu e-mail"
                      required
                    />
                  </div>
                   <div>
                    <label htmlFor="phone" className="sr-only">Telefone</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md"
                      placeholder="Seu telefone (opcional)"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="sr-only">Assunto</label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md"
                      placeholder="Assunto"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">Mensagem</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border border-gray-300 rounded-md"
                      placeholder="Sua mensagem"
                      required
                    ></textarea>
                  </div>
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 transition-colors"
                    >
                      {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;