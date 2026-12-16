// Page-specific form handlers, ported verbatim from the reference inline
// <script> blocks (enroll.html and education-loan.html). Each form posts to its
// own Google Apps Script deployment and redirects to /thank-you on success.

const ENROLL_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzXXoDnJwu1v04uN3bVmKvxOcNXfvIWb4o5S50K4Sejz0nITwbblbrpg5mMDYb_BfNE/exec';

const LOAN_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbz4RpTnE66Ym_S5BuwqxtA_qD6t4DMFZ7YJruSXgoB8GH28K3gtqascY9XjQCVyFLLgjA/exec';

type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const field = (form: HTMLFormElement, name: string) =>
  form.elements.namedItem(name) as FieldEl | null;

type FilePayload = { name: string; type: string; data: string } | null;

/** Read a file input as base64 (strips the `data:` prefix). */
function readFile(input: HTMLInputElement | null): Promise<FilePayload> {
  return new Promise((resolve, reject) => {
    const file = input?.files?.[0];
    if (!file) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () =>
      resolve({ name: file.name, type: file.type, data: String(reader.result).split(',')[1] });
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });
}

/** A short, human label for the first invalid field (used in the error message). */
function labelFor(bad: Element | null, fallback = 'a required field') {
  if (!bad) return fallback;
  if ((bad as HTMLInputElement).type === 'checkbox') return 'the Terms & Conditions consent';
  const fld = bad.closest('.field');
  const label = fld?.querySelector('label');
  if (label) {
    return label.textContent!.replace(/\*+/g, '').replace(/\(.*?\)/g, '').trim();
  }
  return fallback;
}

function failWith(msgEl: HTMLElement | null, text: string) {
  if (!msgEl) return;
  msgEl.style.color = '#e8650a';
  msgEl.textContent = text;
}

/**
 * Wire the full-page enrolment form (`#admissionFormFull`): auto Student ID,
 * "Other Course" sync, multi-step validation and base64 upload.
 */
export function wireEnrollForm(root: HTMLElement, onSuccess: () => void): () => void {
  const form = root.querySelector<HTMLFormElement>('#admissionFormFull');
  if (!form) return () => {};

  const MAX_BYTES = 2 * 1024 * 1024;

  // Auto-generate a unique Student ID: YYMMDD-HHMMSS
  const studentIdInput = root.querySelector<HTMLInputElement>('#studentId');
  if (studentIdInput) {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    studentIdInput.value =
      String(d.getFullYear()).slice(2) +
      pad(d.getMonth() + 1) +
      pad(d.getDate()) +
      '-' +
      pad(d.getHours()) +
      pad(d.getMinutes()) +
      pad(d.getSeconds());
  }

  // "Other Course" is required only when Course = Other
  const courseSel = field(form, 'course') as HTMLSelectElement | null;
  const otherCourse = field(form, 'otherCourse') as HTMLInputElement | null;
  const syncOtherCourse = () => {
    if (!courseSel || !otherCourse) return;
    const on = courseSel.value === 'Other';
    otherCourse.required = on;
    otherCourse.disabled = !on;
    if (!on) otherCourse.value = '';
  };
  courseSel?.addEventListener('change', syncOtherCourse);
  syncOtherCourse();

  const onSubmit = (e: Event) => {
    e.preventDefault();
    const msg = root.querySelector<HTMLElement>('#formMsgFull');

    form.classList.add('attempted');
    if (!form.checkValidity()) {
      const bad = form.querySelector(':invalid');
      (bad as HTMLInputElement | null)?.reportValidity?.();
      bad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      failWith(msg, 'Please fill: ' + labelFor(bad));
      return;
    }

    // Validate each uploaded file: image only, max 2 MB
    const fileFields: [string, string][] = [
      ['photo', 'Photo'],
      ['idProof', 'ID Proof'],
      ['addressProof', 'Address Proof'],
    ];
    for (const [name, label] of fileFields) {
      const f = (field(form, name) as HTMLInputElement | null)?.files?.[0];
      if (!f) {
        failWith(msg, label + ' is required.');
        return;
      }
      if (!f.type.startsWith('image/')) {
        failWith(msg, label + ' must be an image file.');
        return;
      }
      if (f.size > MAX_BYTES) {
        failWith(msg, label + ' exceeds the 2 MB size limit.');
        return;
      }
    }

    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const origTxt = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Submitting…';
    }
    if (msg) {
      msg.style.color = '#5a6478';
      msg.textContent = 'Uploading your details… please wait.';
    }

    const keys = ['photo', 'idProof', 'addressProof'];
    Promise.all(keys.map((k) => readFile(field(form, k) as HTMLInputElement | null)))
      .then((f) => {
        const payload = {
          studentId: (field(form, 'studentId') as HTMLInputElement)?.value,
          fullName: (field(form, 'fullName') as HTMLInputElement)?.value,
          mobile: (field(form, 'mobile') as HTMLInputElement)?.value,
          altMobile: (field(form, 'altMobile') as HTMLInputElement)?.value,
          email: (field(form, 'email') as HTMLInputElement)?.value,
          experience: (field(form, 'experience') as HTMLSelectElement)?.value,
          course: (field(form, 'course') as HTMLSelectElement)?.value,
          otherCourse: (field(form, 'otherCourse') as HTMLInputElement)?.value,
          address: (field(form, 'address') as HTMLTextAreaElement)?.value,
          source: (document.title || '') + ' | ' + location.href,
          files: { photo: f[0], idProof: f[1], addressProof: f[2] },
        };
        if (!ENROLL_ENDPOINT || ENROLL_ENDPOINT.indexOf('PASTE_') === 0) {
          onSuccess();
          return;
        }
        // text/plain keeps this a simple request so no-cors can send the large body
        return fetch(ENROLL_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          body: JSON.stringify(payload),
        }).then(() => onSuccess());
      })
      .catch(() => {
        if (btn) {
          btn.disabled = false;
          btn.textContent = origTxt;
        }
        failWith(msg, 'Something went wrong while uploading. Please try again or WhatsApp us.');
      });
  };

  form.addEventListener('submit', onSubmit);
  return () => {
    form.removeEventListener('submit', onSubmit);
    courseSel?.removeEventListener('change', syncOtherCourse);
  };
}

