import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";

export default function TermsOfService() {
  return (
    <div className="bg-black text-white min-h-[85dvh] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28 relative overflow-hidden">
      <SEO
        title="Terms of Service | FITGENCORE"
        description="Read the FITGENCORE Terms of Service governing access to the FITGENCORE Management System, Mobile App, and QR Scanner Device by Wickgen (Private) Limited."
        canonical="/terms-of-service"
      />
      {/* Corner luminous gradient blooms matching site design */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] z-0"
      >
        <div className="absolute -top-24 -left-24 sm:-top-28 sm:-left-20 w-[260px] h-[260px] sm:w-[380px] sm:h-[340px] rounded-full bg-gradient-to-br from-blue-600/35 via-sky-400/20 to-violet-500/10 blur-[85px] sm:blur-[110px]" />
        <div className="absolute -top-20 -right-24 sm:-right-20 w-[260px] h-[240px] sm:w-[360px] sm:h-[300px] rounded-full bg-gradient-to-bl from-fuchsia-500/30 via-violet-500/20 to-blue-600/10 blur-[85px] sm:blur-[110px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="LEGAL / TERMS"
          title="TERMS OF SERVICE"
          subtitle="Effective Date: December 27, 2026"
          align="left"
          as="h1"
          className="mb-12"
        />

        <div className="font-sans text-sm text-zinc-300 leading-relaxed space-y-8 select-text">
          <p className="text-base text-zinc-100">
            These Terms of Service ("Terms") govern access to and use of the websites, applications, platforms, technologies, products, and services provided under <strong>FITGENCORE</strong>, a brand of <strong>Wickgen (Private) Limited</strong> ("Wickgen," "FITGENCORE," "we," "our," or "us").
          </p>
          <p>
            These Terms apply to individuals, businesses, organizations, administrators, employees, trainers, and other authorized users who access or use FITGENCORE services.
          </p>
          <p>
            By accessing, purchasing, subscribing to, or using FITGENCORE services, you agree to be bound by these Terms.
          </p>
          <p>
            If you are using FITGENCORE on behalf of a business or organization, you confirm that you have the authority to bind that organization to these Terms.
          </p>
          <p>
            If you do not agree to these Terms, you must not use the relevant FITGENCORE services.
          </p>

          <hr className="border-zinc-900" />

          {/* Section 1 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              1. About FITGENCORE
            </h2>
            <p className="mb-3">
              FITGENCORE provides a connected fitness ecosystem—including the FITGENCORE Management System, the FITGENCORE Mobile App, the FITGENCORE QR Scanner Device, WICKGUARD+ security protections, and related services—designed to support individuals, fitness professionals, gyms, fitness businesses, and multi-branch organizations.
            </p>
            <p className="mb-2">Depending on the service, FITGENCORE may provide functionality relating to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Membership management</li>
              <li>Smart QR attendance and access control</li>
              <li>Billing, recurring plans, and payment management</li>
              <li>Staff and personal trainer management</li>
              <li>Workout and diet plan management</li>
              <li>Fitness and wellness progress tracking</li>
              <li>Multi-branch business operations</li>
              <li>Reporting and AI-assisted analytics</li>
              <li>FITGENCORE QR Scanner Device and technology integrations</li>
              <li>Other fitness-related technologies and services</li>
            </ul>
            <p>
              Available functionality may vary depending on the product, service, package, subscription, configuration, customer requirements, and third-party technologies involved.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 2 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              2. Eligibility and Authority
            </h2>
            <p className="mb-2">
              You must have the legal capacity and authority required to enter into these Terms.
            </p>
            <p className="mb-2">
              If you use FITGENCORE on behalf of a business, gym, organization, or other entity, you represent that you are authorized to act on its behalf.
            </p>
            <p className="mb-2">
              Business customers are responsible for determining who is authorized to access and administer their FITGENCORE accounts.
            </p>
            <p>
              Certain services may be available to minors where permitted and appropriately authorized. Where required, use by minors must occur with appropriate parental, guardian, business, or other lawful authorization.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 3 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              3. User Accounts
            </h2>
            <p className="mb-2">Users and business customers are responsible for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Providing accurate and reasonably current account information</li>
              <li>Maintaining the confidentiality of login credentials</li>
              <li>Restricting access to authorized individuals</li>
              <li>Managing user roles and permissions</li>
              <li>Protecting devices used to access FITGENCORE</li>
              <li>Promptly notifying us of suspected unauthorized access or account compromise</li>
            </ul>
            <p className="mb-2">
              Account credentials must not be shared with unauthorized persons.
            </p>
            <p className="mb-2">
              To the extent permitted by applicable law, users and business customers are responsible for activities conducted through their accounts and by persons they authorize to use FITGENCORE.
            </p>
            <p>
              We may require additional verification before providing access to certain accounts, information, or administrative functionality.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 4 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              4. Acceptable Use
            </h2>
            <p className="mb-2">You must use FITGENCORE lawfully and responsibly.</p>
            <p className="mb-2">You must not:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Use FITGENCORE for unlawful, fraudulent, abusive, or unauthorized purposes</li>
              <li>Attempt to gain unauthorized access to accounts, systems, servers, databases, networks, or information</li>
              <li>Circumvent authentication, access controls, security systems, or usage restrictions</li>
              <li>Introduce viruses, malware, malicious code, or other harmful technologies</li>
              <li>Interfere with or disrupt FITGENCORE or systems connected to it</li>
              <li>Use FITGENCORE to unlawfully monitor, track, identify, or collect information about another person</li>
              <li>Upload or process information you are not authorized to use</li>
              <li>Share, forge, duplicate, or misuse FITGENCORE App QR access passes to gain unauthorized facility entry</li>
              <li>Misuse personal, access-control, membership, business, or other information available through FITGENCORE</li>
              <li>Attempt to obtain source code through unauthorized means</li>
              <li>Reverse engineer, decompile, disassemble, reproduce, or recreate FITGENCORE except where such restriction is prohibited by applicable law</li>
              <li>Copy, modify, distribute, resell, sublicense, or commercially exploit FITGENCORE without written authorization</li>
              <li>Remove or alter proprietary notices</li>
              <li>Use FITGENCORE in a manner that could damage our systems, reputation, operations, customers, or users</li>
              <li>Use FITGENCORE to infringe the intellectual-property or other legal rights of Wickgen or any third party</li>
            </ul>
            <p>
              We reserve the right to investigate suspected misuse and take reasonable action to protect FITGENCORE, Wickgen, our customers, users, systems, and legal rights.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 5 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              5. Business Customer Responsibilities
            </h2>
            <p className="mb-2">
              Businesses and organizations using FITGENCORE are responsible for their use and configuration of the services.
            </p>
            <p className="mb-2">Where applicable, business customers are responsible for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Managing their members, staff, trainers, administrators, and other users</li>
              <li>Assigning appropriate roles and permissions</li>
              <li>Maintaining accurate business and account information</li>
              <li>Ensuring they have authority to collect and use information entered into FITGENCORE</li>
              <li>Providing required notices to members, employees, visitors, or other individuals</li>
              <li>Obtaining required permissions or consent</li>
              <li>Using QR access, attendance, access-control, or similar functionality lawfully</li>
              <li>Maintaining the security of customer-controlled devices and networks</li>
              <li>Ensuring employees and authorized users use FITGENCORE appropriately</li>
              <li>Complying with applicable legal, employment, privacy, consumer, and regulatory requirements</li>
            </ul>
            <p>
              FITGENCORE provides technology and services to assist business operations but does not assume responsibility for a customer's independent business decisions, internal operations, employment practices, membership decisions, or unlawful use of the services.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 6 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              6. Subscriptions, Fees and Payments
            </h2>
            <p className="mb-2">
              Certain FITGENCORE products, services, features, integrations, installations, or functionality may require payment.
            </p>
            <p className="mb-2">Pricing may include:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Subscription fees</li>
              <li>Setup fees</li>
              <li>Installation fees</li>
              <li>Integration fees</li>
              <li>Hardware costs</li>
              <li>Development or customization fees</li>
              <li>Support or maintenance fees</li>
              <li>Other agreed charges</li>
            </ul>
            <p className="mb-2">
              The applicable price, payment structure, subscription period, and included services may be specified in a quotation, invoice, order, proposal, service agreement, or other commercial arrangement.
            </p>
            <p className="mb-2">
              Customers agree to pay all applicable fees in accordance with the agreed payment terms.
            </p>
            <p className="mb-2">
              Unless otherwise expressly stated in writing or required by applicable law, amounts already paid are non-refundable.
            </p>
            <p className="mb-2">
              Failure to make payments when due may result in restriction, suspension, or termination of affected services after any notice or opportunity to remedy required by the applicable agreement or law.
            </p>
            <p className="mb-2">
              Customers remain responsible for outstanding amounts properly incurred before suspension or termination.
            </p>
            <p>
              Taxes, duties, bank charges, transaction charges, or other applicable charges may be payable in addition to stated prices where applicable.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 7 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              7. Customer Data
            </h2>
            <p className="mb-2">
              As between Wickgen and the customer, customers retain their rights in information they lawfully provide to FITGENCORE.
            </p>
            <p className="mb-2">
              Customers grant Wickgen (Private) Limited the rights reasonably necessary to host, store, process, transmit, reproduce, display, back up, secure, and otherwise handle customer data for purposes including:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Providing FITGENCORE services</li>
              <li>Operating requested functionality</li>
              <li>Maintaining and securing our systems</li>
              <li>Providing support</li>
              <li>Troubleshooting</li>
              <li>Preventing fraud and misuse</li>
              <li>Improving the reliability and performance of our services</li>
              <li>Complying with applicable legal obligations</li>
            </ul>
            <p className="mb-2">
              Customers represent that they have the necessary authority to provide information submitted through FITGENCORE and to instruct us to process that information where applicable.
            </p>
            <p className="mb-2">
              Customers must not knowingly submit unlawful, infringing, fraudulent, or unauthorized information.
            </p>
            <p>
              Personal information is handled in accordance with the applicable FITGENCORE Privacy Policy and any additional contractual data-processing requirements that may apply.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 8 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              8. QR Access Control and Hardware Technologies
            </h2>
            <p className="mb-2">
              FITGENCORE provides smart QR access control combining the FITGENCORE Mobile App with the dedicated FITGENCORE QR Scanner Device, as well as related authentication, attendance, and access-control technologies.
            </p>
            <p className="mb-2">The operation of such technologies may depend on:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>The FITGENCORE QR Scanner Device and connected hardware</li>
              <li>Mobile device compatibility and FITGENCORE App availability</li>
              <li>Network and internet connectivity</li>
              <li>Electricity and physical installation conditions</li>
              <li>Customer configuration and active membership records</li>
              <li>Third-party systems</li>
              <li>Device condition and firmware updates</li>
              <li>Other technical factors</li>
            </ul>
            <p className="mb-2">
              Members must keep their FITGENCORE App QR access passes personal and must not transfer or share passes to circumvent facility entry controls. Business customers are responsible for ensuring that their deployment and use of QR access and attendance technologies complies with applicable law and that required notices, permissions, or authorizations are provided where responsibility rests with them.
            </p>
            <p className="mb-2">
              No access-control or authentication technology can guarantee that unauthorized access, scanning errors, device failures, or connectivity interruptions will never occur.
            </p>
            <p>
              Customers should maintain appropriate operational and physical security procedures suitable for their facilities.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 9 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              9. Third-Party Services, Hardware and Integrations
            </h2>
            <p className="mb-2">FITGENCORE may integrate with or depend on third-party:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Hardware</li>
              <li>Software</li>
              <li>Cloud infrastructure</li>
              <li>Payment services</li>
              <li>Communication services</li>
              <li>Authentication services</li>
              <li>Analytics services</li>
              <li>Security technologies</li>
              <li>Access-control technologies</li>
              <li>Networks</li>
              <li>Other external systems</li>
            </ul>
            <p className="mb-2">
              Third-party services and technologies may be subject to their own terms, warranties, privacy policies, availability, and technical limitations.
            </p>
            <p className="mb-2">
              Wickgen does not control independent third-party systems.
            </p>
            <p className="mb-2">
              To the maximum extent permitted by applicable law, Wickgen is not responsible for failures, interruptions, changes, discontinuation, security incidents, incompatibility, or other issues caused solely by independent third-party products or services outside Wickgen's reasonable control.
            </p>
            <p>
              Where Wickgen supplies or installs third-party hardware, any applicable manufacturer warranty may remain subject to the manufacturer's terms unless Wickgen expressly provides a separate written warranty.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 10 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              10. Fitness and Wellness Information
            </h2>
            <p className="mb-2">
              FITGENCORE may provide information, tools, plans, analytics, recommendations, or functionality relating to fitness, training, nutrition, performance, or wellness.
            </p>
            <p className="mb-2">
              Unless expressly stated otherwise, such information is provided for general fitness and informational purposes.
            </p>
            <p className="mb-2">
              FITGENCORE does not provide medical diagnosis, medical treatment, or professional healthcare advice merely by providing fitness-related functionality.
            </p>
            <p className="mb-2">
              Users are responsible for considering their individual circumstances before participating in exercise, training, nutrition, or wellness activities.
            </p>
            <p className="mb-2">
              Where appropriate, users should obtain advice from a qualified healthcare or other relevant professional.
            </p>
            <p>
              To the extent permitted by applicable law, Wickgen is not responsible for injury, illness, loss, or damage resulting solely from a user's inappropriate use of fitness information, failure to follow appropriate professional advice, or participation in activities outside the operation of FITGENCORE.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 11 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              11. Intellectual Property
            </h2>
            <p className="mb-2">
              FITGENCORE and its underlying technologies, including its software, source code, object code, interfaces, systems, architecture, databases, designs, workflows, documentation, graphics, branding, logos, trademarks, content, and other proprietary materials, are owned by or licensed to <strong>Wickgen (Private) Limited</strong>, except where expressly stated otherwise.
            </p>
            <p className="mb-2">
              Access to FITGENCORE does not transfer ownership of our intellectual property to customers or users.
            </p>
            <p className="mb-2">
              Subject to these Terms and any applicable commercial agreement, Wickgen grants authorized users a limited, non-exclusive, non-transferable, revocable right to use the relevant FITGENCORE services for their intended purposes.
            </p>
            <p className="mb-2">Unless expressly authorized in writing, users may not:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Copy our software</li>
              <li>Reproduce proprietary designs</li>
              <li>Modify or create derivative works from our software</li>
              <li>Sell or sublicense access</li>
              <li>Extract or reuse substantial parts of our systems or databases</li>
              <li>Reverse engineer our technology</li>
              <li>Use Wickgen or FITGENCORE intellectual property to develop or assist a competing product</li>
              <li>Use our branding without authorization</li>
            </ul>
            <p>
              All rights not expressly granted are reserved by Wickgen (Private) Limited.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 12 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              12. Service Availability
            </h2>
            <p className="mb-2">We aim to provide reliable and secure services.</p>
            <p className="mb-2">
              However, FITGENCORE is provided through technologies that may occasionally experience interruptions, maintenance, updates, connectivity problems, hardware failures, third-party outages, or other technical issues.
            </p>
            <p className="mb-2">
              We do not guarantee that every service will be available uninterrupted, error-free, or at all times.
            </p>
            <p className="mb-2">We may temporarily restrict access where reasonably necessary for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Scheduled or emergency maintenance</li>
              <li>Security</li>
              <li>System upgrades</li>
              <li>Technical problems</li>
              <li>Legal or regulatory requirements</li>
              <li>Protection of FITGENCORE, Wickgen, customers, or users</li>
            </ul>
            <p>Where reasonably practical, we may seek to minimize disruption.</p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 13 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              13. Changes to Services
            </h2>
            <p className="mb-2">FITGENCORE is continually evolving.</p>
            <p className="mb-2">
              We may introduce, modify, update, replace, improve, or discontinue features, technologies, integrations, interfaces, or services.
            </p>
            <p className="mb-2">We may also make changes where necessary for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Security</li>
              <li>Reliability</li>
              <li>Performance</li>
              <li>Legal compliance</li>
              <li>Third-party compatibility</li>
              <li>Product development</li>
              <li>User experience</li>
            </ul>
            <p>
              Material changes affecting paid services may be handled in accordance with the applicable subscription, quotation, service agreement, or other commercial arrangement.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 14 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              14. Suspension and Termination
            </h2>
            <p className="mb-2">
              Wickgen may restrict, suspend, or terminate access to FITGENCORE where reasonably necessary, including where:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>These Terms are materially violated</li>
              <li>Required fees remain unpaid</li>
              <li>Fraudulent or unlawful activity is suspected</li>
              <li>FITGENCORE is being misused</li>
              <li>Security is threatened</li>
              <li>Another person's rights are being infringed</li>
              <li>Continued access could cause harm to our systems, customers, users, or business</li>
              <li>Required by law or a competent authority</li>
            </ul>
            <p className="mb-2">
              Where appropriate and reasonably practicable, we may provide notice or an opportunity to remedy the issue before termination.
            </p>
            <p className="mb-2">
              Immediate action may be taken where necessary to protect security, prevent fraud or unlawful activity, protect another person, or comply with law.
            </p>
            <p className="mb-2">
              Customers may stop using FITGENCORE subject to any applicable subscription, payment, termination, minimum-term, or other contractual obligations.
            </p>
            <p>
              Termination does not automatically remove obligations or amounts that accrued before termination.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 15 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              15. Disclaimer of Warranties
            </h2>
            <p className="mb-2">
              To the maximum extent permitted by applicable law, FITGENCORE services are provided on an <strong>"as available"</strong> basis.
            </p>
            <p className="mb-2">
              While Wickgen seeks to provide reliable and high-quality services, we do not guarantee that:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Services will always be uninterrupted</li>
              <li>Services will always be error-free</li>
              <li>Every defect will be corrected immediately</li>
              <li>Every third-party integration will remain continuously available</li>
              <li>Every service will meet every customer's individual business requirement</li>
              <li>Hardware or external networks will operate without failure</li>
              <li>Information or reports generated through the services will always be free from errors caused by incorrect or incomplete customer-provided information</li>
            </ul>
            <p>
              Nothing in these Terms excludes any warranty, guarantee, condition, or other right that cannot lawfully be excluded.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 16 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              16. Limitation of Liability
            </h2>
            <p className="mb-2">
              To the maximum extent permitted by applicable law, Wickgen (Private) Limited shall not be liable for indirect, incidental, special, exemplary, punitive, or consequential losses arising from or relating to the use of FITGENCORE.
            </p>
            <p className="mb-2">This may include, where legally permitted:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Loss of profits</li>
              <li>Loss of anticipated revenue</li>
              <li>Loss of business opportunity</li>
              <li>Loss of goodwill</li>
              <li>Business interruption</li>
              <li>Loss arising from customer-controlled configurations</li>
              <li>Loss caused solely by unauthorized account use resulting from customer credential disclosure</li>
              <li>Loss caused solely by independent third-party systems outside Wickgen's reasonable control</li>
            </ul>
            <p className="mb-2">
              To the maximum extent permitted by applicable law, Wickgen's aggregate liability arising out of or relating to the relevant FITGENCORE service shall not exceed the amount actually paid by the customer to Wickgen for that service during the <strong>twelve (12) months immediately preceding the event giving rise to the claim</strong>.
            </p>
            <p className="mb-2">
              Where the relevant service has been used for less than twelve months, the amount actually paid during that period will apply.
            </p>
            <p>
              Nothing in these Terms excludes, restricts, or limits liability that cannot lawfully be excluded, restricted, or limited under applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 17 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              17. Indemnification
            </h2>
            <p className="mb-2">
              To the extent permitted by applicable law, a business customer agrees to indemnify and hold harmless Wickgen (Private) Limited from third-party claims, losses, liabilities, damages, or reasonable costs arising directly from:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>The customer's unlawful use of FITGENCORE</li>
              <li>Information submitted without appropriate authority</li>
              <li>The customer's violation of applicable law</li>
              <li>The customer's infringement of another person's rights</li>
              <li>Misuse of FITGENCORE by the customer's authorized users</li>
              <li>The customer's material breach of these Terms</li>
            </ul>
            <p>
              This provision does not require a customer to indemnify Wickgen for losses to the extent caused by Wickgen's own unlawful conduct or where such indemnification is prohibited by applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 18 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              18. Privacy
            </h2>
            <p className="mb-2">
              Use of FITGENCORE may involve the processing of personal information.
            </p>
            <p className="mb-2">
              Our handling of personal information is described in the applicable{" "}
              <Link
                to="/privacy-policy"
                className="text-white font-semibold underline hover:text-zinc-200"
              >
                FITGENCORE Privacy Policy
              </Link>
              .
            </p>
            <p className="mb-2">
              Business customers may have additional responsibilities relating to personal information they collect, control, or submit through FITGENCORE.
            </p>
            <p>
              Where additional data-processing terms or agreements apply, those terms form part of the relevant contractual relationship.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 19 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              19. Changes to These Terms
            </h2>
            <p className="mb-2">We may update these Terms from time to time to reflect changes to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>FITGENCORE services</li>
              <li>Technologies</li>
              <li>Business operations</li>
              <li>Security requirements</li>
              <li>Commercial practices</li>
              <li>Legal or regulatory requirements</li>
            </ul>
            <p className="mb-2">
              When these Terms are updated, the revised Effective Date will be displayed at the top.
            </p>
            <p className="mb-2">
              Where required by applicable law or an applicable agreement, we may provide additional notice of material changes.
            </p>
            <p>
              Continued use of FITGENCORE after revised Terms become effective may constitute acceptance of those Terms to the extent permitted by applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 20 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              20. Governing Law
            </h2>
            <p className="mb-2">
              These Terms are governed by and interpreted in accordance with the laws of <strong>Sri Lanka</strong>, without regard to conflict-of-law principles, except where mandatory applicable law requires otherwise.
            </p>
            <p>
              Nothing in these Terms prevents either party from exercising rights or remedies available under applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 21 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              21. Severability
            </h2>
            <p className="mb-2">
              If any provision of these Terms is determined to be invalid, unlawful, or unenforceable, that provision will be interpreted or limited to the minimum extent necessary where legally permissible.
            </p>
            <p>
              The remaining provisions will continue in effect to the extent permitted by applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 22 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              22. Entire Agreement and Additional Terms
            </h2>
            <p className="mb-2">These Terms form part of the agreement governing use of FITGENCORE.</p>
            <p className="mb-2">Additional terms may apply through:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Quotations</li>
              <li>Proposals</li>
              <li>Orders</li>
              <li>Subscription agreements</li>
              <li>Service agreements</li>
              <li>Installation agreements</li>
              <li>Data-processing agreements</li>
              <li>Written commercial arrangements</li>
            </ul>
            <p>
              Where specific written terms have been agreed between Wickgen and a customer for a particular service, those specific terms may govern that service to the extent they conflict with these general Terms.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 23 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              23. Contact Us
            </h2>
            <p className="mb-4">
              For questions regarding these Terms of Service, please contact:
            </p>
            <div className="rounded-2xl border border-white/[0.12] bg-gradient-to-b from-zinc-900/80 via-zinc-950/95 to-black p-6 space-y-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
              <p className="font-bold text-white">
                <a
                  href="https://wickgen.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Wickgen (Private) Limited
                </a>
              </p>
              <p className="font-bold text-white">FITGENCORE</p>
              <p className="text-zinc-300">
                Address: No: 63/A Devi Road, Kandy, Sri Lanka.
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:fitgencore@gmail.com"
                  className="text-white font-semibold hover:underline"
                >
                  fitgencore@gmail.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+94777344299"
                  className="text-white font-semibold hover:underline"
                >
                  +94 777 344 299
                </a>
              </p>
              <p className="pt-1 text-xs text-zinc-400">
                You can also review our{" "}
                <Link
                  to="/privacy-policy"
                  className="text-white underline hover:text-zinc-200"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <hr className="border-zinc-900" />

          <div className="pt-4 text-xs text-zinc-400 space-y-1">
            <p>© 2026 <strong>Wickgen (Private) Limited. All rights reserved.</strong></p>
            <p className="font-semibold text-white">FITGENCORE is a brand of Wickgen (Private) Limited.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
