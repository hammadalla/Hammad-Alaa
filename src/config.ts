/**
 * One-time setup for the contact form. Nothing else in the code needs touching.
 *
 * Web3Forms (free, no account needed beyond an email):
 *   1. Go to https://web3forms.com and enter eng.hammadalaa@gmail.com.
 *   2. The access key arrives by email. Paste it below as `endpoint`.
 *   3. Redeploy. The form posts to https://api.web3forms.com/submit.
 *
 * The key below is his existing one, taken from the previous portfolio's
 * ContactSection.tsx, so the form works without any further setup.
 *
 * Formspree (free tier) works the same way: create a form at
 * https://formspree.io, then set provider to 'formspree' and paste the form URL
 * (https://formspree.io/f/xxxxxxxx) as `endpoint`.
 *
 * While `endpoint` is empty the form does not pretend to send: it shows the
 * error state and offers a mailto link with the message already filled in.
 */
export const contactForm = {
  provider: 'web3forms' as 'web3forms' | 'formspree',
  // Set VITE_CONTACT_ENDPOINT in the environment to configure it at build time,
  // or paste the key here. Empty means the form fails honestly and offers mailto.
  endpoint:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ??
    'b36c7be5-8ddd-4f33-95bc-a0b254cf2eae',
  subject: 'Portfolio enquiry',
};