/**
 * Wire the education-loan application form (`#loanForm`): image/PDF validation
 * and base64 upload.
 */
export function wireLoanForm(root: HTMLElement, onSuccess: () => void): () => void {
  const form = root.querySelector<HTMLFormElement>('#loanForm');
  if (!form) return () => {};

  const MB = 1024 * 1024;

  const onSubmit = (e: Event) => {
    e.preventDefault();
    const msg = root.querySelector<HTMLElement>('#loanFormMsg');

    form.classList.add('attempted');
    if (!form.checkValidity()) {
      const bad = form.querySelector(':invalid');
      (bad as HTMLInputElement | null)?.reportValidity?.();
      bad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      failWith(msg, 'Please fill: ' + labelFor(bad));
      return;
    }

    // Image uploads: image only, max 2 MB
    const imgFields: [string, string][] = [
      ['aadhaarFront', 'Aadhaar Card (Front)'],
      ['aadhaarBack', 'Aadhaar Card (Back)'],
      ['panCard', 'PAN Card'],
      ['photo', 'Passport size Photo'],
    ];
    for (const [name, label] of imgFields) {
      const f = (field(form, name) as HTMLInputElement | null)?.files?.[0];
      if (!f) {
        failWith(msg, label + ' is required.');
        return;
      }
      if (!f.type.startsWith('image/')) {
        failWith(msg, label + ' must be an image file.');
        return;
      }
      if (f.size > 2 * MB) {
        failWith(msg, label + ' exceeds the 2 MB size limit.');
        return;
      }
    }

    // Bank statement: PDF only, max 3 MB
    const bs = (field(form, 'bankStatement') as HTMLInputElement | null)?.files?.[0];
    if (!bs) {
      failWith(msg, 'Bank Statement is required.');
      return;
    }
    if (bs.type !== 'application/pdf') {
      failWith(msg, 'Bank Statement must be a PDF file.');
      return;
    }
    if (bs.size > 3 * MB) {
      failWith(msg, 'Bank Statement exceeds the 3 MB size limit.');
      return;
    }

    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const origTxt = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Submitting…';
    }
    if (msg) {
      msg.style.color = '#5a6478';
      msg.textContent = 'Uploading your documents… please wait.';
    }

    const keys = ['aadhaarFront', 'aadhaarBack', 'panCard', 'photo', 'bankStatement'];
    Promise.all(keys.map((k) => readFile(field(form, k) as HTMLInputElement | null)))
      .then((f) => {
        const payload = {
          studentId: (field(form, 'studentId') as HTMLInputElement)?.value,
          fname: (field(form, 'fname') as HTMLInputElement)?.value,
          lname: (field(form, 'lname') as HTMLInputElement)?.value,
          mobile: (field(form, 'mobile') as HTMLInputElement)?.value,
          altMobile: (field(form, 'altMobile') as HTMLInputElement)?.value,
          email: (field(form, 'email') as HTMLInputElement)?.value,
          course: (field(form, 'course') as HTMLSelectElement)?.value,
          loanAmount: (field(form, 'loanAmount') as HTMLInputElement)?.value,
          address: (field(form, 'address') as HTMLTextAreaElement)?.value,
          bankPassword: (field(form, 'bankPassword') as HTMLInputElement)?.value,
          source: (document.title || '') + ' | ' + location.href,
          files: {
            aadhaarFront: f[0],
            aadhaarBack: f[1],
            panCard: f[2],
            photo: f[3],
            bankStatement: f[4],
          },
        };
        if (!LOAN_ENDPOINT || LOAN_ENDPOINT.indexOf('PASTE_') === 0) {
          onSuccess();
          return;
        }
        return fetch(LOAN_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          body: JSON.stringify(payload),
        }).then(() => onSuccess());
      })
      .catch(() => {
        if (btn) {
          btn.disabled = false;
          btn.textContent = origTxt;
        }
        failWith(msg, 'Something went wrong while uploading. Please try again or WhatsApp us.');
      });
  };

  form.addEventListener('submit', onSubmit);
  return () => form.removeEventListener('submit', onSubmit);
}
