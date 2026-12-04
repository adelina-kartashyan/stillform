/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Form endpoint for the contact form (Formspree, Netlify Forms, your API…). */
  readonly PUBLIC_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
