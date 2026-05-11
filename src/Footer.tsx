import type { FC } from 'react';

// Definimos o que o componente pode receber (uma className opcional)
interface FooterProps {
  className?: string;
}

const Footer: FC<FooterProps> = ({ className = '' }) => {
    return (
        <footer className={`bg-gray-100 py-6 text-center ${className}`}>
            <p className="text-gray-600 text-sm font-medium">
                &copy; {new Date().getFullYear()} <span className="text-blue-600">V Schools</span>
            </p>
        </footer>
    );
}

export default Footer;
