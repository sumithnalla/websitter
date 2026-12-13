import { useState } from 'react';
import ContactModal from '@/components/forms/ContactModal';

export default function ContactAction({ label, service }: { label: string; service: string }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" onClick={() => setOpen(true)} className="inline-flex rounded-full bg-black px-7 py-5 font-mono text-xs uppercase tracking-widest text-white hover:bg-[#ccff00] hover:text-black">{label}</button>
    <ContactModal open={open} onOpenChange={setOpen} service={service} />
  </>;
}
