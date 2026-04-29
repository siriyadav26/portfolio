import { Linkedin, Github, Mail, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <span>&copy; {currentYear} Siri V. Built with</span>
            <Heart className="size-3.5 text-teal-500 fill-teal-500" />
            <span>using Next.js & Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:yadavsiri74@gmail.com"
              className="flex items-center justify-center size-9 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-teal-600 hover:border-teal-200 transition-all"
              aria-label="Email"
            >
              <Mail className="size-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/siri-v-416457313"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center size-9 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-teal-600 hover:border-teal-200 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href="https://github.com/siriyadav26"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center size-9 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-teal-600 hover:border-teal-200 transition-all"
              aria-label="GitHub"
            >
              <Github className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
