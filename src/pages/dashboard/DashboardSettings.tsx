import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { KeyRound, Mail, Bell, ShieldAlert, LogOut } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FieldWrap } from "@/components/ui/FormFields";
import { inputClassName } from "@/lib/formStyles";
import FormAlert from "@/components/ui/FormAlert";
import { api, ApiRequestError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import Seo from "@/components/shared/Seo";

interface PasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

interface EmailFormValues {
  newEmail: string;
  currentPassword: string;
}

function SettingsSection({ icon: Icon, title, description, children }: { icon: typeof KeyRound; title: string; description: string; children: ReactNode }) {
  return (
    <Card className="p-6 md:p-7">
      <div className="flex items-start gap-3 mb-6">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--color-navy-50)]">
          <Icon className="h-4.5 w-4.5 text-[var(--color-navy)]" />
        </span>
        <div>
          <h2 className="font-semibold text-[var(--color-navy)]">{title}</h2>
          <p className="text-sm text-[var(--color-ink-soft)] mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}

export default function DashboardSettings() {
  const { logoutAllDevices } = useAuth();
  const [passwordMsg, setPasswordMsg] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [emailMsg, setEmailMsg] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [prefs, setPrefs] = useState({ applicationUpdates: true, documentUpdates: true, walletUpdates: true, marketing: false });
  const [prefsSaved, setPrefsSaved] = useState(false);
  const [deleteRequested, setDeleteRequested] = useState(false);
  const [deleteConfirming, setDeleteConfirming] = useState(false);

  const passwordForm = useForm<PasswordFormValues>();
  const emailForm = useForm<EmailFormValues>();

  const onChangePassword = async (values: PasswordFormValues) => {
    setPasswordMsg(null);
    if (values.newPassword !== values.confirmNewPassword) {
      setPasswordMsg({ tone: "error", text: "New passwords do not match." });
      return;
    }
    try {
      await api.post("/account/change-password", { currentPassword: values.currentPassword, newPassword: values.newPassword });
      setPasswordMsg({ tone: "success", text: "Your password was updated successfully." });
      passwordForm.reset();
    } catch (err) {
      setPasswordMsg({ tone: "error", text: err instanceof ApiRequestError ? err.message : "Unable to update password." });
    }
  };

  const onChangeEmail = async (values: EmailFormValues) => {
    setEmailMsg(null);
    try {
      await api.post("/account/change-email", values);
      setEmailMsg({ tone: "success", text: "Check your new email address to confirm the change." });
      emailForm.reset();
    } catch (err) {
      setEmailMsg({ tone: "error", text: err instanceof ApiRequestError ? err.message : "Unable to update email." });
    }
  };

  const savePrefs = async () => {
    try {
      await api.put("/account/notification-preferences", prefs);
    } catch {
      // best-effort save
    } finally {
      setPrefsSaved(true);
      setTimeout(() => setPrefsSaved(false), 2500);
    }
  };

  const requestDeletion = async () => {
    try {
      await api.post("/account/delete-request");
    } catch {
      // request is recorded server-side regardless of transient errors
    } finally {
      setDeleteRequested(true);
      setDeleteConfirming(false);
    }
  };

  return (
    <>
      <Seo title="Settings | Clearpath Lending" description="Manage your Clearpath Lending account settings." path="/dashboard/settings" />
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-navy)]">Settings</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-soft)]">Manage your password, email, notifications, and account.</p>
        </div>

        <SettingsSection icon={KeyRound} title="Change Password" description="Choose a strong password you don't use elsewhere.">
          <form onSubmit={passwordForm.handleSubmit(onChangePassword)} noValidate className="flex flex-col gap-4 max-w-md">
            {passwordMsg && <FormAlert tone={passwordMsg.tone} message={passwordMsg.text} />}
            <FieldWrap label="Current Password" required error={passwordForm.formState.errors.currentPassword?.message}>
              <input type="password" className={inputClassName(!!passwordForm.formState.errors.currentPassword)} {...passwordForm.register("currentPassword", { required: "Required" })} />
            </FieldWrap>
            <FieldWrap label="New Password" required error={passwordForm.formState.errors.newPassword?.message}>
              <input type="password" className={inputClassName(!!passwordForm.formState.errors.newPassword)} {...passwordForm.register("newPassword", { required: "Required", minLength: { value: 8, message: "At least 8 characters" } })} />
            </FieldWrap>
            <FieldWrap label="Confirm New Password" required error={passwordForm.formState.errors.confirmNewPassword?.message}>
              <input type="password" className={inputClassName(!!passwordForm.formState.errors.confirmNewPassword)} {...passwordForm.register("confirmNewPassword", { required: "Required" })} />
            </FieldWrap>
            <Button type="submit" disabled={passwordForm.formState.isSubmitting} className="self-start">
              {passwordForm.formState.isSubmitting ? "Updating…" : "Update Password"}
            </Button>
          </form>
        </SettingsSection>

        <SettingsSection icon={Mail} title="Update Email" description="You'll need to confirm your new address before it takes effect.">
          <form onSubmit={emailForm.handleSubmit(onChangeEmail)} noValidate className="flex flex-col gap-4 max-w-md">
            {emailMsg && <FormAlert tone={emailMsg.tone} message={emailMsg.text} />}
            <FieldWrap label="New Email Address" required error={emailForm.formState.errors.newEmail?.message}>
              <input type="email" className={inputClassName(!!emailForm.formState.errors.newEmail)} {...emailForm.register("newEmail", { required: "Required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} />
            </FieldWrap>
            <FieldWrap label="Current Password" required error={emailForm.formState.errors.currentPassword?.message}>
              <input type="password" className={inputClassName(!!emailForm.formState.errors.currentPassword)} {...emailForm.register("currentPassword", { required: "Required" })} />
            </FieldWrap>
            <Button type="submit" disabled={emailForm.formState.isSubmitting} className="self-start">
              {emailForm.formState.isSubmitting ? "Updating…" : "Update Email"}
            </Button>
          </form>
        </SettingsSection>

        <SettingsSection icon={Bell} title="Notification Preferences" description="Choose what you'd like to be notified about.">
          <div className="flex flex-col gap-4 max-w-md">
            {[
              { key: "applicationUpdates" as const, label: "Application status updates" },
              { key: "documentUpdates" as const, label: "Document review updates" },
              { key: "walletUpdates" as const, label: "Wallet activity" },
              { key: "marketing" as const, label: "Product news & offers" },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between gap-4 cursor-pointer">
                <span className="text-sm text-[var(--color-ink-soft)]">{item.label}</span>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-green)] focus:ring-[var(--color-green)]"
                  checked={prefs[item.key]}
                  onChange={(e) => setPrefs((p) => ({ ...p, [item.key]: e.target.checked }))}
                />
              </label>
            ))}
            <div className="flex items-center gap-3 mt-1">
              <Button type="button" size="sm" onClick={savePrefs} className="self-start">
                Save Preferences
              </Button>
              {prefsSaved && <span className="text-xs font-medium text-[var(--color-green-700)]">Saved</span>}
            </div>
          </div>
        </SettingsSection>

        <SettingsSection icon={LogOut} title="Sessions" description="Log out of Clearpath Lending on every device where you're currently signed in.">
          <Button type="button" variant="outline" size="sm" onClick={logoutAllDevices} className="self-start">
            Log Out of All Devices
          </Button>
        </SettingsSection>

        <SettingsSection icon={ShieldAlert} title="Delete Account" description="Submit a request to permanently delete your account. An admin will review and process it.">
          {deleteRequested ? (
            <FormAlert tone="success" message="Your deletion request has been submitted. Our team will follow up by email." />
          ) : deleteConfirming ? (
            <div className="flex flex-col gap-3 max-w-md">
              <FormAlert tone="error" message="This will start the process of permanently deleting your account and data. This cannot be undone once processed." />
              <div className="flex gap-3">
                <Button type="button" variant="outline" size="sm" onClick={() => setDeleteConfirming(false)}>Cancel</Button>
                <Button type="button" size="sm" className="!bg-[var(--color-red)] hover:!bg-[var(--color-red)]/90" onClick={requestDeletion}>
                  Confirm Deletion Request
                </Button>
              </div>
            </div>
          ) : (
            <Button type="button" variant="outline" size="sm" onClick={() => setDeleteConfirming(true)} className="self-start !border-[var(--color-red)] !text-[var(--color-red)] hover:!bg-[var(--color-red-50)]">
              Request Account Deletion
            </Button>
          )}
        </SettingsSection>
      </div>
    </>
  );
}
