import React, { useState } from "react";
import LandingPage from "../LandingPage";
import Footer from "../Footer/Footer";
import FooterContent from "../Footer/FooterContent";
import ExpandableSection from "./expandabletab";

const PrivacyPolicy = () => {
    const sections = [
        {
            title: "We use your Information",
            heading: "How do we use your information?",
            content: [
                <br />,
                "We may use the information we collect from you when you register, make a purchase, sign up for our newsletter, respond to a survey or marketing communication, surf the website, or use certain other site features in the following ways:",
                <br />,
                <br />,
                <br />,
                "To personalize user's experience and to allow us to deliver the type of content and product offerings in which you are most interested.",
                <br />,
                <br />,
                "To improve our website in order to better serve you.",
                <br />,
                <br />,
                "To allow us to better service you in responding to your customer service requests.To administer a contest, promotion, survey or other site feature.",
                <br />,
                <br />,
                "To quickly process your transactions.",
                <br />,
                <br />,
                "To ask for ratings and reviews of services or products.",
                <br />,
                <br />,
                "To follow up with them after correspondence (live chat, email or phone inquiries).",
            ],
        },
        {
            title: "Protect visitor Information",
            heading: "How do we protect visitor information?",
            content: [
                <br />,
                "Our website is scanned on a regular basis for security holes and known vulnerabilities in order to make your visit to our site as safe as possible.",
                <br />,
                <br />,

                "We use regular Malware Scanning.",
                <br />,
                <br />,
                "Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential.In addition, all sensitive / credit information you supply is encrypted via Secure Socket Layer(SSL) technology.",
                <br />,
                <br />,
                "We implement a variety of security measures when a user places an order to maintain the safety of your personal information.",
                <br />,
                <br />,
                "All transactions are processed through a gateway provider and are not stored or processed on our servers.",
            ],
        },
        {
            title: "Use cookies to",
            heading: "Do we use 'cookies'?",
            content: [
                "Yes. Cookies are small files that a site or its service provider transfers to your computer's hard drive through your Web browser (if you allow) that enables the site's or service provider's systems to recognize your browser and capture and remember certain information. For instance, we use cookies to help us remember and process the items in your shopping cart. They are also used to help us understand your preferences based on previous or current site activity, which enables us to provide you with improved services. We also use cookies to help us compile aggregate data about site traffic and site interaction so that we can offer better site experiences and tools in the future.",
                <br />,
                <br />,
                <b>We use cookies to:</b>,
                <br />,
                "Help remember and process the items in the shopping cart.",
                <br />,
                <br />,
                "Understand and save user's preferences for future visits.",
                <br />,
                <br />,
                "Keep track of advertisements.",
                <br />,
                <br />,
                "Compile aggregate data about site traffic and site interactions in order to offer better site experiences and tools in the future. We may also use trusted third-party services that track this information on our behalf.",
                <br />,
                <br />,
                "You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser (like Internet Explorer) settings. Each browser is a little different, so look at your browser's Help menu to learn the correct way to modify your cookies.",
                <br />,
                <br />,
                "If you disable cookies off, some features will be disabled It won't affect the user's experience that make your site experience more efficient and some of our services will not function properly.",
                <br />,
                <br />,
                "However, you can still place orders",
                <br />,
                <br />,
            ],
        },
        {
            title: "Third-party disclosure",
            heading: "",
            content: [
                "Our website is scanned on a regular basis for security holes and vulnerabilities in order to make your visit to our site as safe as possible.",
                <br />,
                <br />,
                "However, non-personally identifiable visitor information may be provided to other parties for marketing, advertising, or other uses.",
                <br />,
                <br />,
                <b>Third-party links</b>,
                <br />,
                <br />,
                "Occasionally, at our discretion, we may include or offer third-party products or services on our website. These third-party sites have separate and independent privacy policies. We therefore have no responsibility or liability for the content and activities of these linked sites. Nonetheless, we seek to protect the integrity of our site and welcome any feedback about these sites.",
                <br />,

                <br />,
                <b>Google</b>,
                <br />,
                <br />,
                "Google's advertising requirements can be summed up by Google's Advertising Principles. They are put in place to provide a positive experience for users. https://support.google.com/adwordspolicy/answer/1316548?hl=en",
                <br />,
                <br />,
                "We use Google AdSense Advertising on our website.",
                <br />,
                <br />,
                "Google, as a third-party vendor, uses cookies to serve ads on our site. Google's use of the DART cookie enables it to serve ads to our users based on previous visits to our site and other sites on the Internet. Users may opt-out of the use of the DART cookie by visiting the Google Ad and Content Network privacy policy.",
                <br />,
                <br />,

                <br />,
                <b>We have implemented the following:</b>,
                <br />,
                <br />,
                "Remarketing with Google AdSense",
                <br />,
                <br />,
                "Google Display Network Impression Reporting",
                <br />,
                <br />,
                "Demographics and Interests Reporting",
                <br />,
                <br />,
                "DoubleClick Platform Integration.",
                <br />,
                <br />,
                "We along with third-party vendors, such as Google use first-party cookies (such as the Google Analytics cookies) and third-party cookies (such as the DoubleClick cookie) or other third-party identifiers together to compile data regarding user interactions with ad impressions and other ad service functions as they relate to our website.",
                <br />,
                <br />,
                "Opting out: Users can set preferences for how Google advertises to you using the Google Ad Settings page. Alternatively, you can opt out by visiting the Network Advertising initiative opt out page or permanently using the Google Analytics opt Out Browser add on.",
                <br />,
                <br />,
            ],
        },
        {
            title: "Online privacy protection Act",
            heading: "California Online Privacy Protection Act",
            content:
                "CalOPPA is the first state law in the nation to require commercial websites and online services to post a privacy policy. The law's reach stretches well beyond California to require a person or company in the United States (and conceivably the world) that operates websites collecting personally identifiable information from California consumers to post a conspicuous privacy policy on its website stating exactly the information being collected and those individuals with whom it is being shared, and to comply with this policy. - See more at: http://consumercal.org/california-online-privacy-protection-act-caloppa/#sthash.0FdRbT51.dpuf",
        },
        {
            title: "According to CalOPPA",
            heading: "According to CalOPPA we agree to the following:",
            content: [
                <br />,
                "Users can visit our site anonymously.",
                <br />,
                <br />,
                "Once this privacy policy is created, we will add a link to it on our home page or as a minimum on the first significant page after entering our website.",
                <br />,
                <br />,
                "Our Privacy Policy link includes the word 'Privacy' and can be easily be found on the page specified above.",
                <br />,
                <br />,
                "Users will be notified of any privacy policy changes:",
                <br />,
                <br />,
                "On our Privacy Policy Page",
                <br />,
                <br />,
                "By emailing us",
                <br />,
                <br />,
                "By calling us",
            ],
        },
        {
            title: "Our site handle do not track signals",
            heading: "How does our site handle do not track signals?",
            content: [
                <br />,
                "We honor do not track signals and do not track, plant cookies, or use advertising when a Do Not Track (DNT) browser mechanism is in place",
                <br />,
                <br />,
                <b>Does our site allow third-party behavioral tracking?</b>,
                <br />,
                <br />,
                "It's also important to note that we allow third-party behavioral tracking.",
                <br />,
                <br />,
                <b>COPPA (Children Online Privacy Protection Act)</b>,
                <br />,
                <br />,
                "When it comes to the collection of personal information from children under 13, the Children's Online Privacy Protection Act (COPPA) puts parents in control. The Federal Trade Commission, the nation's consumer protection agency, enforces the COPPA Rule, which spells out what operators of websites and online services must do to protect children's privacy and safety online.",
                <br />,
                <br />,
                "We do not specifically market to children under 13",
                <br />,
            ],
        },
        {
            title: "Fair information practices",
            content: [
                "The Fair Information Practices Principles form the backbone of privacy law in the United States and the concepts they include have played a significant role in the development of data protection laws around the globe. Understanding the Fair Information Practice Principles and how they should be implemented is critical to comply with the various privacy laws that protect personal information.",
                <br />,
                <br />,
                <b>In order to be in line with Fair Information Practices we will take the following responsive action, should a data breach occur:</b>,
                <br />,
                <br />,
                "We will notify the users via email within 7 business days",
                <br />,
                <br />,
                "We also agree to the Individual Redress Principle, which requires that individuals have a right to pursue legally enforceable rights against data collectors and processors who fail to adhere to the law. This principle requires not only that individuals have enforceable rights against data users, but also that individuals have recourse to courts or government agencies to investigate and/or prosecute non-compliance by data processors.",
                <br />,
                <br />,
            ],
        },
        {
            title: "CAN SPAM Act",
            content: [
                "The CAN-SPAM Act is a law that sets the rules for commercial email, establishes requirements for commercial messages, gives recipients the right to have emails stopped from being sent to them, and spells out tough penalties for violations.",
                <br />,
                <br />,
                <b>"We collect your email address in order to:"</b>,
                <br />,
                <br />,
                "Send information, respond to inquiries, and/or other requests or questions",
                <br />,
                <br />,
                "Process orders and to send information and updates pertaining to orders.",
                <br />,
                <br />,
                "We may also send you additional information related to your product and/or service.",
                <br />,
                <br />,
                <b>To be in accordance with CANSPAM we agree to the following:</b>,
                <br />,
                <br />,
                "NOT use false or misleading subjects or email addresse.",
                <br />,
                "Include the physical address of our business or site headquarters.",
                <br />,
                <br />,
                "Monitor third-party email marketing services for compliance, if one is used.",
                <br />,
                <br />,
                "Honor opt-out/unsubscribe requests quickly.",
                <br />,
                <br />,
                "Allow users to unsubscribe by using the link at the bottom of each email.",
                <br />,
            ],
        },
        {
            title: "Unsubscribe from emails",
            content: [
                <b>If at any time you would like to unsubscribe from receiving future emails, you can email us at</b>,
                <br />,
                <br />,
                "support@adityatrading.com and we will promptly remove you from ALL correspondence.",
                <br />,
            ],
        },
        {
            title: "Contacting Us",
            heading: "If there are any questions regarding this privacy policy you may contact us using the information below.",
            content: [
                <br />,
                "ATS SHARE BROKERS PVT LTD, No 648/A-3 1st floor, om chambers, Binnamangala",
                <br />,
                <br />,
                "1st stage, Indiranagar, Bangalore - 560038. Email- support@adityatrading.com, Phone - 076761 73344",
                <br />,
            ],
        },
    ];

    return (
        <>
            <LandingPage />
            <div className="container mt-8">
                {/* White section with more details */}
                <div className="whiteSection">
                    <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 mt-5">
                        {/* Text Section */}
                        <div className="textSection lg:w-1/2 text-center lg:text-left">
                            <h1 className="text-3xl font-bold mb-4">
                                Welcome to the ATS Privacy Policy
                            </h1>
                            <p className="text-gray-700 mb-4 text-justify">
                                Stock tips (and all other tips provided under a specific client
                                subscription with ATS Wealth Managers Private Limited) are
                                purely a viewpoint of a group of individuals and there is no
                                guarantee on the returns. Hence all visitors are requested to
                                apply their prudence and consult their financial advisor before
                                acting on any of the recommendations by this site or any of its
                                modes. Neither ATS Wealth Managers Private Limited nor any of
                                its promoters, members, or employees hold any responsibility
                                for losses incurred (if any) by acting on the recommendations.
                            </p>

                        </div>

                        {/* Image Section */}
                        <div className="imageSection lg:w-1/2">
                            <img
                                src="https://adityatrading.in/static/images/terms-and-conditions.svg"
                                alt="Illustration of a person signing a document"
                                className="w-full h-auto"
                            />
                        </div>
                    </div>

                    <h2 className="text-lg text-gray-500 font-bold mb-2 text-justify">
                        What personal information do we collect from the people that visit
                        our blog, website or app?
                    </h2>
                    <p className="text-gray-400 mb-4 font-normal text-justify">
                        When ordering or registering on our site, as appropriate, you may be
                        asked to enter your name, email address, mailing address, phone
                        number, credit card information, social security number or other
                        details to help you with your experience.
                    </p>

                    <h2 className="text-lg text-gray-500 font-bold mb-2">
                        When do we collect information??
                    </h2>
                    <p className="text-gray-400 mb-4 font-normal">
                        We collect information from you when you register on our site, place
                        an order, fill out a form, Use Live Chat, Open a Support Ticket or
                        enter information on our site. Provide us with feedback on our
                        products or services
                    </p>

                    <div className="mt-8">
                        {sections.map((section, index) => (
                            <ExpandableSection
                                key={index}
                                title={section.title}
                                heading={section.heading}
                                content={section.content}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
            <FooterContent />
        </>
    );
};

export default PrivacyPolicy;
