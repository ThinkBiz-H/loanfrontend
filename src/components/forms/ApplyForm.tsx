import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
// import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Lock, ShieldCheck } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import ProgressBar from "./ProgressBar";
import { useNavigate, useLocation } from "react-router-dom";
import Step1Contact from "./steps/Step1Contact";
import Step2Address from "./steps/Step2Address";
import Step3Loan from "./steps/Step3Loan";
import Step4Employment from "./steps/Step4Employment";
import Step5Financial from "./steps/Step5Financial";
import Step6Review from "./steps/Step6Review";
import type { ApplicationData } from "@/types";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";
import { Building2, User } from "lucide-react";
import { toast } from "react-toastify";
const STEP_FIELDS: (keyof ApplicationData)[][] = [
  ["firstName", "lastName", "email", "mobileNumber", "dateOfBirth"],
  ["streetAddress", "city", "state", "zipCode", "timeAtAddress"],
  ["loanAmount", "loanPurpose"],
  ["employmentStatus", "monthlyIncome", "incomeSource"],
  ["creditScore", "housingStatus", "hasCheckingAccount"],
  ["certifyTrue", "agreeTerms", "consentContact"],
];

const STEP_TITLES = [
  "Contact Information",
  "Address",
  "Loan Request",
  "Employment & Income",
  "Financial Details",
  "Additional Information",
];

const TOTAL_STEPS = STEP_TITLES.length;

export default function ApplyForm() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const location = useLocation();
  // const [direction, setDirection] = useState(1);

  const methods = useForm<ApplicationData>({
    mode: "onSubmit",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobileNumber: "",
      dateOfBirth: "",
      streetAddress: "",
      aptSuite: "",
      city: "",
      state: "",
      zipCode: "",
      timeAtAddress: "",
      loanAmount: "",
      loanPurpose: "",
      employmentStatus: "",
      employerName: "",
      monthlyIncome: "",
      incomeSource: "",
      creditScore: "",
      housingStatus: "",
      monthlyHousingPayment: "",
      hasCheckingAccount: "",
      hasDirectDeposit: "",
      isCitizenOrResident: "",
      isVeteran: "",
      bestTimeToContact: "",
      certifyTrue: false,
      agreeTerms: false,
      consentContact: false,
    },
  });

  const { trigger, handleSubmit, reset } = methods;
  useEffect(() => {
    const saved = localStorage.getItem("pendingLoanApplication");

    if (saved) {
      reset(JSON.parse(saved));
      setStep(6);
    }
  }, [reset]);
  const goNext = async () => {
    console.log("Current Step:", step);

    const valid = await trigger(STEP_FIELDS[step - 1]);

    console.log("Valid:", valid);

    if (!valid) return;

    // setDirection(1);

    setStep((s) => {
      console.log("Moving to:", Math.min(s + 1, TOTAL_STEPS));
      return Math.min(s + 1, TOTAL_STEPS);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    // setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = async (data: ApplicationData) => {
    localStorage.setItem("pendingLoanApplication", JSON.stringify(data));

    if (isAuthenticated) {
      try {
        // const res = await api.post("/applications/personal", data);
await api.post("/applications/personal", data);
        toast.success("Application submitted successfully!");

        localStorage.removeItem("pendingLoanApplication");

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 1500);
      } catch (err) {
        toast.error("Something went wrong. Please try again.");
        console.error(err);
      }

      return;
    }

    navigate("/login", {
      state: {
        from: "/apply",
        submitAfterLogin: true,
      },
      replace: true,
    });
  };

  const steps = [
    Step1Contact,
    Step2Address,
    Step3Loan,
    Step4Employment,
    Step5Financial,
    Step6Review,
  ];
  useEffect(() => {
    if (!isAuthenticated) return;

    const state = location.state as {
      submitAfterLogin?: boolean;
    } | null;

    if (!state?.submitAfterLogin) return;

    const saved = localStorage.getItem("pendingLoanApplication");
    if (!saved) return;

    const data = JSON.parse(saved);

    const submitAfterLogin = async () => {
      try {
        // const res = await api.post("/applications/personal", data);
await api.post("/applications/personal", data);
        toast.success("Application submitted successfully!");

        localStorage.removeItem("pendingLoanApplication");

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 1500);
      } catch (err) {
        toast.error("Something went wrong. Please try again.");
        console.error(err);
      }
    };

    submitAfterLogin();
  }, [isAuthenticated, location.state, navigate]);
  const CurrentStep = steps[step - 1];
  console.log("Current Component:", CurrentStep.name, "Step:", step);
  return (
    <Card className="p-6 md:p-10">
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-center text-[var(--color-navy)]">
          Select Loan Type
        </h3>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Personal Loan */}
          <button
            type="button"
            onClick={() => navigate("/apply")}
            className={`rounded-xl border p-5 text-left transition-all ${
              location.pathname === "/apply"
                ? "border-green-600 bg-green-50"
                : "border-gray-200 hover:border-green-600 hover:shadow-md"
            }`}
          >
            <User className="h-8 w-8 text-green-600 mb-3" />

            <h4 className="font-semibold text-lg">Personal Loan</h4>

            <p className="mt-2 text-sm text-gray-600">
              Fast personal financing with quick approval.
            </p>
          </button>

          {/* Business Loan */}
          <button
            type="button"
            onClick={() => navigate("/business-loans/apply")}
            className={`rounded-xl border p-5 text-left transition-all ${
              location.pathname === "/business-loans/apply"
                ? "border-green-600 bg-green-50"
                : "border-gray-200 hover:border-green-600 hover:shadow-md"
            }`}
          >
            <Building2 className="h-8 w-8 text-green-600 mb-3" />

            <h4 className="font-semibold text-lg">Business Loan</h4>

            <p className="mt-2 text-sm text-gray-600">
              Funding for startups and growing businesses.
            </p>
          </button>
        </div>
      </div>
      <ProgressBar currentStep={step} />

      <FormProvider {...methods}>
        <form
          onSubmit={
            step === TOTAL_STEPS
              ? handleSubmit(onSubmit)
              : (e) => e.preventDefault()
          }
          noValidate
        >
          <div className="mt-8 mb-2">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[var(--color-navy)]">
              {STEP_TITLES[step - 1]}
            </h2>
          </div>

          {/* <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mt-6"
            >
              <CurrentStep />
            </motion.div>
          </AnimatePresence> */}
          <div className="mt-6">
            <CurrentStep />
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            {step > 1 ? (
              <Button type="button" variant="ghost" onClick={goBack}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            ) : (
              <span />
            )}

            {step < TOTAL_STEPS ? (
              <Button type="button" onClick={goNext}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={methods.formState.isSubmitting}>
                {methods.formState.isSubmitting
                  ? "Submitting..."
                  : "Check My Loan Options"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
      </FormProvider>

      <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="flex items-center gap-1.5 text-xs text-[var(--color-ink-faint)]">
          <Lock className="h-3.5 w-3.5" /> 256-bit SSL secure
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[var(--color-ink-faint)]">
          <ShieldCheck className="h-3.5 w-3.5" /> Soft credit check only
        </span>
      </div>
    </Card>
  );
}
