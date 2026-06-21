import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from './CitiesAndSearches';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 text-slate-800 font-['Inter'] antialiased min-h-screen">
      {/* Main Content Card - Responsive */}
      <main className="max-w-[1100px] mx-auto px-4 sm:px-5 md:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        
        {/* Header with refined accents - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1 sm:gap-2 bg-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full shadow-sm border border-slate-200/80 mb-3 sm:mb-4 md:mb-5"
          >
            <motion.span 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-green-400"
            />
            <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-600 tracking-wide">
              PRIVACY POLICY · ALIF IT SOLUTIONS PVT LTD
            </span>
          </motion.div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-bold text-slate-800 leading-tight px-2">
            Your data, your control
          </h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '60px sm:w-[80px]' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-[60px] sm:w-[80px] h-1 bg-gradient-to-r from-red-500 to-green-400 mx-auto mt-3 sm:mt-4 md:mt-5 rounded-full"
          />
        </motion.div>

        {/* White Policy Card - Responsive */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200/80 p-4 sm:p-6 md:p-8 lg:p-12 xl:p-14 text-sm sm:text-base leading-relaxed text-slate-700"
        >
          {/* All Original Paragraphs - Responsive */}
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            The services in the site are operated & owned by ALIF IT SOLUTIONS PVT LTD (hereinafter referred to as IAMFRESH.IN ,"IAMFRESH", "we", "us" or "our"). For the purpose, wherever the context so requires "You" or "User" shall mean any natural or legal person who has agreed to become a buyer Website using computer systems. This Agreement includes, and incorporates by this reference, the policies and guidelines referenced below.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            ALIF IT SOLUTIONS PVT LTD reserves right to change or revise the terms & conditions of this agreement at any time by posting any changes or a revised agreement on this website.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            ALIF IT SOLUTIONS PVT LTD will alert you if changes or revisions have been made by indicating on the top of this Agreement the date it was last revised. The changed or revised Agreement will be effective immediately after it is posted on this Website. Your use of the Website following the posting any such changes or of a revised Agreement will constitute your acceptance of any such changes or revisions.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            ALIF IT SOLUTIONS PVT LTD encourages you to review this Agreement whenever you visit the Website to make sure that you understand the terms and conditions governing the use of the Website. This Agreement does not alter in any way the terms or conditions of any other written agreement you may have with ALIF IT SOLUTIONS PVT LTD for other products or services.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            If you do not agree to this Agreement (including any referenced policies or guidelines), please immediately terminate your use of the Website. If you would like to print this Agreement, please click the print button on your browser toolbar. Proprietary Rights:
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            IAmFresh is committed to protecting your privacy. It is important to us that our customers retain their privacy while taking advantage of the services that we have to offer. To this end, we adhere to the following principles.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            IAmFresh will collects information about the customer full name, address, contact number and maintains the same for communication purposes.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            Your contact details will be used by IAmFresh only for internal purposes and will not be shared with any other third party unless ordered bylaw.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            We may share your contact details for any investigations of fraudulent activities with the investigating agencies (Police, Court of Law, Cyber Crime investigating agencies).
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            IamFresh built the IamFresh app as a Free app. This SERVICE is provided by IamFresh at no cost and is intended for use as is.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            This page is used to inform visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decided to use our Service.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            If you choose to use our Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that we collect is used for providing and improving the Service. We will not use or share your information with anyone except as described in this Privacy Policy.
          </motion.p>
          
          <motion.p variants={itemVariants} className="mb-3 sm:mb-4 md:mb-[15px] text-sm sm:text-base">
            The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which is accessible at IamFresh unless otherwise defined in this Privacy Policy.
          </motion.p>

          {/* Headings - Responsive */}
          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Information Collection and Use
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            For a better experience, while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to in.iamfresh.iamfresh170713. The information that we request will be retained by us and used as described in this privacy policy.
          </motion.p>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            The app does use third party services that may collect information used to identify you.
          </motion.p>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] font-medium text-slate-800 text-sm sm:text-base">
            Link to privacy policy of third party service providers used by the app
          </motion.p>
          <motion.ul variants={itemVariants} className="list-disc pl-5 sm:pl-6 md:pl-8 mb-4 sm:mb-5 md:mb-6 space-y-0.5 sm:space-y-1 marker:text-green-500">
            <li className="text-sm sm:text-base">Google Play Services</li>
          </motion.ul>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Log Data
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            We want to inform you that whenever you use our Service, in a case of an error in the app we collect data and information (through third party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol ("IP") address, device name, operating system version, the configuration of the app when utilizing our Service, the time and date of your use of the Service, and other statistics.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Cookies
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device's internal memory.
          </motion.p>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            This Service does not use these "cookies" explicitly. However, the app may use third party code and libraries that use "cookies" to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Service Providers
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            We may employ third-party companies and individuals due to the following reasons:
          </motion.p>
          <motion.ul variants={itemVariants} className="list-disc pl-5 sm:pl-6 md:pl-8 mb-4 sm:mb-5 md:mb-5 space-y-0.5 sm:space-y-1 marker:text-green-500">
            <li className="text-sm sm:text-base">To facilitate our Service;</li>
            <li className="text-sm sm:text-base">To provide the Service on our behalf;</li>
            <li className="text-sm sm:text-base">To perform Service-related services; or</li>
            <li className="text-sm sm:text-base">To assist us in analyzing how our Service is used.</li>
          </motion.ul>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            We want to inform users of this Service that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Security
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Links to Other Sites
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, we strongly advise you to review the Privacy Policy of these websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Children's Privacy
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            These Services do not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Changes to This Privacy Policy
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.
          </motion.p>

          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-[26px] font-semibold mt-8 sm:mt-10 md:mt-12 mb-3 sm:mb-4 text-slate-800 border-l-4 border-red-400 pl-3 sm:pl-4 md:pl-5">
            Contact Us
          </motion.h2>
          <motion.p variants={itemVariants} className="mb-2 sm:mb-3 md:mb-[10px] text-sm sm:text-base">
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
          </motion.p>
          
          {/* Generator Note - Responsive */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 sm:mt-10 md:mt-12 pt-4 sm:pt-5 md:pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-400 italic"
          >
            <i className="fa-regular fa-file-lines text-base sm:text-lg"></i>
            <span>This privacy policy page was created at privacypolicytemplate.net and modified/generated by App Privacy Policy Generator</span>
          </motion.div>
        </motion.section>
      </main>

      {/* Back to Top Button - Responsive */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-50"
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
          className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full shadow-md text-slate-600 hover:text-red-600 hover:border-red-200 transition-all duration-200 group"
        >
          <i className="fas fa-arrow-up text-sm sm:text-base group-hover:-translate-y-1 transition-transform duration-200"></i>
        </motion.a>
      </motion.div>

      <CitiesAndSearches/>
    </div>
  );
};

export default PrivacyPolicy;