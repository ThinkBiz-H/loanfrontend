import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ContactFormData } from "@/types";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-green-50)]">
          <CheckCircle2 className="h-7 w-7 text-[var(--color-green-700)]" />
        </span>
        <h3 className="font-display text-xl font-semibold text-[var(--color-navy)]">Message received</h3>
        <p className="text-sm text-[var(--color-ink-soft)] max-w-sm">
          Thanks for reaching out. Our support team typically responds within one business day.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-[var(--color-blue-600)] hover:underline mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-blue-600)] outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[var(--color-navy)] mb-1.5">Full Name</label>
          <input className={inputClass} placeholder="Jordan Lee" {...register("name", { required: "Name is required" })} />
          {errors.name && <p className="text-xs text-[var(--color-red)] mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-navy)] mb-1.5">Email Address</label>
          <input
            type="email"
            className={inputClass}
            placeholder="jordan@email.com"
            {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })}
          />
          {errors.email && <p className="text-xs text-[var(--color-red)] mt-1">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[var(--color-navy)] mb-1.5">Phone Number</label>
          <input className={inputClass} placeholder="(555) 555-0100" {...register("phone", { required: "Phone number is required" })} />
          {errors.phone && <p className="text-xs text-[var(--color-red)] mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-navy)] mb-1.5">Subject</label>
          <input className={inputClass} placeholder="Question about my application" {...register("subject", { required: "Subject is required" })} />
          {errors.subject && <p className="text-xs text-[var(--color-red)] mt-1">{errors.subject.message}</p>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--color-navy)] mb-1.5">Message</label>
        <textarea
          rows={5}
          className={inputClass}
          placeholder="How can we help?"
          {...register("message", { required: "Please add a message", minLength: { value: 10, message: "Please provide a bit more detail" } })}
        />
        {errors.message && <p className="text-xs text-[var(--color-red)] mt-1">{errors.message.message}</p>}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting} className="w-fit">
        {isSubmitting ? "Sending..." : "Send Message"}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
