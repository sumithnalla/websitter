import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { InquiryForm } from '@/components/InquiryForm';

type ContactModalProps = { open: boolean; onOpenChange: (open: boolean) => void; service?: string };

const ContactModal = ({ open, onOpenChange, service = 'General enquiry' }: ContactModalProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[92vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl border-0 bg-white p-6 sm:p-8">
      <DialogHeader className="pr-8 text-left">
        <DialogTitle className="text-3xl font-bold tracking-tighter">LET'S WORK TOGETHER</DialogTitle>
        <DialogDescription className="font-mono text-xs uppercase tracking-widest">Tell us a little about what you need.</DialogDescription>
      </DialogHeader>
      <InquiryForm service={service} compact onSuccess={() => onOpenChange(false)} />
    </DialogContent>
  </Dialog>
);

export default ContactModal;
