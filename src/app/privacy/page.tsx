import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for CrossFit Agni Bengaluru.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-5 py-20 text-white md:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A1F] hover:underline"
        >
          ← Back to CrossFit Agni
        </Link>
        <h1 className="font-display mt-6 text-5xl md:text-6xl">
          PRIVACY POLICY
        </h1>
        <p className="mt-4 text-sm text-[#A3A3A3]">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A3A3A3]">
          <p>
            {BUSINESS.name} respects your privacy. Information submitted through
            our enquiry and trial booking forms—such as your name, phone number,
            email address, preferred batch, and message—is used solely to
            respond to your fitness enquiry and coordinate sessions.
          </p>
          <p>
            We do not sell or share your personal details with third-party
            marketers. To request removal or correction of your contact
            information, email{" "}
            <a
              href={`mailto:${BUSINESS.email}`}
              className="text-[#FF5A1F] hover:underline"
            >
              {BUSINESS.email}
            </a>{" "}
            or call {BUSINESS.phones[0]}.
          </p>
        </div>
      </div>
    </div>
  );
}
