export default function VerificationPolicyPage() {
  return (
    <article className="prose prose-sm max-w-none text-gray-700">
      <h1 className="text-3xl font-extrabold text-black mb-2">KYC &amp; Verification Policy</h1>
      <p className="text-sm text-gray-400 mb-8">Effective Date: May 15, 2026 &nbsp;|&nbsp; Last Updated: May 15, 2026</p>

      <p>At <strong>Abuja Rent Hub</strong>, operated by Nova Velox Limited, the safety and trust of our community is our highest priority. This Verification Policy explains our Know Your Customer (KYC) requirements, the verification process for both landlords and tenants, and the consequences of providing false or misleading information.</p>

      <hr className="my-6 border-gray-100" />

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Why We Verify Users</h2>
      <p>Verification helps us:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Protect users from fraudulent listings and scammers.</li>
        <li>Build trust between landlords and prospective tenants.</li>
        <li>Comply with Nigerian anti-money laundering (AML) and KYC regulations.</li>
        <li>Reduce ghost listings and fake property advertisements.</li>
        <li>Ensure accountability for all transactions on the platform.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Landlord Verification</h2>
      <p>To list a property on Abuja Rent Hub, landlords must complete our verification process. Unverified landlords may submit listings, but those listings will be held for admin review before going live.</p>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Required Documents</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>NIN (National Identification Number):</strong> A valid Nigerian NIN slip or NIN card.</li>
        <li><strong>Phone Number Verification:</strong> OTP verification of a valid Nigerian phone number.</li>
        <li><strong>Email Verification:</strong> Confirmation of a valid email address.</li>
        <li><strong>Proof of Property Ownership or Authority:</strong> Certificate of Occupancy (C of O), Right of Occupancy (R of O), deed of assignment, tenancy agreement showing management authority, or a letter from the property owner granting management rights.</li>
        <li><strong>Address Verification:</strong> A utility bill (electricity, water, or PHCN) dated within the last 3 months showing the landlord&apos;s residential address.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Verification Timeline</h3>
      <p>Landlord verification is reviewed by our admin team within <strong>1–3 business days</strong>. You will be notified by email and in-app notification of the outcome. If your submission is rejected, we will provide the reason and allow you to resubmit corrected documents.</p>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Landlord Verification Badge</h3>
      <p>Upon successful verification, your profile will display a <strong>Verified Landlord</strong> badge. This badge signals to prospective tenants that your identity and property authority have been reviewed and confirmed. The badge does not constitute our endorsement of the property quality or condition.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Tenant Verification</h2>
      <p>Tenants are encouraged to complete verification to increase their credibility with landlords and unlock premium features on the platform.</p>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Basic Verification (Required for Inspections)</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Phone Number Verification:</strong> OTP verification of a valid Nigerian phone number.</li>
        <li><strong>Email Verification:</strong> Confirmation of a valid email address.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Full Verification (For Enhanced Trust)</h3>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>NIN (National Identification Number):</strong> A valid Nigerian NIN slip or NIN card.</li>
        <li><strong>Utility Bill:</strong> A recent utility bill dated within the last 3 months confirming your address.</li>
        <li><strong>Letter of Employment or Bank Statement:</strong> Optional — strengthens your rental application significantly.</li>
      </ul>

      <h3 className="text-base font-bold text-black mt-4 mb-2">Tenant Verification Badge</h3>
      <p>Verified tenants receive a <strong>Verified Tenant</strong> badge, signalling to landlords that their identity has been confirmed. This increases the likelihood of successful rental applications.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Document Security &amp; Privacy</h2>
      <p>All documents submitted for verification are:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Encrypted in transit and at rest.</li>
        <li>Accessible only to authorised admin personnel.</li>
        <li>Retained only for as long as required by law or our data retention policy.</li>
        <li>Never sold or shared with third parties for commercial purposes.</li>
      </ul>
      <p>Please refer to our <a href="/legal/privacy" className="text-[#f05a1e] hover:underline">Privacy Policy</a> for full details on how we handle your personal data.</p>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Consequences of Providing False Information</h2>
      <p>Submitting fraudulent, forged, or misleading documents is a serious violation of our Terms of Service and may constitute a criminal offence under Nigerian law. Consequences include:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Immediate and permanent account ban.</li>
        <li>Forfeiture of any access fees or platform credits.</li>
        <li>Reporting to the Nigeria Police Force, EFCC, or other relevant authorities.</li>
        <li>Civil legal action for damages caused to affected users.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Re-Verification &amp; Updates</h2>
      <p>We may require re-verification in the following circumstances:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Your verified documents have expired.</li>
        <li>We detect suspicious activity on your account.</li>
        <li>You change your name, phone number, or other key details.</li>
        <li>Regulatory changes require updated documentation.</li>
      </ul>

      <h2 className="text-xl font-extrabold text-black mt-8 mb-3">Appeals</h2>
      <p>If your verification is rejected and you believe this was in error, you may appeal the decision by contacting our support team at <strong>novaveloxlimited@gmail.com</strong> with a detailed explanation and any additional supporting documents. Appeals are reviewed within 5 business days.</p>

      <hr className="my-8 border-gray-100" />
      <p className="text-sm text-gray-500">For verification enquiries, contact us at <strong>novaveloxlimited@gmail.com</strong> or visit us at Tower A, IHVN Towers, Jabi, Abuja, FCT, Nigeria.</p>
    </article>
  );
}
