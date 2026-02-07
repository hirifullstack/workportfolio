import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root"); // Accessibility

export default function ProjectGallery() {
  const work = [
    {
      title: 'Frontend Magicbytes',
      image: './assets/projects/magicbytes_Joomla.png',
      description: 'Web Design',
      link: 'https://magicbytes.com/',
      tech : ['Web Design'],
    },
    {
      title: 'Joomla Project',
      image: './assets/projects/retzlaff-pritzwalk-de.png',
      description: 'Medical Website',
      link: 'https://retzlaff-pritzwalk.de/',
      tech : ['Web Design'],
    },
    {
      title: 'PHP Project',
      image: './assets/projects/smedex_upwork.webp',
      description: 'MD Learning ',
      link: 'https://smedex.com/de',
      tech : ['Web Design'],
    },
    {
      title: 'Woocommerce stores',
      image: './assets/projects/pequinqui.png',
      description: 'Design and Development',
      link: '#',
      tech : ['Web Design'],
    }
  ];

  const [selected, setSelected] = useState(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {work.map((item, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
        >
          <div
            className="cursor-pointer mb-4"
            onClick={() => setSelected(item)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="rounded-lg w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
          <p className="text-gray-600 mb-4">{item.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {item.tech.map((t) => (
              <span
                key={t}
                className="text-sm uppercase bg-gray-100 px-2 py-1 rounded"
              >
                {t}
              </span>
            ))}
          </div>

          {item.link && (
            <a
              href={item.link}
              className="text-blue-600 hover:underline font-medium"
              target="_blank"
            >
              View Project
            </a>
          )}
        </div>
      ))}

      {/* Modal */}
      {selected && (
        <Modal
          isOpen={!!selected}
          onRequestClose={() => setSelected(null)}
          className="max-w-3xl mx-auto mt-20 bg-white rounded-xl shadow-lg p-6 outline-none"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center"
        >
          <button
            className="text-gray-500 hover:text-gray-800 float-right text-xl font-bold"
            onClick={() => setSelected(null)}
          >
            &times;
          </button>
          <img
            src={selected.image}
            alt={selected.title}
            className="w-full h-auto rounded-lg mt-4"
          />
        </Modal>
      )}
    </div>
  );
}
