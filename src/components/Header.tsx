import { useEffect, useState } from 'react';
import { CONTACT, NAV, TOPBAR, type NavItem } from '../data/content';
import { useModal } from './ModalContext';
import SiteLink from './SiteLink';

function Dropdown({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { items, sections } = item.dropdown!;
  const sectionAt = (index: number) => sections?.find((s) => s.beforeIndex === index);
  return (
    <ul className="dropdown">
      {items.map((sub, i) => {
        const section = sectionAt(i);
        return (
          <li key={`${sub.href}-${i}`}>
            {section && (
              <div className={`dropdown-label${i > 0 ? ' sep' : ''}`}>{section.label}</div>
            )}
            <SiteLink to={sub.href} onClick={onNavigate}>
              {sub.label}
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}

export default function Header() {
  const { openModal } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen && window.innerWidth <= 768 ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDrop(null);
  };

  const handleDropTrigger = (e: React.MouseEvent, label: string) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      setOpenDrop((cur) => (cur === label ? null : label));
    }
  };

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="tb-left">{TOPBAR.left}</div>
          <div className="tb-right">
            <a href={CONTACT.phoneHref}>📞 {CONTACT.phone}</a>
            <a href={CONTACT.emailHref}>✉ {CONTACT.email}</a>
          </div>
        </div>
      </div>
      <header className="nav">
        <div className="container nav-inner">
          <SiteLink to="/" className="logo" onClick={closeMenu}>
            <img
              src="/images/logo.png"
              alt="The XL Academy"
              className="logo-img"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const sib = e.currentTarget.nextElementSibling as HTMLElement | null;
                if (sib) sib.style.display = 'inline';
              }}
            />
            <span className="logo-txt" style={{ display: 'none' }}>
              The XL<span> Academy</span>
            </span>
          </SiteLink>

          <ul className={`menu${menuOpen ? ' open' : ''}`} id="menu">
            {NAV.map((item) => {
              if (!item.dropdown) {
                return (
                  <li key={item.label}>
                    <SiteLink to={item.href} onClick={closeMenu}>
                      {item.label}
                    </SiteLink>
                  </li>
                );
              }
              return (
                <li
                  key={item.label}
                  className={`has-drop${openDrop === item.label ? ' open' : ''}`}
                >
                  <SiteLink to={item.href} onClick={(e) => handleDropTrigger(e, item.label)}>
                    {item.label}
                  </SiteLink>
                  <Dropdown item={item} onNavigate={closeMenu} />
                </li>
              );
            })}
          </ul>

          <div className="nav-cta">
            <button className="btn btn-primary" onClick={() => openModal()}>
              Book Free Demo
            </button>
            <button
              className={`hamburger${menuOpen ? ' active' : ''}`}
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
