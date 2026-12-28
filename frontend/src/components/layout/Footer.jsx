import { Link, useLocation } from "react-router-dom";
import { Download } from "lucide-react";
import { appDownloadUrl, brandName } from "../../data/brandContent";
import { appContent, footerContent } from "../../data/navigationContent";
import { isAuthPath } from "../../utils/authRoutes";
import { primaryButton } from "../../utils/uiStyles";

function Footer() {
  const { pathname } = useLocation();

  if (isAuthPath(pathname)) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-[#b9c9be]">
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 md:grid-cols-2 md:items-center md:px-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
              {appContent.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium text-white md:text-4xl">
              The {brandName} app for Android
            </h3>
            <p className="mt-3 max-w-md text-sm">{appContent.text}</p>

            <a
              href={appDownloadUrl}
              download="ZenveFashion.apk"
              className={`${primaryButton} mt-6 inline-flex items-center gap-2`}
            >
              <Download size={16} />
              <span>{appContent.buttonLabel}</span>
            </a>
            <p className="mt-3 text-xs text-[#8ba597]">
              {appContent.meta} · {appContent.note}
            </p>
          </div>

          <ol className="space-y-4">
            {appContent.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400 text-sm font-semibold text-gold-300">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm text-[#d3dfd7]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 md:grid-cols-4 md:px-14">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-3 font-display text-3xl font-semibold text-white"
          >
            <img
              src="/images/logo.png"
              alt={brandName}
              className="h-13 w-auto object-contain"
            />
            <span>{brandName}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm">{footerContent.about}</p>
        </div>

        {footerContent.columns.map((column) => (
          <div key={column.title}>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {column.title}
            </h4>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-6 py-5 text-xs md:flex-row md:items-center md:justify-between md:px-14">
          <p>
            © {currentYear} {brandName}. All rights reserved.
          </p>
          <p>
            {footerContent.address} · {footerContent.email}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
