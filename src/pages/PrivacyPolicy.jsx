import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";

export default function PrivacyPolicy() {
  return (
    <div className="bg-black text-white min-h-[85dvh] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28 relative overflow-hidden">
      <SEO
        title="Privacy Policy | FITGENCORE"
        description="Read the FITGENCORE Privacy Policy to learn how Wickgen (Private) Limited protects personal, member, mobile app, gym, and QR access check-in information."
        canonical="/privacy-policy"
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
          badge="LEGAL / PRIVACY"
          title="PRIVACY POLICY"
          subtitle="Effective Date: December 27, 2026"
          align="left"
          as="h1"
          className="mb-12"
        />

        <div className="font-sans text-sm text-zinc-300 leading-relaxed space-y-8 select-text">
          <p className="text-base text-zinc-100">
            FITGENCORE ("FITGENCORE," "we," "our," or "us") is a brand of <strong>Wickgen (Private) Limited</strong>.
          </p>
          <p>
            We are committed to protecting personal information and using it responsibly across our websites, applications, platforms, technologies, services, and fitness experiences.
          </p>
          <p>
            This Privacy Policy explains how Wickgen (Private) Limited may collect, use, process, store, disclose, and protect personal information when individuals interact with FITGENCORE.
          </p>
          <p>
            The information we process and the manner in which we process it may vary depending on the services used, the relationship between FITGENCORE and the individual or organization, and the technologies involved.
          </p>
          <p>
            By accessing or using FITGENCORE services, you acknowledge the data practices described in this Privacy Policy.
          </p>

          <hr className="border-zinc-900" />

          {/* Section 1 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              1. Information We May Collect
            </h2>
            <p className="mb-6">
              The information we collect depends on how you interact with FITGENCORE and the services you use.
            </p>

            <div className="space-y-6 pl-4 border-l border-zinc-800">
              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Personal and Account Information
                </h3>
                <p className="mb-2">We may collect information such as:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Full name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Date of birth or age, where applicable</li>
                  <li>Profile information</li>
                  <li>Profile photographs</li>
                  <li>Account information</li>
                  <li>Authentication information</li>
                  <li>Communication preferences</li>
                  <li>Other information voluntarily provided to us</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Fitness and Wellness Information
                </h3>
                <p className="mb-2">Where relevant to the services being provided, information may include:</p>
                <ul className="list-disc pl-5 space-y-1 mb-3">
                  <li>Fitness goals</li>
                  <li>Workout and training information</li>
                  <li>Body measurements</li>
                  <li>Height and weight</li>
                  <li>Fitness progress</li>
                  <li>Activity and performance information</li>
                  <li>Nutrition or diet information</li>
                  <li>Other fitness and wellness-related information</li>
                </ul>
                <p className="mb-2">
                  Certain fitness, health, wellness, physiological, or body-related information may receive additional protection under applicable law.
                </p>
                <p>
                  Where required, we will process such information subject to appropriate safeguards and any required lawful basis, authorization, or consent.
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Business and Professional Information
                </h3>
                <p className="mb-2">
                  When our services are used by gyms, fitness professionals, businesses, or other organizations, we may process information including:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Business information</li>
                  <li>Branch information</li>
                  <li>Staff and trainer information</li>
                  <li>Job roles and permissions</li>
                  <li>Membership information</li>
                  <li>Operational records</li>
                  <li>Billing information</li>
                  <li>Transaction records</li>
                  <li>Business performance information</li>
                  <li>Analytics and reports</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Membership and Activity Information
                </h3>
                <p className="mb-2">Depending on the services used, we may process information relating to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Memberships</li>
                  <li>Attendance</li>
                  <li>Check-ins</li>
                  <li>Access history</li>
                  <li>Training activities</li>
                  <li>Trainer assignments</li>
                  <li>Payments and transactions</li>
                  <li>Account activity</li>
                  <li>Service usage</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  QR Access and Check-In Information
                </h3>
                <p className="mb-2">
                  When using the FITGENCORE Mobile App together with the FITGENCORE QR Scanner Device or other connected smart-access technologies, information processed may include:
                </p>
                <ul className="list-disc pl-5 space-y-1 mb-3">
                  <li>Unique or dynamic member QR access pass tokens</li>
                  <li>Entry, check-in, and attendance timestamps</li>
                  <li>Membership verification status and access permissions</li>
                  <li>Authentication and QR scan events</li>
                  <li>FITGENCORE QR Scanner Device and terminal identifiers</li>
                  <li>Branch or entrance location records</li>
                </ul>
                <p className="mb-2">
                  The exact information processed depends on the hardware, branch configuration, customer requirements, and FITGENCORE services in use.
                </p>
                <p>
                  Access and check-in records are handled with appropriate security safeguards under WICKGUARD+ and subject to applicable legal requirements.
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Technical Information
                </h3>
                <p className="mb-2">When users interact with our digital services, we may automatically collect information including:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>IP address</li>
                  <li>Device type</li>
                  <li>Browser type</li>
                  <li>Operating system</li>
                  <li>Software or application version</li>
                  <li>Device identifiers</li>
                  <li>Login activity</li>
                  <li>Usage information</li>
                  <li>Diagnostic information</li>
                  <li>Crash and error logs</li>
                  <li>Security logs</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-2">
                  Location Information
                </h3>
                <p className="mb-2">
                  Certain features may use approximate or precise location information where reasonably necessary.
                </p>
                <p className="mb-2">
                  Where device permission is required, the appropriate permission may be requested through the user's device or application.
                </p>
                <p>
                  Users may generally manage location permissions through their device settings, although disabling certain permissions may prevent some functionality from operating correctly.
                </p>
              </div>
            </div>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 2 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              2. How We Use Information
            </h2>
            <p className="mb-3">We may process information where reasonably necessary to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Provide, operate, and maintain our services</li>
              <li>Create and manage accounts</li>
              <li>Authenticate users</li>
              <li>Personalize user experiences</li>
              <li>Support fitness and wellness functionality</li>
              <li>Manage memberships, attendance, and access</li>
              <li>Process and record transactions</li>
              <li>Generate reports, analytics, and insights</li>
              <li>Deliver notifications and service communications</li>
              <li>Provide customer and technical support</li>
              <li>Diagnose and resolve technical problems</li>
              <li>Detect fraud, abuse, or unauthorized activity</li>
              <li>Protect users, businesses, facilities, systems, and property</li>
              <li>Maintain system security and reliability</li>
              <li>Improve existing products and services</li>
              <li>Develop new technologies, services, and experiences</li>
              <li>Fulfil contractual obligations</li>
              <li>Establish, exercise, or defend legal rights</li>
              <li>Comply with applicable legal and regulatory obligations</li>
            </ul>
            <p className="mb-2">
              We seek to process personal information only for specified, legitimate, and lawful purposes.
            </p>
            <p>
              Where consent is required under applicable law, appropriate consent mechanisms may be provided.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 3 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              3. Business Customers and Data Responsibilities
            </h2>
            <p className="mb-3">
              Businesses and organizations using FITGENCORE may collect, upload, manage, access, or otherwise process personal information relating to their members, employees, trainers, customers, visitors, or other individuals.
            </p>
            <p className="mb-3">
              Depending on the circumstances, the relevant business or organization may determine the purposes and means of processing that information, while Wickgen (Private) Limited may process information in connection with providing FITGENCORE services.
            </p>
            <p className="mb-2">Businesses using FITGENCORE are responsible, where applicable, for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Collecting personal information lawfully</li>
              <li>Providing required privacy notices</li>
              <li>Establishing an appropriate lawful basis for processing</li>
              <li>Obtaining required permissions or consent</li>
              <li>Ensuring information entered into FITGENCORE is lawful and appropriate</li>
              <li>Maintaining reasonably accurate information</li>
              <li>Managing staff and administrator access</li>
              <li>Protecting account credentials</li>
              <li>Configuring their systems responsibly</li>
              <li>Responding to applicable requests from individuals</li>
              <li>Complying with applicable privacy, employment, access-control, surveillance, and data-protection requirements</li>
            </ul>
            <p className="mb-2">
              A business customer must not use FITGENCORE to collect, store, monitor, access, disclose, or otherwise process personal information unlawfully.
            </p>
            <p className="mb-2">
              Wickgen (Private) Limited is not responsible for determining the legality of personal information independently collected or submitted by a customer where that responsibility belongs to the customer under applicable law.
            </p>
            <p>
              Nothing in this section limits any obligation imposed directly upon Wickgen (Private) Limited by applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 4 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              4. User and Account Responsibilities
            </h2>
            <p className="mb-2">
              Users are responsible for maintaining the confidentiality and security of their account credentials.
            </p>
            <p className="mb-2">Users must not:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Share credentials with unauthorized persons</li>
              <li>Attempt to access another person's account without authorization</li>
              <li>Upload information they are not legally authorized to provide</li>
              <li>Use FITGENCORE to unlawfully monitor or track another individual</li>
              <li>Circumvent security or access controls</li>
              <li>Misuse personal information accessible through FITGENCORE</li>
              <li>Use our services for fraudulent, abusive, unlawful, or unauthorized purposes</li>
            </ul>
            <p className="mb-2">
              Users and administrators are responsible for activities conducted through their accounts to the extent permitted by applicable law.
            </p>
            <p>
              If a user believes their account credentials have been compromised or unauthorized access has occurred, they should notify us as soon as reasonably possible.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 5 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              5. How We Share Information
            </h2>
            <p className="text-white font-semibold mb-3">
              FITGENCORE does not sell personal information.
            </p>
            <p className="mb-2">We may disclose or make information available where reasonably necessary to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Technology and infrastructure providers</li>
              <li>Cloud service providers</li>
              <li>Payment processors</li>
              <li>Communication and notification providers</li>
              <li>Analytics providers</li>
              <li>Security providers</li>
              <li>Hardware and technology integration providers</li>
              <li>Professional advisers</li>
              <li>Businesses or organizations responsible for the relevant account or service</li>
              <li>Authorities where disclosure is required or permitted by applicable law</li>
            </ul>
            <p className="mb-2">Information may also be disclosed where reasonably necessary to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Investigate fraud or misuse</li>
              <li>Protect our systems and services</li>
              <li>Protect the safety or rights of users or others</li>
              <li>Establish, exercise, or defend legal claims</li>
              <li>Comply with court orders or lawful governmental requests</li>
              <li>Facilitate a merger, acquisition, restructuring, financing, sale, or transfer of all or part of our business, subject to applicable legal requirements</li>
            </ul>
            <p className="mb-2">
              Information may also be shared with the individual's authorization or consent where appropriate.
            </p>
            <p>
              Where third-party service providers process information on our behalf, we seek to use providers subject to appropriate contractual, privacy, and security requirements.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 6 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              6. Third-Party Services and Technologies
            </h2>
            <p className="mb-3">
              FITGENCORE may rely on or integrate with third-party services, technologies, hardware, infrastructure, software, or platforms.
            </p>
            <p className="mb-2">These may include:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Cloud infrastructure</li>
              <li>Payment services</li>
              <li>Authentication services</li>
              <li>Communication services</li>
              <li>Analytics</li>
              <li>Security technologies</li>
              <li>Hardware</li>
              <li>Access-control technologies</li>
              <li>Other external integrations</li>
            </ul>
            <p className="mb-2">
              Some third parties may independently determine how they process information and may therefore operate under their own privacy policies and contractual terms.
            </p>
            <p className="mb-2">
              To the extent permitted by applicable law, Wickgen (Private) Limited is not responsible for the independent privacy, security, availability, content, or data-processing practices of third parties that are outside our reasonable control.
            </p>
            <p className="mb-2">
              The inclusion or integration of a third-party service does not necessarily mean Wickgen (Private) Limited controls that provider's operations or data-processing practices.
            </p>
            <p>
              Users and business customers should review relevant third-party privacy policies where appropriate.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 7 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              7. Data Security
            </h2>
            <p className="mb-2">
              We use reasonable technical and organizational measures designed to protect personal information against:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Unauthorized access</li>
              <li>Unauthorized disclosure</li>
              <li>Accidental loss</li>
              <li>Misuse</li>
              <li>Alteration</li>
              <li>Destruction</li>
              <li>Account compromise</li>
            </ul>
            <p className="mb-2">Depending on the relevant service and risk, safeguards—including our WICKGUARD+ security layer—may include:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Authentication controls</li>
              <li>Role-based permissions</li>
              <li>Encryption in transit and at rest</li>
              <li>Dynamic QR pass validation</li>
              <li>Security logging</li>
              <li>Monitoring</li>
              <li>Secure cloud infrastructure</li>
              <li>Backups</li>
              <li>Access restrictions</li>
              <li>Other appropriate security measures</li>
            </ul>
            <p className="mb-2">
              However, no digital platform, network, hardware device, storage system, internet connection, or method of electronic transmission can guarantee absolute security.
            </p>
            <p className="mb-2">
              Wickgen (Private) Limited therefore does not warrant or represent that unauthorized access, cyberattacks, technical failures, data loss, or other security incidents can never occur.
            </p>
            <p>
              We continually seek to evaluate and improve our security practices as our technologies and services evolve.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 8 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              8. Security Incidents and Circumstances Outside Our Control
            </h2>
            <p className="mb-3">
              Where we become aware of a personal-data or security incident for which Wickgen (Private) Limited has responsibility, we will take reasonable steps appropriate to the circumstances and comply with applicable legal obligations.
            </p>
            <p className="mb-2">
              To the extent permitted by applicable law, Wickgen (Private) Limited will not be responsible for an incident to the extent it results solely from circumstances outside our reasonable control, including:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>A user's disclosure or misuse of account credentials</li>
              <li>Unauthorized credential sharing</li>
              <li>Customer-controlled configurations</li>
              <li>Unlawful information submitted by a customer</li>
              <li>Misuse by an authorized customer administrator or user</li>
              <li>Compromise of a user's own device or network</li>
              <li>Independent failures or acts of third-party systems or providers</li>
              <li>Circumstances that could not reasonably have been prevented through measures required of Wickgen (Private) Limited under applicable law</li>
            </ul>
            <p>
              Nothing in this Privacy Policy excludes or limits liability or responsibility that cannot lawfully be excluded or limited.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 9 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              9. Data Retention
            </h2>
            <p className="mb-2">
              We retain personal information only for as long as reasonably necessary for the purposes for which it was collected or as necessary to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Provide our services</li>
              <li>Maintain accounts</li>
              <li>Maintain operational and transaction records</li>
              <li>Fulfil contractual obligations</li>
              <li>Resolve disputes</li>
              <li>Prevent fraud and abuse</li>
              <li>Maintain security</li>
              <li>Establish or defend legal claims</li>
              <li>Comply with applicable legal and regulatory requirements</li>
            </ul>
            <p className="mb-2">
              Retention periods may differ depending on the type of information, service, contractual relationship, security requirements, and applicable law.
            </p>
            <p className="mb-2">
              When personal information is no longer reasonably required, we may securely delete, anonymize, aggregate, or otherwise dispose of it as appropriate.
            </p>
            <p>
              Certain information may be retained for a longer period where required or permitted by law, necessary for security or fraud prevention, or required for the establishment, exercise, or defence of legal claims.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 10 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              10. Privacy Rights
            </h2>
            <p className="mb-2">
              Individuals may have rights relating to their personal information under applicable law.
            </p>
            <p className="mb-2">Depending on the circumstances, these may include rights to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Request access to personal information</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Request erasure where applicable</li>
              <li>Withdraw consent where processing relies on consent</li>
              <li>Object to certain processing where applicable</li>
              <li>Request other information or exercise other rights provided by applicable law</li>
            </ul>
            <p className="mb-2">
              Requests may be subject to identity verification and applicable legal limitations or exceptions.
            </p>
            <p className="mb-2">
              Where Wickgen (Private) Limited processes information on behalf of a business or organization, a request may need to be handled by or in cooperation with that organization.
            </p>
            <p className="mb-2">
              We reserve the right to decline, restrict, or request clarification of a request where permitted by applicable law, including where we cannot reasonably verify the requester's identity or where a legal exception applies.
            </p>
            <p>
              Where applicable, individuals may also have the right to raise concerns with the relevant data-protection authority.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 11 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              11. Fitness and Wellness Information
            </h2>
            <p className="mb-2">
              FITGENCORE may provide information, tools, analytics, recommendations, or experiences relating to fitness, training, wellness, performance, or nutrition.
            </p>
            <p className="mb-2">
              Unless expressly stated otherwise, FITGENCORE is not providing medical diagnosis or treatment through such functionality.
            </p>
            <p className="mb-2">
              Fitness and wellness information may not be appropriate for every individual.
            </p>
            <p>
              Users are responsible for considering their personal circumstances and obtaining advice from an appropriately qualified healthcare or other professional where necessary.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 12 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              12. Children and Minors
            </h2>
            <p className="mb-2">
              Certain fitness services may be available to minors where appropriate and legally permitted.
            </p>
            <p className="mb-2">
              Where personal information relating to a child or minor is processed, appropriate authorization, parental or guardian involvement, consent, or another lawful basis will be used where required by applicable law.
            </p>
            <p className="mb-2">
              Business customers that submit information relating to minors are responsible for ensuring that they have the legal authority to do so where that responsibility rests with them.
            </p>
            <p>
              Services that are not intended for independent use by children should not be used without appropriate authorization or supervision.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 13 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              13. Cookies and Similar Technologies
            </h2>
            <p className="mb-2">
              Our websites and digital services may use cookies, local storage, analytics technologies, and similar mechanisms to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Maintain core site and app functionality</li>
              <li>Authenticate users</li>
              <li>Maintain sessions</li>
              <li>Remember preferences such as country and display settings</li>
              <li>Understand how services are used</li>
              <li>Measure performance</li>
              <li>Diagnose technical problems</li>
              <li>Improve user experience</li>
              <li>Maintain security</li>
            </ul>
            <p className="mb-2">
              Users may be able to control certain cookies through browser or device settings.
            </p>
            <p>
              Where required by applicable law, appropriate choices or consent mechanisms will be provided for relevant non-essential technologies.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 14 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              14. International Data Processing
            </h2>
            <p className="mb-2">
              Some service providers, infrastructure, technologies, or systems used by FITGENCORE may process or store information outside Sri Lanka.
            </p>
            <p className="mb-2">
              Where personal information is transferred or processed internationally, Wickgen (Private) Limited will seek to comply with applicable requirements governing cross-border processing and use appropriate safeguards where required.
            </p>
            <p>
              The location in which information is processed may vary depending on the service provider, infrastructure, customer configuration, and services being used.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 15 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              15. Changes to Services and Data Practices
            </h2>
            <p className="mb-2">
              FITGENCORE is continually evolving, and our technologies, services, features, infrastructure, and business operations may change over time.
            </p>
            <p className="mb-2">
              We may introduce, modify, replace, or discontinue technologies and functionality.
            </p>
            <p>
              Where such changes materially affect how personal information is processed, we may update this Privacy Policy or provide additional privacy information where appropriate or legally required.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 16 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              16. Changes to This Privacy Policy
            </h2>
            <p className="mb-2">We may modify this Privacy Policy from time to time to reflect:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Changes to our services</li>
              <li>New technologies</li>
              <li>Changes to our business</li>
              <li>Changes to our data practices</li>
              <li>Security requirements</li>
              <li>Regulatory guidance</li>
              <li>Changes in applicable law</li>
            </ul>
            <p className="mb-2">
              When this Privacy Policy is updated, the revised <strong>Effective Date</strong> will be displayed at the top of this page.
            </p>
            <p className="mb-2">
              Where required by applicable law, we may provide additional notice or obtain consent for material changes.
            </p>
            <p className="mb-2">
              Continued use of our services following an update does not override any consent or other legal requirement that may independently apply.
            </p>
            <p>
              Nothing in this Privacy Policy is intended to exclude, restrict, or limit any rights, obligations, responsibilities, or remedies that cannot lawfully be excluded or limited under applicable law.
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Section 17 */}
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight text-white mb-3">
              17. Contact Us
            </h2>
            <p className="mb-4">
              If you have questions, concerns, or requests relating to this Privacy Policy or the processing of personal information, please contact:
            </p>
            <div className="rounded-2xl border border-white/[0.12] bg-gradient-to-b from-zinc-900/80 via-zinc-950/95 to-black p-6 space-y-2 mb-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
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
                  to="/terms-of-service"
                  className="text-white underline hover:text-zinc-200"
                >
                  Terms of Service
                </Link>
                .
              </p>
            </div>
            <p>
              We may request information reasonably necessary to verify your identity or identify the relevant account, service, organization, or processing activity before responding to certain privacy requests.
            </p>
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
