import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Smarty",
  description: "Privacy policy for Smarty Bachata.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto prose prose-invert prose-plum-noir">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-plum-noir-50 mb-6">
          Privacy Policy
        </h1>
        <p className="text-plum-noir-300 text-sm mb-8">
          Last updated: {new Date().toLocaleDateString("en-GB")}
        </p>
        <div className="space-y-6 text-plum-noir-300 text-base leading-relaxed">
          <p>
            This website collects information you provide when using the contact form (name, email, subject, message).
            That information is used only to respond to your enquiry and is not shared with third parties for marketing.
          </p>
          <p>
            If you have linked social profiles, visiting those platforms is subject to their respective privacy policies.
          </p>
          <p>
            For questions about your data, please use the contact form on the main site.
          </p>
        </div>
        <p className="mt-12">
          <Link
            href="/#contact"
            className="text-jade-400 hover:text-jade-300 transition-colors underline underline-offset-4"
          >
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
