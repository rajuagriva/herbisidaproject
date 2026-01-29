import { type ReactNode, type FC } from 'react';

interface SectionWrapperProps {
    id?: string;
    className?: string;
    children: ReactNode;
    background?: 'white' | 'gray' | 'primary';
}

export const SectionWrapper: FC<SectionWrapperProps> = ({
    id,
    className = '',
    children,
    background = 'white'
}) => {
    const bgColors = {
        white: 'bg-white',
        gray: 'bg-gray-50',
        primary: 'bg-primary-50', // Light green
    };

    return (
        <section id={id} className={`py-16 md:py-24 ${bgColors[background]} ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </section>
    );
};
