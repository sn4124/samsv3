export type LegalBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] };

export const privacyBlocks: LegalBlock[] = [
  {
    "type": "h2",
    "text": "1. Introduction"
  },
  {
    "type": "p",
    "text": "This Privacy Policy describes how THE SMILE LAB LIMITED (\"Company,\" \"we,\" \"us,\" or \"our\") collects, uses, processes, and protects information in connection with our mobile application (\"App\")."
  },
  {
    "type": "p",
    "text": "We are committed to respecting user privacy and maintaining transparency about our data practices."
  },
  {
    "type": "p",
    "text": "Company Information:"
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED"
  },
  {
    "type": "p",
    "text": "156 Barrett Road, Whalers Gate"
  },
  {
    "type": "p",
    "text": "New Plymouth, 4310"
  },
  {
    "type": "p",
    "text": "New Zealand"
  },
  {
    "type": "p",
    "text": "Contact Email: labi@smilelabs.store"
  },
  {
    "type": "h3",
    "text": "Samsung Brand Authorization"
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED has entered into a Brand and Trademark Use Authorization Agreement with Samsung Electronics Co., Ltd., dated November 2, 2026, authorizing the use of the Samsung name and related trademarks in connection with the App, its functionality, promotional materials, and distribution through the Apple App Store."
  },
  {
    "type": "p",
    "text": "Samsung and related trademarks remain the property of Samsung Electronics Co., Ltd. or their respective owners."
  },
  {
    "type": "p",
    "text": "The App is independently developed, operated, and distributed by THE SMILE LAB LIMITED under the granted brand authorization."
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED is responsible for the App's operation, customer support, and personal data processing practices described in this Privacy Policy."
  },
  {
    "type": "p",
    "text": "The trademark authorization does not, by itself, establish Samsung Electronics Co., Ltd. as a data controller, data processor, or recipient of personal information collected through the App."
  },
  {
    "type": "p",
    "text": "By using the App, you acknowledge the data practices described in this Privacy Policy."
  },
  {
    "type": "h2",
    "text": "2. Information We Collect and Process"
  },
  {
    "type": "p",
    "text": "The App provides remote control functionality for compatible Samsung televisions, including device discovery, remote commands, navigation, media casting, and related features."
  },
  {
    "type": "p",
    "text": "The App does not operate a proprietary cloud backend for storing user-generated media or remote-control content."
  },
  {
    "type": "p",
    "text": "However, certain information may be processed locally or collected by third-party services necessary for subscription management and application functionality."
  },
  {
    "type": "h3",
    "text": "2.1. Device and Technical Information"
  },
  {
    "type": "p",
    "text": "When you use the App, certain technical information may be processed, including:"
  },
  {
    "type": "ul",
    "items": [
      "Device identifiers and application-specific identifiers.",
      "Device model and operating system version.",
      "Application version and device platform.",
      "IP address and general network information.",
      "Device language, region, and time zone.",
      "Application activity and subscription-related events."
    ]
  },
  {
    "type": "p",
    "text": "Some of this information may be collected automatically through Apphud, our subscription management and analytics provider."
  },
  {
    "type": "p",
    "text": "We use this information to maintain application functionality, manage subscriptions, verify purchases, prevent unauthorized transactions, and understand subscription-related activity."
  },
  {
    "type": "h3",
    "text": "2.2. Local Network Information"
  },
  {
    "type": "p",
    "text": "The App requests permission to access your local network to discover and communicate with compatible televisions."
  },
  {
    "type": "p",
    "text": "This functionality may involve processing:"
  },
  {
    "type": "ul",
    "items": [
      "Local network addresses.",
      "Information necessary to identify available televisions.",
      "Device connection details.",
      "Network communication required to send remote-control commands."
    ]
  },
  {
    "type": "p",
    "text": "The App uses local network discovery and multicast networking to establish communication with supported devices."
  },
  {
    "type": "p",
    "text": "This information is processed as necessary to provide remote-control functionality."
  },
  {
    "type": "h3",
    "text": "2.3. Photos and Videos"
  },
  {
    "type": "p",
    "text": "The App may request access to selected photos and videos when you choose to use supported media features."
  },
  {
    "type": "p",
    "text": "Depending on the functionality you select, the App may:"
  },
  {
    "type": "ul",
    "items": [
      "Access photos or videos you explicitly select.",
      "Process selected media for playback or casting.",
      "Capture photos or videos using your device's camera.",
      "Save supported media to your device's photo library."
    ]
  },
  {
    "type": "p",
    "text": "We do not operate a proprietary cloud backend for collecting or storing your personal photos and videos."
  },
  {
    "type": "p",
    "text": "Media processing associated with television connectivity may involve communication between your device and compatible equipment on your local network."
  },
  {
    "type": "h3",
    "text": "2.4. Camera and Microphone"
  },
  {
    "type": "p",
    "text": "The App may request access to your camera and microphone when you choose to use features that require these permissions."
  },
  {
    "type": "p",
    "text": "Camera access may be used to capture photos or videos for supported media functionality."
  },
  {
    "type": "p",
    "text": "Microphone access may be used to record audio associated with video capture or to support available voice-related features."
  },
  {
    "type": "p",
    "text": "Certain voice-processing functionality may depend on your operating system or connected television."
  },
  {
    "type": "p",
    "text": "The App does not use a proprietary AI service to process or generate user content."
  },
  {
    "type": "p",
    "text": "Access to your camera and microphone is subject to the permissions and privacy controls provided by your device's operating system."
  },
  {
    "type": "h3",
    "text": "2.5. Subscription and Purchase Information"
  },
  {
    "type": "p",
    "text": "The App offers subscription-based access to certain features."
  },
  {
    "type": "p",
    "text": "Purchases are processed through Apple's In-App Purchase system."
  },
  {
    "type": "p",
    "text": "We use Apphud to manage subscription status, validate purchases, restore eligible purchases, and analyze subscription-related activity."
  },
  {
    "type": "p",
    "text": "Information processed in connection with subscriptions may include:"
  },
  {
    "type": "ul",
    "items": [
      "Subscription status and purchase history.",
      "Purchase and renewal events.",
      "Transaction-related identifiers.",
      "Subscription expiration and cancellation status.",
      "Application-specific user identifiers.",
      "Device and technical information associated with subscription management.",
      "Subscription-related application interactions."
    ]
  },
  {
    "type": "p",
    "text": "We do not directly collect or store your payment card number, security code, or other complete payment credentials."
  },
  {
    "type": "p",
    "text": "Payment processing is handled by Apple."
  },
  {
    "type": "h3",
    "text": "2.6. Customer Support Information"
  },
  {
    "type": "p",
    "text": "If you contact us for support, we may receive your email address and any information you voluntarily provide in your communication."
  },
  {
    "type": "p",
    "text": "We use this information to respond to requests, investigate reported problems, and provide assistance."
  },
  {
    "type": "p",
    "text": "Please avoid including unnecessary sensitive personal information in support requests."
  },
  {
    "type": "h2",
    "text": "3. How We Use Information"
  },
  {
    "type": "p",
    "text": "We process information for legitimate purposes related to the operation and maintenance of the App, including:"
  },
  {
    "type": "ul",
    "items": [
      "Providing remote-control and device connectivity features.",
      "Establishing communication with compatible televisions.",
      "Processing user-selected media functionality.",
      "Managing and validating subscriptions.",
      "Restoring purchases.",
      "Providing customer support.",
      "Maintaining security and preventing fraudulent activity.",
      "Analyzing subscription performance and related application activity.",
      "Complying with applicable legal obligations."
    ]
  },
  {
    "type": "p",
    "text": "Where required by applicable law, we rely on appropriate legal grounds, including performance of a contract, legitimate interests, compliance with legal obligations, or user consent."
  },
  {
    "type": "h2",
    "text": "4. Third-Party Services"
  },
  {
    "type": "p",
    "text": "The App uses certain third-party services to provide its functionality."
  },
  {
    "type": "h3",
    "text": "Apple"
  },
  {
    "type": "p",
    "text": "Apple processes purchases and manages subscriptions through the App Store."
  },
  {
    "type": "p",
    "text": "Apple's handling of personal information is governed by its own privacy policies and applicable service terms."
  },
  {
    "type": "h3",
    "text": "Apphud"
  },
  {
    "type": "p",
    "text": "Apphud provides subscription management, purchase validation, and subscription analytics."
  },
  {
    "type": "p",
    "text": "Apphud may process purchase history, application identifiers, device information, IP addresses, and subscription-related usage information."
  },
  {
    "type": "p",
    "text": "Apphud processes this information in accordance with its applicable privacy and data-processing practices."
  },
  {
    "type": "p",
    "text": "We do not integrate a separate Firebase Analytics or Firebase Crashlytics service."
  },
  {
    "type": "h3",
    "text": "Samsung Electronics"
  },
  {
    "type": "p",
    "text": "The App supports compatible Samsung televisions and uses authorized Samsung branding under the Brand and Trademark Use Authorization Agreement."
  },
  {
    "type": "p",
    "text": "The agreement permits specified uses of Samsung's intellectual property in connection with the App."
  },
  {
    "type": "p",
    "text": "The existence of this authorization does not itself involve transferring users' personal information to Samsung Electronics Co., Ltd."
  },
  {
    "type": "p",
    "text": "Communication with compatible televisions may involve the exchange of technical information and remote-control commands necessary for device connectivity and operation."
  },
  {
    "type": "h2",
    "text": "5. Data Storage and Retention"
  },
  {
    "type": "p",
    "text": "The App does not operate a proprietary cloud backend for storing user photos, videos, or remote-control content."
  },
  {
    "type": "p",
    "text": "Information necessary for local functionality may be processed or retained on your device in accordance with the App's functionality and operating system settings."
  },
  {
    "type": "p",
    "text": "Subscription-related information is processed and retained by Apphud as necessary to provide its services, subject to applicable retention requirements."
  },
  {
    "type": "p",
    "text": "Customer support communications may be retained for as long as reasonably necessary to resolve requests, maintain relevant records, or comply with applicable legal obligations."
  },
  {
    "type": "p",
    "text": "We seek to retain personal information only for as long as necessary for the purposes described in this Privacy Policy or as otherwise required by law."
  },
  {
    "type": "h2",
    "text": "6. Data Sharing"
  },
  {
    "type": "p",
    "text": "We may share or make information available to third parties only as necessary for the purposes described in this Privacy Policy, including:"
  },
  {
    "type": "ul",
    "items": [
      "Apple, for payment and subscription processing.",
      "Apphud, for subscription management and analytics.",
      "Compatible televisions and connected equipment, for user-initiated device communication.",
      "Relevant authorities, where disclosure is required by applicable law."
    ]
  },
  {
    "type": "p",
    "text": "We do not sell personal information to data brokers."
  },
  {
    "type": "p",
    "text": "We do not use a proprietary AI backend to process user prompts, photos, or videos."
  },
  {
    "type": "p",
    "text": "The Samsung trademark authorization does not constitute a separate basis for sharing personal information with Samsung Electronics Co., Ltd."
  },
  {
    "type": "h2",
    "text": "7. International Data Processing"
  },
  {
    "type": "p",
    "text": "Certain third-party service providers may process information in countries other than your country of residence."
  },
  {
    "type": "p",
    "text": "Where applicable, we seek to ensure that international processing is conducted in accordance with relevant data protection requirements."
  },
  {
    "type": "h2",
    "text": "8. Data Security"
  },
  {
    "type": "p",
    "text": "We take reasonable technical and organizational measures designed to protect information processed in connection with the App."
  },
  {
    "type": "p",
    "text": "However, no electronic transmission or storage system can be guaranteed to be completely secure."
  },
  {
    "type": "p",
    "text": "Users should also take appropriate precautions to protect their devices and local networks."
  },
  {
    "type": "h2",
    "text": "9. Your Privacy Rights"
  },
  {
    "type": "p",
    "text": "Depending on your country or region, you may have rights relating to your personal information, including the right to:"
  },
  {
    "type": "ul",
    "items": [
      "Request access to personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of eligible personal information.",
      "Object to or restrict certain processing.",
      "Withdraw consent where processing is based on consent.",
      "Request information about the handling of your personal data."
    ]
  },
  {
    "type": "p",
    "text": "To exercise applicable rights, contact us at:"
  },
  {
    "type": "p",
    "text": "labi@smilelabs.store"
  },
  {
    "type": "p",
    "text": "We will review and respond to requests in accordance with applicable law."
  },
  {
    "type": "p",
    "text": "Please note that certain subscription or transaction records may need to be retained by Apple, Apphud, or other parties to comply with legal, financial, or contractual obligations."
  },
  {
    "type": "h2",
    "text": "10. Children's Privacy"
  },
  {
    "type": "p",
    "text": "The App is intended to provide general television remote-control functionality."
  },
  {
    "type": "p",
    "text": "We do not knowingly solicit personal information from children."
  },
  {
    "type": "p",
    "text": "Where applicable law requires parental authorization for particular data-processing activities, the relevant requirements must be satisfied."
  },
  {
    "type": "p",
    "text": "If you believe that personal information relating to a child has been processed inappropriately, please contact us."
  },
  {
    "type": "h2",
    "text": "11. Changes to This Privacy Policy"
  },
  {
    "type": "p",
    "text": "We may update this Privacy Policy to reflect changes in application functionality, service providers, legal requirements, or data-processing practices."
  },
  {
    "type": "p",
    "text": "The updated version will be made available through the App or an associated distribution channel."
  },
  {
    "type": "p",
    "text": "The \"Last Updated\" date will indicate when the most recent revision was published."
  },
  {
    "type": "h2",
    "text": "12. Contact Us"
  },
  {
    "type": "p",
    "text": "For questions about this Privacy Policy or requests concerning personal information, contact:"
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED"
  },
  {
    "type": "p",
    "text": "156 Barrett Road, Whalers Gate"
  },
  {
    "type": "p",
    "text": "New Plymouth, 4310"
  },
  {
    "type": "p",
    "text": "New Zealand"
  },
  {
    "type": "p",
    "text": "Email: labi@smilelabs.store"
  }
];

