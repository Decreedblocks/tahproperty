import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function Privacy() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="privacy-hero-title">
              Privacy Policy
            </h1>
            <p className="text-xl text-muted-foreground" data-testid="privacy-hero-subtitle">
              We are committed to protecting your privacy and ensuring the security of your personal information.
            </p>
            <p className="text-sm text-muted-foreground mt-4" data-testid="privacy-last-updated">
              Last updated: January 2024
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {/* GDPR Compliance Section */}
            <Card className="p-8 shadow-lg border border-border mb-8" data-testid="gdpr-compliance-card">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-foreground mb-4">GDPR Compliance</h2>
                <p className="text-muted-foreground mb-4">
                  TAP Property is committed to complying with the General Data Protection Regulation (GDPR) and ensuring that your personal data is protected. As a UK-based company, we adhere to both UK GDPR and the Data Protection Act 2018.
                </p>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                  <p className="text-sm text-primary font-medium">
                    <AlertCircle className="inline h-4 w-4 mr-2" />
                    Your rights under GDPR include the right to access, rectify, erase, restrict processing, data portability, and object to processing of your personal data.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <section data-testid="privacy-section-information-collected">
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground mb-4">We collect and process the following types of personal information:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Contact information (name, email address, phone number, postal address)</li>
                  <li>Property details and ownership information</li>
                  <li>Financial information related to rental agreements</li>
                  <li>Communication records and correspondence</li>
                  <li>Website usage data and cookies</li>
                  <li>Identity verification documents where required</li>
                </ul>
              </section>

              <section data-testid="privacy-section-how-we-use">
                <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground mb-4">We use your personal information for the following purposes:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Providing property management services</li>
                  <li>Processing rental agreements and payments</li>
                  <li>Communicating about your property and services</li>
                  <li>Legal compliance and regulatory requirements</li>
                  <li>Improving our services and website functionality</li>
                  <li>Marketing communications (with your consent)</li>
                </ul>
              </section>

              <section data-testid="privacy-section-legal-basis">
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Legal Basis for Processing</h2>
                <p className="text-muted-foreground mb-4">We process your personal data based on the following legal grounds:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Contract:</strong> To perform our property management services</li>
                  <li><strong>Legitimate Interests:</strong> For business operations and service improvement</li>
                  <li><strong>Legal Obligation:</strong> To comply with regulatory requirements</li>
                  <li><strong>Consent:</strong> For marketing communications and optional services</li>
                </ul>
              </section>

              <section data-testid="privacy-section-data-sharing">
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Sharing and Disclosure</h2>
                <p className="text-muted-foreground mb-4">We may share your information with:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Tenants and prospective tenants (landlord contact details)</li>
                  <li>Property maintenance contractors and service providers</li>
                  <li>Legal and professional advisors</li>
                  <li>Regulatory bodies and government agencies when required</li>
                  <li>Third-party service providers who assist with our operations</li>
                </ul>
                <p className="text-muted-foreground mt-4">We do not sell your personal information to third parties.</p>
              </section>

              <section data-testid="privacy-section-data-retention">
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Retention</h2>
                <p className="text-muted-foreground mb-4">
                  We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Specifically:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Contract information: 7 years after termination</li>
                  <li>Financial records: 7 years as required by law</li>
                  <li>Communication records: 3 years from last contact</li>
                  <li>Website data: As outlined in our cookie policy</li>
                </ul>
              </section>

              <section data-testid="privacy-section-your-rights">
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
                <p className="text-muted-foreground mb-4">Under GDPR, you have the right to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Request access to your personal information</li>
                  <li>Correct inaccurate or incomplete data</li>
                  <li>Request deletion of your personal information</li>
                  <li>Restrict processing of your data</li>
                  <li>Data portability</li>
                  <li>Object to processing for direct marketing</li>
                  <li>Withdraw consent where applicable</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </section>

              <section data-testid="privacy-section-data-security">
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Data Security</h2>
                <p className="text-muted-foreground mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Encryption of sensitive data</li>
                  <li>Secure access controls and authentication</li>
                  <li>Regular security assessments and updates</li>
                  <li>Staff training on data protection</li>
                  <li>Secure data storage and transmission protocols</li>
                </ul>
              </section>

              <section data-testid="privacy-section-cookies">
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Cookies and Website Data</h2>
                <p className="text-muted-foreground mb-4">
                  Our website uses cookies to improve your experience. We use:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand website usage</li>
                  <li>Marketing cookies (with your consent)</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  You can control cookie settings through your browser preferences.
                </p>
              </section>

              <section data-testid="privacy-section-contact">
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  For privacy-related questions or to exercise your rights, please contact:
                </p>
                <Card className="bg-muted p-6" data-testid="contact-dpo-card">
                  <CardContent className="p-0">
                    <p className="font-medium text-foreground">Data Protection Officer</p>
                    <p className="text-muted-foreground">TAP Property Ltd</p>
                    <p className="text-muted-foreground">123 Property Lane, London, SW1A 1AA</p>
                    <p className="text-muted-foreground">Email: privacy@tahproperty.co.uk</p>
                    <p className="text-muted-foreground">Phone: +44 20 7123 4567</p>
                  </CardContent>
                </Card>
              </section>

              <section data-testid="privacy-section-complaints">
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Complaints</h2>
                <p className="text-muted-foreground">
                  If you have concerns about our handling of your personal information, you have the right to lodge a complaint with the Information Commissioner's Office (ICO), the UK's data protection regulator. Visit{" "}
                  <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    www.ico.org.uk
                  </a>{" "}
                  for more information.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
