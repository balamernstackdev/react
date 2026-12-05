import { MapPin, Globe, Building2, ExternalLink } from "lucide-react";

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Company Profile */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
              <Building2 size={20} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold">Niralsoft — Company Profile</h2>
            </div>
            <p className="text-sm leading-relaxed">
              <strong>Niralsoft</strong> (from Tamil <em>niral</em> — sequential program steps) is
              an AI, data, and software development company headquartered in Madurai with over{" "}
              <strong>16 years of industry experience</strong>, helping organizations build modern
              web applications, cloud platforms, and intelligent AI solutions.
            </p>
            <div className="space-y-1.5 pt-1 text-xs text-slate-500 dark:text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <span>
                  2, 1st Floor, Near Krishna Nagar Bus Stop, Natham Road, Thiruppalai, Madurai -
                  625014, Tamil Nadu, India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Globe size={15} className="shrink-0 text-indigo-600 dark:text-indigo-400" />
                <a
                  href="https://www.niralsoft.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <span>https://www.niralsoft.com/</span>
                  <ExternalLink size={12} />
                </a>
              </p>
            </div>
          </div>

          {/* Core Services */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
              Core Services
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2 md:grid-cols-1">
              <li>Web, Mobile &amp; SaaS Application Development</li>
              <li>Generative AI, RAG &amp; AI/ML Solutions</li>
              <li>Data Engineering (Snowflake, Databricks, BI)</li>
              <li>Cloud Migration, DevOps &amp; Kubernetes</li>
              <li>Legacy App &amp; Database Modernization</li>
              <li>Digital Marketing (SEO, AEO &amp; GEO)</li>
            </ul>
          </div>

          {/* Course Navigation */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
              Course Navigation
            </h3>
            <div className="flex flex-col items-start gap-1.5 text-sm">
              {[
                { id: "home", label: "Home" },
                { id: "roadmap", label: "120-Hour Roadmap" },
                { id: "lesson", label: "Interactive Lessons" },
                { id: "project", label: "Store Project" },
                { id: "final", label: "Final Project" }
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} Niralsoft (Thiruppalai, Madurai). All rights reserved.
          </span>
          <span>ReactJS • 120-Hour E-Commerce React Course</span>
        </div>
      </div>
    </footer>
  );
}
