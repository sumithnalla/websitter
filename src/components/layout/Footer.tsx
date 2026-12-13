import { site } from '../../content/site';

const columns = [
  {
    title: 'SERVICES',
    links: [
      ['All Services', '/services/'],
      ['Packages', '/packages/'],
      ['Digital Marketing', '/digital-marketing-agency-in-hyderabad/'],
      ['Website Development', '/website-development-company-in-hyderabad/'],
      ['Video Production', '/video-production-company-in-hyderabad/'],
    ],
  },
  {
    title: 'INDUSTRIES',
    links: [
      ['Industries We Serve', '/industries/'],
      ['Real Estate', '/digital-marketing-for-real-estate-in-hyderabad/'],
      ['Education', '/digital-marketing-for-education-in-hyderabad/'],
    ],
  },
  {
    title: 'AREAS',
    links: [
      ['Areas We Serve', '/areas-we-serve/'],
      ['Hitech City', '/digital-marketing-agency-in-hitech-city/'],
      ['Gachibowli', '/digital-marketing-agency-in-gachibowli/'],
    ],
  },
  {
    title: 'COMPANY',
    links: [
      ['About Websitter', '/about-us/'],
      ['Portfolio', '/portfolio/'],
      ['Contact Us', '/contact-us/'],
      ['Privacy Policy', '/privacy-policy/'],
      ['Terms', '/terms-and-conditions/'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="max-w-[95%] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 mb-12">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-mono text-xs tracking-widest text-[#ccff00] mb-5">{column.title}</h2>
              <ul className="space-y-3 font-mono text-xs text-gray-400">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-[#ccff00] transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/10 pt-8">
          <a href="/" className="flex items-center gap-1 text-2xl font-bold tracking-tighter">
            websitter<span className="text-[#ccff00]">.</span>
            <img
              src="/images/brand/notransp.png"
              width={1024}
              height={1024}
              alt=""
              className="align-middle translate-y-[2px]"
              style={{ height: '1.5rem', width: 'auto', objectFit: 'contain' }}
            />
          </a>
          <div className="flex flex-col md:flex-row items-center gap-6 font-mono text-xs text-gray-500">
            <a href={`mailto:${site.email}`} className="hover:text-[#ccff00] transition-colors">{site.email}</a>
            <a href={`tel:${site.phoneInternational}`} className="hover:text-[#ccff00] transition-colors">{site.phoneDisplay}</a>
          </div>
          <p className="font-mono text-xs text-gray-500">© 2024 ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
