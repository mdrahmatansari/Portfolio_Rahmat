import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon, InstagramIcon, FacebookIcon } from '../components/SocialIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (iconName) => {
    switch (iconName) {
      case 'Github': return <GithubIcon className="w-4 h-4" />;
      case 'Linkedin': return <LinkedinIcon className="w-4 h-4" />;
      case 'Twitter': return <TwitterXIcon className="w-4 h-4" />;
      case 'Instagram': return <InstagramIcon className="w-4 h-4" />;
      case 'Facebook': return <FacebookIcon className="w-4 h-4" />;
      default: return <Heart className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-mono font-bold text-xs shadow-md shadow-indigo-500/20">
                RA
              </div>
              <div>
                <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight leading-tight block">
                  {personalInfo.name}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {personalInfo.degree}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-sm">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About', href: '#about' },
                { name: 'Skills', href: '#skills' },
                { name: 'Projects', href: '#projects' },
                { name: 'Experience', href: '#experience' },
                { name: 'Education', href: '#education' },
                { name: 'Services', href: '#services' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="py-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social & Back to Top */}
          <div className="md:col-span-3 space-y-4 md:text-right flex flex-col md:items-end">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              Connect
            </h4>

            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                  title={link.name}
                >
                  {getSocialIcon(link.iconName)}
                </a>
              ))}
            </div>

            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold hover:opacity-95 shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <span>React</span>
            <span>·</span>
            <span>Vite</span>
            <span>·</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
