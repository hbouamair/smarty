import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Smarty",
  description: "Terms of service for Smarty Bachata.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto prose prose-invert prose-plum-noir">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-plum-noir-50 mb-6">
          Terms of Service
        </h1>
        <p className="text-plum-noir-300 text-sm mb-8">
          Last updated: {new Date().toLocaleDateString("en-GB")}
        </p>
        <div className="space-y-6 text-plum-noir-300 text-base leading-relaxed">
          <p>
            By using this website and contacting through the form, you agree to use the service in good faith.
            Bookings and agreements for lessons, workshops, or performances are subject to separate arrangements
            and communication.
          </p>
          <p>
            Content on this site (text, images, videos) is for personal use only unless otherwise agreed.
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
