
export default function Services() {
    const services = [
        {
            name: 'Web Development',
            icon: './assets/web-icon.png',
            description: 'Custom PHP-based web applications tailored to your business needs, focusing on performance, security, and scalability.',
            link: '#',
        },
        {
            name: 'CMS Development',
            icon: './assets/mobile-icon.png',
            description: 'WordPress and Joomla development including custom themes, plugins, migrations, and long-term maintenance.',
            link: '#',
        },
        {
            name: 'E-commerce Solutions',
            icon: './assets/ui-icon.png',
            description: 'Shopify, WooCommerce, and custom e-commerce platforms with payment gateway integration and performance optimization.',
            link: '#',
        },
        {
            name: 'API & Backend Development',
            icon: './assets/graphics-icon.png',
            description: 'Secure REST APIs, database design, third-party integrations, and backend architecture using PHP and Laravel.',
            link: '#',
        }
    ];
    return (
        <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
            <h2 className="text-center text-5xl font-Ovo">My services</h2>
            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">I help businesses build reliable, scalable, and user-friendly web applications using proven technologies and modern development practices.</p>

            <div className="grid grid-cols-auto gap-6 my-10">
                {services.map((service) => (
                    <div key={service.name} className="border border-gray-300 dark:border-white/30 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white">
                        <img src={service.icon} alt="" className="w-10" />
                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">{service.name}</h3>
                        <p className="text-sm text-gray-600 leading-5 dark:text-white/80">{service.description}</p>
                        <a href={service.link} className="flex items-center gap-2 text-sm mt-5">Read more <img src="./assets/right-arrow.png" alt="" className="w-4" /></a>
                    </div>
                ))}
            </div>
        </div>
    )
}