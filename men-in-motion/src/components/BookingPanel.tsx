import { ConsultationForm } from "./ConsultationForm";

const CALENDLY = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

function calendlySrc(url: string) {
  const u = new URL(url);
  u.searchParams.set("hide_gdpr_banner", "1");
  u.searchParams.set("background_color", "151715");
  u.searchParams.set("text_color", "f2efe8");
  u.searchParams.set("primary_color", "c6d66c");
  return u.toString();
}

/**
 * Booking experience:
 * - With NEXT_PUBLIC_CALENDLY_URL: live Calendly scheduler (real availability,
 *   real confirmation emails), plus the enquiry form as a fallback.
 * - Without it: the consultation request form only. It never claims a booking
 *   has been made; it says we'll confirm a time.
 */
export function BookingPanel() {
  if (CALENDLY) {
    return (
      <div className="space-y-12">
        <div>
          <h2 className="display-md">Choose a time</h2>
          <p className="mt-3 text-mute">Pick a slot that suits you. You&rsquo;ll receive a confirmation email straight away.</p>
          <div className="mt-6 overflow-hidden border border-line bg-ink-2">
            <iframe
              src={calendlySrc(CALENDLY)}
              title="Book your free introductory consultation"
              className="block h-[720px] w-full"
              loading="lazy"
            />
          </div>
        </div>
        <div className="border-t border-line pt-10">
          <h2 className="font-display text-xl font-semibold">Can&rsquo;t find a time that works?</h2>
          <div className="mt-6">
            <ConsultationForm intro="Send us your details and preferred times and we'll get back to you to arrange one." />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <h2 className="display-md">Request your consultation</h2>
      <p className="mt-3 mb-8 text-mute">
        Tell us a little about you and when suits. We&rsquo;ll get back to you to confirm a time.
      </p>
      <ConsultationForm />
    </div>
  );
}