export const termsBlocks: LegalBlock[] = [
  {
    "type": "h2",
    "text": "1. Introduction"
  },
  {
    "type": "p",
    "text": "These Terms of Use (\"Terms\") govern your access to and use of the mobile application (\"App\") developed and distributed by THE SMILE LAB LIMITED (\"Company,\" \"we,\" \"us,\" or \"our\")."
  },
  {
    "type": "p",
    "text": "Company Information:"
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED"
  },
  {
    "type": "p",
    "text": "156 Barrett Road, Whalers Gate"
  },
  {
    "type": "p",
    "text": "New Plymouth, 4310"
  },
  {
    "type": "p",
    "text": "New Zealand"
  },
  {
    "type": "p",
    "text": "Support Email: labi@smilelabs.store"
  },
  {
    "type": "p",
    "text": "By downloading, accessing, or using the App, you agree to comply with these Terms."
  },
  {
    "type": "p",
    "text": "If you do not agree with these Terms, you should discontinue use of the App."
  },
  {
    "type": "h2",
    "text": "2. Description of Services"
  },
  {
    "type": "p",
    "text": "The App provides remote-control functionality for compatible Samsung televisions."
  },
  {
    "type": "p",
    "text": "Available features may include:"
  },
  {
    "type": "ul",
    "items": [
      "Television discovery and connection.",
      "Power, volume, and channel controls.",
      "Navigation and application controls.",
      "Touchpad and keyboard functionality.",
      "Voice-related controls.",
      "Home screen widgets.",
      "Supported media casting functionality."
    ]
  },
  {
    "type": "p",
    "text": "The availability and operation of individual features may depend on the television model, software version, network configuration, device compatibility, and operating system permissions."
  },
  {
    "type": "p",
    "text": "We do not guarantee that every feature will be available on every television."
  },
  {
    "type": "h2",
    "text": "3. License to Use the App"
  },
  {
    "type": "p",
    "text": "Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the App on Apple devices that you own or control, in accordance with the Apple App Store terms."
  },
  {
    "type": "p",
    "text": "The App is licensed, not sold."
  },
  {
    "type": "p",
    "text": "You may not reproduce, redistribute, modify, reverse engineer, or commercially exploit the App except as expressly permitted by applicable law or with our prior written authorization."
  },
  {
    "type": "h2",
    "text": "4. Device Connectivity and Permissions"
  },
  {
    "type": "p",
    "text": "The App may require access to your local network and other device features to provide its functionality."
  },
  {
    "type": "p",
    "text": "Depending on the features you use, the App may request access to:"
  },
  {
    "type": "ul",
    "items": [
      "Local Network.",
      "Photos.",
      "Camera.",
      "Microphone."
    ]
  },
  {
    "type": "p",
    "text": "Certain network discovery operations may use multicast networking."
  },
  {
    "type": "p",
    "text": "You are responsible for ensuring that your device and television are connected to an appropriate network and that you have permission to control the connected equipment."
  },
  {
    "type": "p",
    "text": "Some features may be unavailable if required permissions are denied."
  },
  {
    "type": "h2",
    "text": "5. Subscriptions and In-App Purchases"
  },
  {
    "type": "p",
    "text": "Certain features of the App may require a paid subscription."
  },
  {
    "type": "p",
    "text": "Subscriptions are purchased through Apple's In-App Purchase system."
  },
  {
    "type": "p",
    "text": "Apphud is used to manage subscription access, purchase validation, and subscription-related functionality."
  },
  {
    "type": "h3",
    "text": "Subscription Terms"
  },
  {
    "type": "p",
    "text": "Available subscription plans and prices are displayed in the App before purchase."
  },
  {
    "type": "p",
    "text": "Subscription durations depend on the plan selected."
  },
  {
    "type": "p",
    "text": "Payment is charged through your Apple Account."
  },
  {
    "type": "p",
    "text": "Auto-renewable subscriptions renew automatically unless canceled before the renewal date."
  },
  {
    "type": "p",
    "text": "Renewal charges are processed in accordance with Apple's applicable subscription terms."
  },
  {
    "type": "p",
    "text": "Subscription access remains subject to the purchased plan and its validity period."
  },
  {
    "type": "h3",
    "text": "Free Trials"
  },
  {
    "type": "p",
    "text": "If a free trial is offered, its duration and applicable conditions will be displayed before the purchase is confirmed."
  },
  {
    "type": "p",
    "text": "Unless canceled before the trial ends, the subscription may automatically convert to a paid subscription at the displayed price."
  },
  {
    "type": "h3",
    "text": "Subscription Cancellation"
  },
  {
    "type": "p",
    "text": "You may manage or cancel your subscription through your Apple Account subscription settings."
  },
  {
    "type": "p",
    "text": "Uninstalling the App does not automatically cancel an active subscription."
  },
  {
    "type": "p",
    "text": "Cancellation generally prevents future automatic renewals and does not automatically terminate access for an already paid subscription period."
  },
  {
    "type": "h3",
    "text": "Refunds"
  },
  {
    "type": "p",
    "text": "Purchases and refund requests are handled through Apple, subject to Apple's applicable policies and mandatory consumer protection laws."
  },
  {
    "type": "p",
    "text": "Nothing in these Terms limits refund or other consumer rights that cannot legally be excluded."
  },
  {
    "type": "h2",
    "text": "6. Acceptable Use"
  },
  {
    "type": "p",
    "text": "You agree to use the App only for lawful purposes."
  },
  {
    "type": "p",
    "text": "You must not:"
  },
  {
    "type": "ul",
    "items": [
      "Use the App to access or control equipment without authorization.",
      "Interfere with the operation or security of connected devices.",
      "Attempt to bypass application security features.",
      "Distribute malicious software through the App.",
      "Use the App in a manner that infringes the rights of others.",
      "Engage in activities that violate applicable laws or regulations."
    ]
  },
  {
    "type": "p",
    "text": "We may restrict access to the App where reasonably necessary to address serious violations of these Terms or applicable legal requirements."
  },
  {
    "type": "h2",
    "text": "7. Intellectual Property and Samsung Brand Authorization"
  },
  {
    "type": "p",
    "text": "The App is developed, operated, and distributed by THE SMILE LAB LIMITED."
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED has entered into a Brand and Trademark Use Authorization Agreement with Samsung Electronics Co., Ltd., dated November 2, 2026, authorizing the use of the Samsung name and related trademarks in connection with the App and its distribution through the Apple App Store."
  },
  {
    "type": "p",
    "text": "Under this agreement, the Company is authorized to use the Samsung brand and related trademarks within the scope of the granted permissions, including:"
  },
  {
    "type": "ul",
    "items": [
      "References to Samsung in the App's name and identification.",
      "Use of Samsung trademarks in App Store descriptions, metadata, and promotional materials.",
      "Display of authorized brand references within the App's interface.",
      "Use of authorized branding in App Store screenshots and marketing materials.",
      "Commercial distribution of the App through the Apple App Store, including subscription-based functionality."
    ]
  },
  {
    "type": "p",
    "text": "All Samsung names, trademarks, logos, and related intellectual property remain the exclusive property of Samsung Electronics Co., Ltd. or their respective rights holders."
  },
  {
    "type": "p",
    "text": "The authorization agreement grants permission to use the relevant trademarks for the specified purposes and does not transfer ownership of those trademarks to THE SMILE LAB LIMITED."
  },
  {
    "type": "p",
    "text": "The App's original software, design, interface, and proprietary content remain the intellectual property of THE SMILE LAB LIMITED or its respective licensors."
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED is responsible for the development, operation, maintenance, customer support, and distribution of the App. The brand authorization does not, by itself, establish that Samsung Electronics Co., Ltd. is the developer, publisher, or provider of customer support for the App."
  },
  {
    "type": "h2",
    "text": "8. Third-Party Services"
  },
  {
    "type": "p",
    "text": "The App may rely on third-party technologies or services, including:"
  },
  {
    "type": "ul",
    "items": [
      "Apple App Store and In-App Purchase services.",
      "Apphud subscription management services.",
      "Supported television connectivity and communication technologies."
    ]
  },
  {
    "type": "p",
    "text": "The availability of third-party services may affect certain App features."
  },
  {
    "type": "p",
    "text": "Your use of third-party platforms or services may also be subject to their respective terms and policies."
  },
  {
    "type": "h2",
    "text": "9. Availability and Compatibility"
  },
  {
    "type": "p",
    "text": "We make reasonable efforts to maintain the functionality and availability of the App."
  },
  {
    "type": "p",
    "text": "However, we cannot guarantee uninterrupted operation or compatibility with every television, network, or software version."
  },
  {
    "type": "p",
    "text": "Certain features may be affected by:"
  },
  {
    "type": "ul",
    "items": [
      "Television firmware updates.",
      "Changes to network configurations.",
      "Operating system updates.",
      "Device compatibility limitations.",
      "Changes to third-party technologies."
    ]
  },
  {
    "type": "p",
    "text": "We may update or modify the App to maintain compatibility, improve performance, or address technical and security requirements."
  },
  {
    "type": "h2",
    "text": "10. Disclaimer of Warranties"
  },
  {
    "type": "p",
    "text": "To the maximum extent permitted by applicable law, the App is provided on an \"as available\" basis."
  },
  {
    "type": "p",
    "text": "We do not guarantee that the App will operate without interruption, errors, or compatibility limitations."
  },
  {
    "type": "p",
    "text": "Nothing in these Terms excludes or limits warranties, guarantees, or other protections that cannot be excluded under applicable consumer protection laws."
  },
  {
    "type": "h2",
    "text": "11. Limitation of Liability"
  },
  {
    "type": "p",
    "text": "To the extent permitted by applicable law, the Company will not be responsible for indirect or consequential losses arising from circumstances beyond its reasonable control."
  },
  {
    "type": "p",
    "text": "We are not responsible for failures caused solely by incompatible equipment, unsupported television functionality, network interruptions, or unauthorized use of connected devices."
  },
  {
    "type": "p",
    "text": "Nothing in these Terms excludes or restricts liability where doing so would be prohibited by law."
  },
  {
    "type": "h2",
    "text": "12. Privacy"
  },
  {
    "type": "p",
    "text": "Your use of the App is subject to our Privacy Policy, which explains how information is collected, used, and processed."
  },
  {
    "type": "p",
    "text": "The Privacy Policy is available through the App or its associated App Store information."
  },
  {
    "type": "h2",
    "text": "13. Changes to the App and These Terms"
  },
  {
    "type": "p",
    "text": "We may update the App or revise these Terms to reflect changes in functionality, subscription services, applicable laws, or operational requirements."
  },
  {
    "type": "p",
    "text": "Material changes will be communicated where required by applicable law."
  },
  {
    "type": "p",
    "text": "The updated Terms will indicate the date of the most recent revision."
  },
  {
    "type": "h2",
    "text": "14. Termination"
  },
  {
    "type": "p",
    "text": "You may stop using the App at any time by uninstalling it."
  },
  {
    "type": "p",
    "text": "If you have an active subscription, you must manage or cancel it separately through your Apple Account to prevent future renewal charges."
  },
  {
    "type": "p",
    "text": "We may suspend or terminate access where reasonably necessary due to serious violations of these Terms, security concerns, or legal obligations."
  },
  {
    "type": "p",
    "text": "Termination does not affect rights or obligations that have already arisen, including applicable consumer rights."
  },
  {
    "type": "h2",
    "text": "15. Governing Law"
  },
  {
    "type": "p",
    "text": "These Terms are governed by the laws of New Zealand, except where mandatory consumer protection or other applicable laws require otherwise."
  },
  {
    "type": "p",
    "text": "Nothing in these Terms deprives consumers of protections available under the mandatory laws of their country or region of residence."
  },
  {
    "type": "h2",
    "text": "16. Apple App Store Terms"
  },
  {
    "type": "p",
    "text": "These Terms are between you and THE SMILE LAB LIMITED, not Apple."
  },
  {
    "type": "p",
    "text": "Apple is not responsible for the App or its content, except as required under applicable App Store terms or law."
  },
  {
    "type": "p",
    "text": "Apple and its subsidiaries are third-party beneficiaries of these Terms to the extent provided under the applicable Apple licensing requirements."
  },
  {
    "type": "h2",
    "text": "17. Contact Information"
  },
  {
    "type": "p",
    "text": "For questions, technical support, or concerns regarding these Terms, contact:"
  },
  {
    "type": "p",
    "text": "THE SMILE LAB LIMITED"
  },
  {
    "type": "p",
    "text": "156 Barrett Road, Whalers Gate"
  },
  {
    "type": "p",
    "text": "New Plymouth, 4310"
  },
  {
    "type": "p",
    "text": "New Zealand"
  },
  {
    "type": "p",
    "text": "Email: labi@smilelabs.store"
  }
];
