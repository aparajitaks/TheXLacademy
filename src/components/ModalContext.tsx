import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_ENDPOINT } from '../data/content';
import SiteLink from './SiteLink';

export type OpenModalOptions = {
  /** Heading (supports inline <span> accent markup, matching the reference). */
  title?: string;
  subtitle?: string;
  course?: string;
  buttonText?: string;
};

type ModalContextValue = { openModal: (o?: OpenModalOptions) => void; closeModal: () => void };

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within <ModalProvider>');
  return ctx;
}

const DEFAULT_TITLE = 'Book a <span>Free</span> Demo Class. NOW!';
const DEFAULT_SUB = 'Our counsellor will call you within 24 hours.';

type FormState = '' | 'error' | 'sending' | 'success';

export function ModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [subtitle, setSubtitle] = useState(DEFAULT_SUB);
  const [buttonText, setButtonText] = useState('Submit Enquiry →');
  const [course, setCourse] = useState('');
  const [actionType, setActionType] = useState('Demo Booking');
  const [state, setState] = useState<FormState>('');
  const [message, setMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();

  const openModal = useCallback((o: OpenModalOptions = {}) => {
    const isSyllabus = (o.title || '').includes('Syllabus');
    setTitle(o.title || DEFAULT_TITLE);
    setSubtitle(o.subtitle || DEFAULT_SUB);
    setCourse(o.course || '');
    setActionType(isSyllabus ? 'Download Syllabus' : 'Demo Booking');
    setButtonText(o.buttonText || (isSyllabus ? 'Download Syllabus Now →' : 'Submit Enquiry →'));
    setState('');
    setMessage('');
    setOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeModal]);

  // Expose the reference's global helpers so the captured page markup
  // (inline `openModal(...)` handlers) keeps working unchanged.
  useEffect(() => {
    window.openModal = (title, subtitle, courseName, buttonText) =>
      openModal({ title, subtitle, course: courseName, buttonText });
    window.closeModal = closeModal;
    return () => {
      delete window.openModal;
      delete window.closeModal;
    };
  }, [openModal, closeModal]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.checkValidity()) {
      setState('error');
      setMessage('Please complete all fields correctly.');
      return;
    }

    setState('sending');
    setMessage('Submitting your enquiry…');

    const data = new FormData(form);
    const coursePrefix = course ? ` [${course}]` : '';
    const payload = new URLSearchParams({
      name: String(data.get('name') || ''),
      mobile: String(data.get('mobile') || ''),
      email: String(data.get('email') || ''),
      city: String(data.get('city') || ''),
      source: `${actionType}${coursePrefix} | ${document.title} | ${location.href}`,
    });

    const succeed = () => {
      setState('success');
      setMessage('✓ Thanks! Redirecting…');
      form.reset();
      window.setTimeout(() => {
        closeModal();
        navigate('/thank-you');
      }, 400);
    };
    const fail = () => {
      setState('error');
      setMessage('Something went wrong. Please try again or WhatsApp us.');
    };

    if (!DEMO_ENDPOINT || DEMO_ENDPOINT.indexOf('PASTE_') === 0) {
      console.warn('Demo form endpoint not configured.');
      succeed();
      return;
    }

    fetch(DEMO_ENDPOINT, { method: 'POST', mode: 'no-cors', body: payload })
      .then(succeed)
      .catch(fail);
  };

  const value = useMemo(() => ({ openModal, closeModal }), [openModal, closeModal]);

  return (
    <ModalContext.Provider value={value}>
      {children}

      <div
        className={`modal${open ? ' open' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal-card">
          <div className="modal-head">
            <button className="modal-close" onClick={closeModal} aria-label="Close">
              ×
            </button>
            <h3 dangerouslySetInnerHTML={{ __html: title }} />
            <p>{subtitle}</p>
          </div>
          <div className="modal-body">
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label>
                  Full Name <span className="req">*</span>
                </label>
                <input name="name" type="text" required placeholder="Enter your full name" />
              </div>
              <div className="field">
                <label>
                  Phone Number <span className="req">*</span>
                </label>
                <div className="phone-wrap">
                  <span className="flag" aria-hidden="true">
                    <svg viewBox="0 0 30 20" width="22" height="15" xmlns="http://www.w3.org/2000/svg">
                      <rect width="30" height="20" fill="#fff" />
                      <rect width="30" height="6.67" fill="#FF9933" />
                      <rect y="13.33" width="30" height="6.67" fill="#138808" />
                      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".7" />
                    </svg>
                  </span>
                  <input
                    name="mobile"
                    type="tel"
                    required
                    placeholder="Phone number"
                    pattern="[0-9]{10}"
                  />
                </div>
              </div>
              <div className="field">
                <label>
                  Email Address <span className="req">*</span>
                </label>
                <input name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="field">
                <label>
                  Preferred City <span className="req">*</span>
                </label>
                <input name="city" type="text" required placeholder="e.g. Delhi, Mumbai, Bangalore..." />
              </div>
              <button className="btn-submit" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Submitting…' : buttonText}
              </button>
              <div
                className="form-msg"
                style={{ color: state === 'error' ? '#e8650a' : state === 'success' ? '#1a9c3e' : '#5a6478' }}
              >
                {message}
              </div>
              <p className="modal-foot">
                By submitting, you agree to our <SiteLink to="/terms-conditions">Terms</SiteLink> and{' '}
                <SiteLink to="/privacy-policy">Privacy Policy</SiteLink>. We never spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </ModalContext.Provider>
  );
}
