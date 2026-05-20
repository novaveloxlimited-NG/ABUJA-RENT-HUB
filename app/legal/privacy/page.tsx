export default function PrivacyPolicyPage() {
  return (
    <article className="prose prose-sm max-w-none text-gray-700">
      <h1 className="text-3xl font-extrabold text-black mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-400 mb-8">Effective Date: May 15, 2026 &nbsp;|&nbsp; Last Updated: May 15, 2026</p>

      <p>Nova Velox Limited (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the Abuja Rent Hub platform. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our platform. We are committed to safeguarding your privacy in compliance with the Nigeria Data Protection Regulation (NDPR) and other applicable laws.</p>
      <p>By using our platform, you consent to the practices described in this Privacy Policy.</p>

      <hr className="my-6 border-gray-100" />

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">1. Information We Collect</h2>

      <h3 className="text-base font-bold text-black mt-4 mb-2">1.1 Information You Provide</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Account Information:</strong> Full name, email address, phone number, password.</li>
        <li><strong>Profile Information:</strong> Profile photo, occupation, bio, preferences.</li>
        <li><strong>Verification Documents:</strong> Government-issued ID (NIN), utility bills, employment letters, and other KYC documents.</li>
        <li><strong>Property Information (Landlords):</strong> Property address, description, photos, pricing.</li>
        <li><strong>Payment Information:</strong> Payment card details (processed and stored by our payment processor — we do not store raw card data).</li>
        <li><strong>Communications:</strong> Messages sent through our in-platform messaging system.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">1.2 Information Collected Automatically</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers.</li>
        <li><strong>Usage Data:</strong> Pages viewed, features used, search queries, time spent on the platform.</li>
        <li><strong>Location Data:</strong> Approximate location derived from IP address. With your permission, precise GPS location for property searches.</li>
        <li><strong>Cookies &amp; Tracking Technologies:</strong> As described in our Cookie Policy.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">1.3 Information from Third Parties</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li>If you register using Google or Apple OAuth, we receive your name and email address from those providers.</li>
        <li>Payment confirmation data from our payment processor (Paystack).</li>
        <li>Identity verification data from NIN verification services.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">2. How We Use Your Information</h2>
      <p>We use your personal information to:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Create and manage your account.</li>
        <li>Facilitate property listings, searches, inspections, and rentals.</li>
        <li>Process payments and issue receipts.</li>
        <li>Verify your identity and prevent fraud.</li>
        <li>Communicate with you about your account, bookings, and transactions.</li>
        <li>Send you platform updates, security alerts, and support messages.</li>
        <li>Improve our platform, products, and services.</li>
        <li>Comply with legal obligations and law enforcement requests.</li>
        <li>Resolve disputes and enforce our Terms of Service.</li>
        <li>Send you marketing communications (where you have consented).</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">3. Legal Basis for Processing</h2>
      <p>Under the NDPR and applicable law, we process your personal data on the following bases:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Contract Performance:</strong> To provide you with our services.</li>
        <li><strong>Legal Obligation:</strong> To comply with applicable Nigerian laws (e.g., KYC/AML requirements).</li>
        <li><strong>Legitimate Interests:</strong> To improve our services, prevent fraud, and ensure platform security.</li>
        <li><strong>Consent:</strong> For marketing communications and optional features (e.g., location access).</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">4. Sharing Your Information</h2>
      <p>We do not sell your personal information. We share your data only in the following circumstances:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Between Users:</strong> Tenant contact details are shared with landlords upon confirmed inspection booking, and vice versa — only to the extent necessary to facilitate the transaction.</li>
        <li><strong>Service Providers:</strong> We share data with trusted third-party vendors who assist us (e.g., payment processors, cloud hosting, identity verification services) under strict data processing agreements.</li>
        <li><strong>Legal Requirements:</strong> We may disclose data to law enforcement, courts, or regulators if required by law or to protect rights and safety.</li>
        <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your data may be transferred to the new entity, subject to equivalent privacy protections.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">5. Data Retention</h2>
      <p>We retain your personal data for as long as:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Your account is active.</li>
        <li>Necessary to provide you with our services.</li>
        <li>Required by law (e.g., financial records for 6 years under Nigerian tax law).</li>
        <li>Needed to resolve disputes or enforce our agreements.</li>
      </ul>
      <p>Upon account deletion, we will delete or anonymise your personal data within 90 days, except where retention is required by law.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">6. Data Security</h2>
      <p>We implement industry-standard technical and organisational security measures to protect your data, including:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Encryption of data in transit (HTTPS/TLS).</li>
        <li>Encrypted storage of sensitive data (passwords are hashed using bcrypt).</li>
        <li>Access controls limiting data access to authorised personnel only.</li>
        <li>Regular security audits and vulnerability assessments.</li>
        <li>Secure payment processing through PCI-DSS compliant providers.</li>
      </ul>
      <p>Despite these measures, no system is completely secure. We cannot guarantee absolute security and are not liable for unauthorised access beyond our reasonable control.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">7. Your Rights</h2>
      <p>Under the NDPR and applicable Nigerian law, you have the right to:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
        <li><strong>Rectification:</strong> Correct inaccurate or incomplete personal data.</li>
        <li><strong>Erasure:</strong> Request deletion of your personal data (&quot;right to be forgotten&quot;), subject to legal retention requirements.</li>
        <li><strong>Portability:</strong> Receive your data in a structured, commonly used format.</li>
        <li><strong>Objection:</strong> Object to processing based on legitimate interests or for direct marketing.</li>
        <li><strong>Restriction:</strong> Request that we restrict processing of your data in certain circumstances.</li>
        <li><strong>Withdraw Consent:</strong> Where processing is based on consent, withdraw it at any time.</li>
      </ul>
      <p>To exercise any of these rights, contact us at <strong>novaveloxlimited@gmail.com</strong>. We will respond within 30 days.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">8. Children&apos;s Privacy</h2>
      <p>Our platform is not directed at children under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has registered, we will promptly delete their account and associated data.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">9. International Data Transfers</h2>
      <p>Our servers are primarily located in Nigeria. If your data is transferred outside Nigeria (e.g., through cloud service providers), we ensure adequate protection is in place through contractual safeguards consistent with NDPR requirements.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">10. Changes to This Privacy Policy</h2>
      <p>We may update this Privacy Policy periodically. Material changes will be communicated via email or prominent in-platform notice at least 14 days before taking effect. Your continued use of the platform after changes take effect constitutes your acceptance of the revised policy.</p>

      <hr className="my-8 border-gray-100" />

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Cookie Policy</h2>
      <p>We use cookies and similar tracking technologies to improve your experience on our platform.</p>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Types of Cookies We Use</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Essential Cookies:</strong> Required for the platform to function (e.g., authentication sessions). Cannot be disabled.</li>
        <li><strong>Functional Cookies:</strong> Remember your preferences and settings.</li>
        <li><strong>Analytics Cookies:</strong> Help us understand how users interact with the platform (e.g., Google Analytics).</li>
        <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements (only with your consent).</li>
      </ul>
      <p>You can manage cookie preferences through your browser settings. Disabling certain cookies may affect platform functionality.</p>

      <hr className="my-8 border-gray-100" />

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">KYC &amp; Verification Policy</h2>
      <p>To protect all users and ensure the integrity of our platform, we require identity verification (KYC — Know Your Customer) for certain features and roles.</p>

      <h3 className="text-base font-bold text-black mt-4 mb-2">What We Verify</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Landlords:</strong> NIN (National Identification Number), proof of property ownership or authority to rent, phone number, and email address.</li>
        <li><strong>Tenants:</strong> NIN, phone number, and email address. Additional documents (utility bill, employment letter) may be requested for premium features.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">How Verification Works</h3>
      <ol className="list-decimal pl-6 space-y-1">
        <li>You submit the required documents through the platform.</li>
        <li>Our team reviews your submission within 1–3 business days.</li>
        <li>You will be notified of approval or rejection with reasons.</li>
        <li>Verified status is displayed on your profile to build trust with other users.</li>
      </ol>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Landlord Verification Terms</h3>
      <p>Landlords who submit false or fraudulent documents will have their accounts permanently banned and may be reported to appropriate authorities. Verified landlord status does not constitute our endorsement of the quality or suitability of any listed property.</p>

      <hr className="my-8 border-gray-100" />
      <p className="text-sm text-gray-500">For privacy-related enquiries, contact our Data Protection Officer at <strong>novaveloxlimited@gmail.com</strong> or visit us at Tower A, IHVN Towers, Cadastral Zone, Jabi, Abuja, FCT, Nigeria.</p>
    </article>
  );
}
