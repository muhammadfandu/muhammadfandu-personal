import Head from 'next/head';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import { AppleSection, AppleTypography } from '@/components/apple';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Head>
        <title>Privacy Policy • Muhammad Fandu</title>
        <meta name="description" content="Privacy Policy for Muhammad Fandu's personal website." />
      </Head>

      <Navbar />

      <main className="flex-1">
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-surface border-b border-hairline">
          <div className="container-apple">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-primary tracking-wide mb-3">
                Legal & Transparency
              </p>
              <AppleTypography variant="h1" className="mb-4">
                Privacy Policy
              </AppleTypography>
              <AppleTypography variant="lg" color="neutral">
                How visitor information is handled on Muhammad Fandu&apos;s personal website.
              </AppleTypography>
            </div>
          </div>
        </section>

        <AppleSection background="primary" padding="md">
          <div className="max-w-[68ch] space-y-6 text-ink-secondary text-base leading-relaxed">
            <p>
              At Muhammad Fandu Personal, one of our main priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information that may be collected and recorded and how it is used.
            </p>
            <p>
              If you have additional questions or require more information about this Privacy Policy, please contact{' '}
              <a
                href="mailto:muhammad.p.widodo@gmail.com"
                className="text-primary hover:underline font-medium"
              >
                muhammad.p.widodo@gmail.com
              </a>
              .
            </p>

            <h2 className="text-xl font-semibold text-ink pt-4">Log Files</h2>
            <p>
              Standard hosting infrastructure may maintain server access logs when visitors browse pages. Information logged typically includes browser type, Internet Service Provider (ISP), timestamps, referring or exit pages, and aggregate request counts. These records are used strictly for technical diagnostics, reliability monitoring, and site administration and are not linked to personally identifiable details.
            </p>

            <h2 className="text-xl font-semibold text-ink pt-4">Third-Party Links & Services</h2>
            <p>
              This website includes links to external platforms such as LinkedIn, Medium, Instagram, and GitHub. This Privacy Policy does not apply to external websites or services; we encourage you to review the respective privacy policies of any third-party sites you visit.
            </p>

            <h2 className="text-xl font-semibold text-ink pt-4">Children&apos;s Information</h2>
            <p>
              Muhammad Fandu Personal does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe a child provided such information, please reach out immediately so it can be promptly removed.
            </p>

            <h2 className="text-xl font-semibold text-ink pt-4">Online Privacy Policy Only</h2>
            <p>
              This Privacy Policy applies solely to online activities on this website and is not applicable to information collected offline or via other channels.
            </p>

            <h2 className="text-xl font-semibold text-ink pt-4">Consent</h2>
            <p>
              By using this website, you hereby consent to this Privacy Policy.
            </p>
          </div>
        </AppleSection>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;