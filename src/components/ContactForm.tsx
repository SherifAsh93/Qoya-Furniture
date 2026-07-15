"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

const INPUT =
  "w-full bg-transparent border-b border-[#1C1510]/20 py-3 text-[13px] text-[#1C1510] placeholder:text-[#7A6A59]/60 focus:outline-none focus:border-[#B8935A] transition-colors";

export default function ContactForm() {
  const [state, action, pending] = useActionState<InquiryState, FormData>(
    submitInquiry,
    null
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-2">
            Full Name <span className="text-[#B8935A]">*</span>
          </label>
          <input name="name" required placeholder="Your name" className={INPUT} />
        </div>
        <div>
          <label className="block text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-2">
            Phone <span className="text-[#B8935A]">*</span>
          </label>
          <input name="phone" required placeholder="+20 xxx xxx xxxx" className={INPUT} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-2">
            Email <span className="text-white/30 text-[8px] normal-case tracking-normal">(optional)</span>
          </label>
          <input name="email" type="email" placeholder="your@email.com" className={INPUT} />
        </div>
        <div>
          <label className="block text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-2">
            I'm interested in
          </label>
          <select name="interest" className={INPUT + " cursor-pointer"} defaultValue="">
            <option value="" disabled>Select a category</option>
            <option value="living">Living Room</option>
            <option value="bedroom">Bedroom</option>
            <option value="dining">Dining Room</option>
            <option value="accent">Accent Pieces</option>
            <option value="full">Full Home Furnishing</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-2">
          Message <span className="text-[#B8935A]">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell us about your space and what you're looking for…"
          className={INPUT + " resize-none"}
        />
      </div>

      {state && !state.success && (
        <div className="flex items-center gap-2 text-red-600 text-[11px]">
          <AlertCircle size={14} />
          <span>{state.error}</span>
        </div>
      )}

      {state?.success && (
        <div className="flex items-center gap-2 text-emerald-700 text-[11px]">
          <CheckCircle size={14} />
          <span>Thank you — we'll be in touch within 24 hours.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-3 bg-[#1C1510] text-white text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-[#B8935A] transition-colors duration-300 disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send Inquiry"}
        <Send size={12} />
      </button>
    </form>
  );
}
