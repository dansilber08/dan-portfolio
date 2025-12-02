const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-lg">
            <span className="font-semibold">Contacto:</span>{" "}
            <a href="tel:+5491123788079" className="hover:text-sage transition-colors">
              +54 9 11 2378-8079
            </a>
          </div>
          <div className="text-lg">
            <span className="font-semibold">Gmail:</span>{" "}
            <a href="mailto:panchosilber@gmail.com" className="hover:text-sage transition-colors">
              panchosilber@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
