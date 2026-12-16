export {};

declare global {
  interface Window {
    /** Global demo/enquiry modal helper (reference: components.js). */
    openModal?: (
      title?: string,
      subtitle?: string,
      courseName?: string,
      buttonText?: string,
    ) => void;
    closeModal?: () => void;
  }
}
