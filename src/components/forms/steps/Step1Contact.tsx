import { useFormContext } from "react-hook-form";
import type { ApplicationData } from "@/types";
import { FieldWrap } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";

export default function Step1Contact() {
  const { register, formState: { errors } } = useFormContext<ApplicationData>();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <FieldWrap label="First Name" required error={errors.firstName?.message}>
        <input className={inputClassName(!!errors.firstName)} placeholder="Alex" {...register("firstName", { required: "First name is required" })} />
      </FieldWrap>
      <FieldWrap label="Last Name" required error={errors.lastName?.message}>
        <input className={inputClassName(!!errors.lastName)} placeholder="Morgan" {...register("lastName", { required: "Last name is required" })} />
      </FieldWrap>
      <FieldWrap label="Email Address" required error={errors.email?.message}>
        <input
          type="email"
          className={inputClassName(!!errors.email)}
          placeholder="alex@email.com"
          {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" } })}
        />
      </FieldWrap>
      <FieldWrap label="Mobile Number" required error={errors.mobileNumber?.message}>
        <input
          type="tel"
          className={inputClassName(!!errors.mobileNumber)}
          placeholder="(555) 555-0100"
          {...register("mobileNumber", { required: "Mobile number is required", minLength: { value: 10, message: "Enter a valid phone number" } })}
        />
      </FieldWrap>
      <FieldWrap label="Date of Birth" required error={errors.dateOfBirth?.message} hint="You must be at least 18 (19 in AL/NE).">
        <input type="date" className={inputClassName(!!errors.dateOfBirth)} {...register("dateOfBirth", { required: "Date of birth is required" })} />
      </FieldWrap>
    </div>
  );
}
