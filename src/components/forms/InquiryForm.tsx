import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { trackConversion } from '../../lib/analytics';
import { site } from '../../content/site';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL ?? '';

type InquiryFormProps = { service?: string; onSuccess?: () => void; compact?: boolean };

export const InquiryForm = ({ service = 'General enquiry', onSuccess, compact = false }: InquiryFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [sourcePage, setSourcePage] = useState('/');
  const fieldClass = compact ? 'w-full bg-transparent border-b border-gray-200 py-3 text-lg font-bold focus:outline-none focus:border-black transition-colors placeholder:text-gray-300' : 'w-full bg-transparent border-b border-gray-200 py-4 text-xl md:text-3xl font-bold focus:outline-none focus:border-black transition-colors placeholder:text-gray-200';

  useEffect(() => setSourcePage(window.location.pathname), []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!APPS_SCRIPT_URL) { toast.error(`Email delivery is not configured yet. Please contact us at ${site.email}.`); return; }
    setIsSubmitting(true);
    try {
      trackConversion('form_submit');
      await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...formData, service, source_page: sourcePage }) });
      // no-cors responses are opaque; source_page still records the originating page.
      toast.success('Enquiry sent successfully!'); setFormData({ name: '', email: '', phone: '', message: '' }); onSuccess?.();
    } catch (error) { console.error('Submission error:', error); toast.error('Failed to send enquiry. Please try again.'); }
    finally { setIsSubmitting(false); }
  };

  return <form onSubmit={submit} className={compact ? 'space-y-5' : 'space-y-10'}>
    <input type="hidden" name="source_page" value={sourcePage} />
    {service !== 'General enquiry' && <p className="font-mono text-xs uppercase tracking-widest text-gray-500">Service: <span className="text-black">{service}</span></p>}
    <div><label className="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">01. What's your name?</label><input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="John Doe" className={fieldClass} pattern="[A-Za-z][A-Za-z .'-]{1,49}" title="Enter a valid name using letters only." minLength={2} maxLength={50} required /></div>
    <div><label className="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">02. What's your email?</label><input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" className={fieldClass} required /></div>
    <div><label className="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">03. Tell us about your project</label><textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="I need a website that..." rows={compact ? 2 : 3} className={`${fieldClass} resize-none`} required /></div>
    <div><label className="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">04. What's your phone no?</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" className={fieldClass} inputMode="numeric" pattern="(\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{5}" title="Enter a valid 10-digit Indian mobile number." maxLength={16} /></div>
    <Button type="submit" disabled={isSubmitting} className={`${compact ? 'py-6 text-base' : 'py-8 text-xl'} w-full bg-black text-white hover:bg-[#ccff00] hover:text-black rounded-full font-mono uppercase tracking-widest transition-all duration-300 disabled:opacity-50`}>{isSubmitting ? 'Sending...' : 'Send Message'}</Button>
  </form>;
};
