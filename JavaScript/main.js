document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "lovingHomesLanguage";
    const ZOOM_STORAGE_KEY = "lovingHomesZoom";
    const MIN_ZOOM = 1;
    const MAX_ZOOM = 1.7;
    const ZOOM_STEP = 0.1;
    const currentPage = decodeURIComponent(window.location.pathname.split("/").pop() || "Home.html");
    const originalTitle = document.title;
    const navs = document.querySelectorAll("nav");
    const VIDEO_PAGE_PATH = "../html/Dog Video.html";
    const VIDEO_NAV_LABEL = "فيديو الكلاب";

    const TEXT_TRANSLATIONS = Object.freeze({
        "القائمة": "Menu",
        "الرئيسية": "Home",
        "عن الفندق": "About the Hotel",
        "الخدمات": "Services",
        "الباقات": "Packages",
        "غرف الكلاب": "Dog Rooms",
        "مناطق اللعب": "Play Areas",
        "أنشطة الكلاب": "Dog Activities",
        "التنظيف والعناية": "Grooming & Care",
        "احجز لكلبك": "Book Your Dog",
        "اتصل بنا": "Contact Us",
        "الأسئلة الشائعة": "FAQ",
        "نصائح العناية بالكلاب": "Dog Care Tips",
        "سياسة الخصوصية": "Privacy Policy",
        "فيديو الكلاب": "Dog Video",
        "العودة إلى الباقات": "Back to Packages",
        "استكشف الباقات": "Explore Packages",
        "تواصل معنا": "Contact Us",
        "احجز الآن": "Book Now",
        "تفاصيل الباقة": "Package Details",
        "فندق Loving Homes للكلاب - الرئيسية": "Loving Homes Dog Hotel - Home",
        "الرئيسية - فندق Loving Homes للكلاب": "About the Hotel - Loving Homes Dog Hotel",
        "احجز لكلبك - فندق Loving Homes للكلاب": "Book Your Dog - Loving Homes Dog Hotel",
        "اتصل بنا - فندق Loving Homes للكلاب": "Contact Us - Loving Homes Dog Hotel",
        "الأسئلة الشائعة - فندق Loving Homes للكلاب": "FAQ - Loving Homes Dog Hotel",
        "الخدمات - فندق Loving Homes للكلاب": "Services - Loving Homes Dog Hotel",
        "غرف الكلاب - فندق Loving Homes للكلاب": "Dog Rooms - Loving Homes Dog Hotel",
        "مناطق اللعب - فندق Loving Homes للكلاب": "Play Areas - Loving Homes Dog Hotel",
        "باقة المرح والنشاط - فندق Loving Homes للكلاب": "Fun and Activity Package - Loving Homes Dog Hotel",
        "الباقات - فندق Loving Homes للكلاب": "Packages - Loving Homes Dog Hotel",
        "باقة الاسترخاء والعناية - فندق Loving Homes للكلاب": "Relaxation and Care Package - Loving Homes Dog Hotel",
        "المدونة - فندق Loving Homes للكلاب": "Blog - Loving Homes Dog Hotel",
        "سياسة الخصوصية - فندق Loving Homes للكلاب": "Privacy Policy - Loving Homes Dog Hotel",
        "فيديو الكلاب - فندق Loving Homes للكلاب": "Dog Video - Loving Homes Dog Hotel",
        "مكان آمن ومريح لكلبك": "A safe and comfortable place for your dog",
        "فندق Loving Homes يقدم رعاية متكاملة للكلاب مع إقامة مريحة، مناطق لعب آمنة، وخدمات عناية يومية بواجهة واضحة وسهلة الاستخدام.": "Loving Homes provides complete dog care with comfortable stays, safe play areas, and daily grooming services through a clear, easy-to-use interface.",
        "صفحة خدمة متكاملة": "Complete service pages",
        "أيام رعاية في الأسبوع": "Days of care per week",
        "مسارات رئيسية للحجز والتواصل": "Main booking and contact paths",
        "تركيز على راحة الكلب والمالك": "Focus on dog and owner comfort",
        "مناطق لعب آمنة": "Safe Play Areas",
        "نوفر مناطق لعب داخلية وخارجية آمنة حيث يمكن للكلاب اللعب والجري بحرية ضمن إشراف منظم.": "We provide safe indoor and outdoor play areas where dogs can run and play freely under organized supervision.",
        "غرف مريحة": "Comfortable Rooms",
        "غرف نظيفة ومريحة مصممة خصيصًا لتوفير الراحة والهدوء لكلبك أثناء الإقامة.": "Clean, comfortable rooms designed to give your dog peace and rest during the stay.",
        "خدمات العناية والتنظيف": "Grooming and Care Services",
        "نقدم خدمات تنظيف وعناية متكاملة تشمل الغسل والعناية بالفرو والأظافر حسب احتياج كل كلب.": "We provide complete grooming and care services including washing plus coat and nail care based on each dog's needs.",
        "كيف تتم التجربة؟": "How does the experience work?",
        "اختر الباقة المناسبة": "Choose the right package",
        "اختر بين باقات الإقامة، الرعاية اليومية، أو باقات العناية الخاصة بحسب احتياج كلبك.": "Choose between stay packages, daily care, or special care packages based on your dog's needs.",
        "أدخل تفاصيل الحجز": "Enter booking details",
        "أرسل بيانات الكلب والمالك وتواريخ الإقامة للحصول على خطة رعاية مناسبة وواضحة.": "Submit the dog and owner details with stay dates to get a suitable, clear care plan.",
        "احصل على تحديثات مستمرة": "Get ongoing updates",
        "خلال الإقامة ستحصل على تحديثات وملخص واضح عن الرعاية والنشاطات والجدول اليومي.": "During the stay, you will receive updates and a clear summary of care, activities, and the daily schedule.",
        "ما الذي يميز التجربة؟": "What makes the experience special?",
        "التصفح بين الصفحات واضح، والوصول إلى الباقات والحجز يتم بخطوات مباشرة ومفهومة.": "Browsing between pages is clear, and reaching packages and booking takes direct, easy-to-follow steps.",
        "سهولة استخدام عالية": "Easy to use",
        "المعلومات موزعة بشكل منظم يساعد المالك على معرفة الفرق بين الخدمات بسرعة.": "Information is organized in a way that helps owners quickly understand the differences between services.",
        "وضوح في عرض الخدمات": "Clear service presentation",
        "نموذج الحجز يقدم ملخصًا فوريًا لتقليل الأخطاء وتحسين تجربة المستخدم قبل الإرسال.": "The booking form provides an instant summary to reduce errors and improve the user experience before submission.",
        "تجربة حجز أقوى": "Stronger booking experience",
        "للمزيد من المعلومات حول خدمات الفندق أو الباقات المتوفرة، لا تتردد في التواصل معنا.": "For more information about hotel services or available packages, feel free to contact us.",
        "اتصل بنا الآن": "Contact Us Now",
        "من نحن": "Who We Are",
        "نقدم في فندق Loving Homes أفضل خدمات رعاية الكلاب، الإقامة المريحة، والأنشطة الممتعة ليشعر كلبك وكأنه في منزله.": "At Loving Homes, we provide excellent dog care, comfortable stays, and enjoyable activities so your dog feels right at home.",
        "فندق Loving Homes للكلاب هو المكان المثالي لرعاية الحيوانات الأليفة أثناء سفر أصحابها أو انشغالهم. نحن نوفر بيئة آمنة وممتعة مليئة بالأنشطة والرعاية اليومية لضمان راحة وسعادة كل كلب يقيم لدينا.": "Loving Homes Dog Hotel is the ideal place to care for pets while their owners travel or are busy. We provide a safe and enjoyable environment full of activities and daily care to ensure the comfort and happiness of every dog staying with us.",
        "ماذا نقدم؟": "What Do We Offer?",
        "إقامة مريحة للكلاب": "Comfortable Dog Stays",
        "غرف نظيفة ومريحة مصممة خصيصًا لتوفير بيئة هادئة وآمنة للكلاب.": "Clean, comfortable rooms specially designed to provide a calm and safe environment for dogs.",
        "مناطق لعب واسعة": "Spacious Play Areas",
        "مناطق لعب داخلية وخارجية حيث يمكن للكلاب الجري واللعب بأمان.": "Indoor and outdoor play areas where dogs can run and play safely.",
        "العناية والتنظيف": "Grooming and Cleaning",
        "نقدم خدمات غسل وتنظيف الكلاب وقص الأظافر والعناية بالفراء.": "We provide dog washing, cleaning, nail trimming, and coat care services.",
        "المشي اليومي": "Daily Walks",
        "يتم اصطحاب الكلاب في جولات مشي يومية للحفاظ على نشاطها وصحتها.": "Dogs are taken on daily walks to keep them active and healthy.",
        "متابعة صحية": "Health Monitoring",
        "يتوفر إشراف بيطري لضمان صحة وسلامة جميع الكلاب المقيمة.": "Veterinary supervision is available to ensure the health and safety of all resident dogs.",
        "صور وتحديثات يومية": "Daily Photos and Updates",
        "نرسل لأصحاب الكلاب صورًا وتحديثات يومية ليطمئنوا على حيواناتهم الأليفة.": "We send owners daily photos and updates so they can stay reassured about their pets.",
        "احجز إقامة لكلبك": "Book a stay for your dog",
        "تفاصيل الحجز": "Booking Details",
        "املأ النموذج التالي لاختيار الباقة المناسبة وتحديد مدة الإقامة مع ملخص حي للحجز.": "Fill out the form below to choose the right package and stay length with a live booking summary.",
        "اختر الباقة:": "Choose a package:",
        "الباقة المميزة": "Premium Package",
        "الباقة الكلاسيكية": "Classic Package",
        "باقة الرعاية اليومية": "Day Care Package",
        "باقة الإقامة الليلية": "Overnight Stay Package",
        "باقة الإقامة الطويلة": "Long Stay Package",
        "باقة العناية المميزة": "Premium Care Package",
        "اسم المالك الكامل:": "Owner full name:",
        "البريد الإلكتروني:": "Email:",
        "رقم الهاتف:": "Phone number:",
        "اسم الكلب:": "Dog name:",
        "نوع / سلالة الكلب:": "Dog type / breed:",
        "تاريخ الوصول:": "Arrival date:",
        "تاريخ المغادرة:": "Departure date:",
        "ملاحظات إضافية:": "Additional notes:",
        "اكتب أي معلومات مهمة عن الكلب مثل الطعام أو الحالة الصحية أو السلوك": "Write any important information about your dog, such as food, health conditions, or behavior",
        "إرسال طلب الحجز": "Submit booking request",
        "ملخص الحجز": "Booking Summary",
        "الباقة:": "Package:",
        "غير محددة بعد": "Not selected yet",
        "مدة الإقامة:": "Length of stay:",
        "الوصول:": "Arrival:",
        "المغادرة:": "Departure:",
        "سيتم استخدام هذه البيانات لتجهيز خطة رعاية مناسبة لكلبك.": "This information will be used to prepare a suitable care plan for your dog.",
        "يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.": "Departure date must be after the arrival date.",
        "يرجى مراجعة التواريخ قبل إرسال طلب الحجز.": "Please review the dates before submitting the booking request.",
        "تم إرسال طلب الحجز بنجاح. يظهر أمامك ملخص الطلب لمراجعته قبل المتابعة مع الفريق.": "Your booking request has been sent successfully. A summary is shown for you to review before continuing with the team.",
        "للمزيد من المعلومات حول خدمات الفندق، الباقات، أو ترتيبات الإقامة الخاصة بكلبك، يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني، أو قم بملء النموذج أدناه وسنرد عليك في أقرب وقت ممكن.": "For more information about hotel services, packages, or special arrangements for your dog, please contact us by phone or email, or fill out the form below and we will get back to you as soon as possible.",
        "معلومات التواصل": "Contact Information",
        "العنوان:": "Address:",
        "شارع Loving Homes، هونغ كونغ": "Loving Homes Street, Hong Kong",
        "الهاتف:": "Phone:",
        "ساعات العمل": "Working Hours",
        "7:00 ص - 10:00 م يوميًا": "7:00 AM - 10:00 PM daily",
        "مدة الرد": "Response Time",
        "خلال 24 ساعة": "Within 24 hours",
        "نوع الخدمة": "Service Type",
        "حجز، استفسارات، باقات خاصة": "Bookings, inquiries, special packages",
        "أرسل لنا رسالة": "Send Us a Message",
        "الاسم:": "Name:",
        "أدخل اسمك": "Enter your name",
        "أدخل بريدك الإلكتروني": "Enter your email",
        "رسالتك:": "Your message:",
        "اكتب رسالتك هنا...": "Write your message here...",
        "إرسال": "Send",
        "يرجى كتابة رسالة أوضح حتى نتمكن من مساعدتك بشكل أفضل.": "Please write a clearer message so we can assist you better.",
        "تم إرسال رسالتك بنجاح. سنراجع طلبك ونتواصل معك خلال 24 ساعة.": "Your message has been sent successfully. We will review it and contact you within 24 hours.",
        "ابحث في الأسئلة": "Search the questions",
        "اكتب كلمة مثل الحجز أو الإقامة": "Type a word like booking or stay",
        "هنا تجد الإجابات على أكثر الأسئلة التي يطرحها أصحاب الكلاب حول خدمات فندق Loving Homes.": "Here you can find answers to the questions dog owners ask most about Loving Homes services.",
        "ما هي ساعات العمل؟": "What are the working hours?",
        "نحن متوفرون يوميًا من الساعة 7 صباحًا حتى 10 مساءً لاستقبال الكلاب وتقديم خدمات الرعاية.": "We are available every day from 7:00 AM to 10:00 PM to receive dogs and provide care services.",
        "هل يمكن لكلبي الإقامة لعدة أيام؟": "Can my dog stay for several days?",
        "نعم، نوفر باقات للإقامة القصيرة والطويلة حسب احتياجات المالك والكلب.": "Yes, we offer short and long stay packages based on the owner's and dog's needs.",
        "هل توفرون خدمات تنظيف وعناية للكلاب؟": "Do you offer grooming and care services for dogs?",
        "نعم، نقدم خدمات غسل وتنظيف الكلاب وقص الأظافر والعناية بالفرو.": "Yes, we provide dog washing, cleaning, nail trimming, and coat care services.",
        "هل يتم إخراج الكلاب للمشي يوميًا؟": "Are dogs taken for daily walks?",
        "نعم، يتم اصطحاب الكلاب في جولات مشي يومية بالإضافة إلى أنشطة اللعب.": "Yes, dogs are taken on daily walks in addition to play activities.",
        "كيف يمكنني حجز إقامة لكلبي؟": "How can I book a stay for my dog?",
        "يمكنك الحجز من خلال صفحة \"احجز لكلبك\" في الموقع أو التواصل معنا مباشرة عبر صفحة اتصل بنا.": "You can book through the \"Book Your Dog\" page on the site or contact us directly through the Contact Us page.",
        "خدمات فندق الكلاب": "Dog Hotel Services",
        "الخدمات التي نقدمها": "Services We Offer",
        "نقدم في فندق Loving Homes للكلاب مجموعة متكاملة من الخدمات لضمان راحة وسعادة الحيوانات الأليفة أثناء إقامتهم لدينا.": "At Loving Homes Dog Hotel, we provide a complete set of services to ensure pets are comfortable and happy during their stay with us.",
        "الإقامة المريحة للكلاب": "Comfortable Dog Accommodation",
        "غرف نظيفة ومريحة مصممة خصيصاً لإقامة الكلاب في بيئة آمنة وهادئة.": "Clean and comfortable rooms specially designed for dogs in a safe and calm environment.",
        "مناطق لعب داخلية وخارجية تسمح للكلاب بالركض واللعب بأمان.": "Indoor and outdoor play areas that allow dogs to run and play safely.",
        "أنشطة ترفيهية": "Fun Activities",
        "أنشطة ممتعة للكلاب مثل الألعاب الجماعية والتمارين لتحفيزهم ذهنياً وجسدياً.": "Fun activities for dogs such as group games and exercises to stimulate them mentally and physically.",
        "إشراف بيطري": "Veterinary Supervision",
        "يتوفر إشراف صحي لضمان سلامة الكلاب أثناء فترة الإقامة.": "Health supervision is available to ensure dogs stay safe during their stay.",
        "حول الغرف": "About the Rooms",
        "توفر غرف الكلاب في فندق Loving Homes بيئة آمنة ومريحة ومناسبة لإقامة الكلاب خلال فترة الرعاية. تم تصميم الغرف لتمنح كل كلب مساحة هادئة ونظيفة تساعده على الراحة والشعور بالأمان.": "The dog rooms at Loving Homes provide a safe and comfortable environment for dogs during their care period. The rooms are designed to give each dog a quiet, clean space that helps them rest and feel secure.",
        "مزايا الغرف:": "Room Features:",
        "غرف نظيفة ومريحة مجهزة لإقامة الكلاب": "Clean, comfortable rooms prepared for dog stays",
        "مساحة خاصة لكل كلب لضمان الراحة والهدوء": "A private space for each dog to ensure comfort and calm",
        "مراقبة مستمرة من فريق متخصص": "Continuous monitoring by a specialized team",
        "تهوية جيدة وبيئة آمنة": "Good ventilation and a safe environment",
        "إمكانية توفير احتياجات خاصة حسب تعليمات المالك": "Special needs can be provided according to the owner's instructions",
        "احجز إقامة كلبك الآن": "Book your dog's stay now",
        "امنح كلبك إقامة مريحة ومليئة بالعناية في فندق Loving Homes للكلاب.": "Give your dog a comfortable stay full of care at Loving Homes Dog Hotel.",
        "مساحات آمنة وممتعة للعب": "Safe and Fun Spaces for Play",
        "نوفر في Loving Homes مناطق لعب داخلية وخارجية تتيح للكلاب الحركة والمرح والتفاعل في بيئة آمنة وتحت إشراف الفريق.": "At Loving Homes, we provide indoor and outdoor play areas that let dogs move, have fun, and interact in a safe environment under team supervision.",
        "منطقة اللعب الداخلية": "Indoor Play Area",
        "مساحة مكيّفة مناسبة للكلاب الصغيرة والكبيرة مع ألعاب آمنة وأرضيات مريحة للحركة اليومية.": "An air-conditioned space suitable for small and large dogs, with safe toys and comfortable flooring for daily movement.",
        "ساحة اللعب الخارجية": "Outdoor Play Yard",
        "ساحة واسعة للركض واللعب الحر مع فترات إشراف منتظمة لضمان السلامة والتفاعل الإيجابي.": "A spacious yard for running and free play with regular supervision to ensure safety and positive interaction.",
        "جلسات اللعب الجماعي": "Group Play Sessions",
        "نرتب جلسات لعب مناسبة لطبيعة كل كلب لمساعدته على تفريغ الطاقة وبناء تفاعل اجتماعي صحي.": "We organize play sessions that suit each dog's nature to help release energy and build healthy social interaction.",
        "ألعاب التحفيز الذهني": "Mental Enrichment Games",
        "أنشطة تفاعلية تساعد على تنشيط الذهن وتقليل التوتر والملل أثناء الإقامة.": "Interactive activities that stimulate the mind and reduce stress and boredom during the stay.",
        "فترات الراحة والاسترخاء": "Rest and Relaxation Periods",
        "بعد اللعب، يحصل كل كلب على وقت هادئ للاستراحة وشرب الماء والعودة لنشاطه بتوازن.": "After play, each dog gets quiet time to rest, drink water, and return to activity in balance.",
        "إشراف متخصص": "Specialized Supervision",
        "الفريق يتابع سلوك الكلاب خلال اللعب ويضبط الأنشطة بحسب العمر والطاقة والاحتياجات الخاصة.": "The team monitors dogs during play and adjusts activities based on age, energy, and special needs.",
        "احجز لكلبك مساحة ممتعة وآمنة": "Book a fun and safe space for your dog",
        "يمكنك اختيار باقة تتضمن اللعب اليومي أو الإقامة الكاملة مع الأنشطة والإشراف المناسب.": "You can choose a package that includes daily play or a full stay with the right activities and supervision.",
        "باقة المرح والنشاط (Dog Fun Package)": "Fun and Activity Package (Dog Fun Package)",
        "تم تصميم هذه الباقة لتمنح الكلاب تجربة مليئة بالمرح والنشاط داخل فندق Loving Homes، حيث يمكن للكلاب اللعب، الجري، والتفاعل مع الكلاب الأخرى في بيئة آمنة وممتعة.": "This package is designed to give dogs a fun, energetic experience at Loving Homes, where they can play, run, and interact with other dogs in a safe and enjoyable environment.",
        "مزايا الباقة:": "Package Features:",
        "الوصول إلى مناطق اللعب الداخلية والخارجية": "Access to indoor and outdoor play areas",
        "أنشطة ترفيهية يومية للكلاب": "Daily fun activities for dogs",
        "جلسات لعب جماعية بإشراف متخصصين": "Group play sessions supervised by specialists",
        "جولات مشي يومية للحفاظ على نشاط الكلب": "Daily walks to keep your dog active",
        "صور وتحديثات يومية تُرسل لمالك الكلب": "Daily photos and updates sent to the owner",
        "الباقات المتاحة": "Available Packages",
        "استخدم الفلاتر للعثور على الباقة المناسبة حسب مدة الإقامة أو مستوى العناية أو الكلمات المفتاحية.": "Use the filters to find the right package by stay length, care level, or keywords.",
        "ابحث عن باقة": "Search for a package",
        "اكتب اسم باقة أو ميزة": "Type a package name or feature",
        "نوع الإقامة": "Stay type",
        "كل الأنواع": "All types",
        "قصيرة": "Short",
        "يومية": "Daily",
        "طويلة": "Long",
        "مستوى العناية": "Care level",
        "كل المستويات": "All levels",
        "مكثفة": "Intensive",
        "نشاط ولعب": "Activity and play",
        "راحة واسترخاء": "Comfort and relaxation",
        "الباقة المميزة (Premium Package)": "Premium Package",
        "أربع جولات مشي أو أنشطة يوميًا": "Four walks or activities each day",
        "متابعة يومية وصور للمالك": "Daily updates and photos for the owner",
        "منطقة هادئة للاسترخاء": "A quiet area for relaxation",
        "عناية خاصة حسب التعليمات": "Special care based on instructions",
        "الباقة الكلاسيكية (Classic Package)": "Classic Package",
        "ثلاث جولات مشي أو أنشطة يوميًا": "Three walks or activities each day",
        "منطقة لعب داخلية": "Indoor play area",
        "منطقة استرخاء مريحة": "A comfortable relaxation area",
        "جلسة تنظيف خفيفة": "A light grooming session",
        "رعاية كاملة خلال اليوم": "Full care throughout the day",
        "جولتان للمشي يوميًا": "Two walks each day",
        "الوصول إلى مناطق اللعب": "Access to play areas",
        "أنشطة ترفيهية بإشراف الفريق": "Fun activities supervised by the team",
        "إقامة عدة أيام أو أسابيع": "Stay for several days or weeks",
        "برنامج نشاط يومي للكلب": "A daily activity program for your dog",
        "متابعة صحية وإشراف دائم": "Health monitoring and continuous supervision",
        "خصومات للإقامات الطويلة": "Discounts for long stays",
        "باقة المرح والنشاط": "Fun and Activity Package",
        "أنشطة لعب يومية": "Daily play activities",
        "مناطق لعب داخلية وخارجية": "Indoor and outdoor play areas",
        "جلسات لعب جماعية": "Group play sessions",
        "إشراف من فريق متخصص": "Supervision by a specialized team",
        "باقة نهاية الأسبوع": "Weekend Package",
        "إقامة لمدة يومين": "A two-day stay",
        "أنشطة لعب ومشي يومية": "Daily play and walking activities",
        "تنظيف وعناية بالكلب": "Dog grooming and care",
        "تحديثات يومية للمالك": "Daily updates for the owner",
        "لم نجد باقة تطابق معايير البحث الحالية. جرّب تغيير الفلاتر أو مسح الكلمة المدخلة.": "We could not find a package matching the current search criteria. Try changing the filters or clearing the typed word.",
        "تتوفر أيضًا باقات مخصصة للإقامات الطويلة أو الكلاب التي تحتاج إلى رعاية خاصة. يرجى التواصل معنا لترتيب الباقات الخاصة.": "Custom packages are also available for long stays or dogs that need special care. Please contact us to arrange a tailored package.",
        "باقة الاسترخاء والعناية": "Relaxation and Care Package",
        "توفر هذه الباقة تجربة مريحة وهادئة للكلاب داخل فندق Loving Homes، حيث يحصل الكلب على رعاية خاصة وأنشطة خفيفة تساعده على الاسترخاء والشعور بالراحة أثناء إقامته.": "This package offers a calm and comfortable experience for dogs at Loving Homes, where your dog receives special care and light activities that help it relax and feel comfortable during the stay.",
        "إقامة مريحة في غرفة مخصصة للكلاب": "A comfortable stay in a room designed for dogs",
        "جلسة تنظيف وعناية بالفرو": "A grooming and coat care session",
        "أنشطة لعب خفيفة وجولات مشي": "Light play activities and walks",
        "منطقة استرخاء هادئة للكلاب": "A quiet relaxation area for dogs",
        "إشراف ومتابعة من فريق متخصص": "Supervision and follow-up by a specialized team",
        "المدونة": "Blog",
        "أحدث المقالات والنصائح": "Latest Articles and Tips",
        "أفضل النصائح للحفاظ على صحة الكلب": "Best Tips to Keep Your Dog Healthy",
        "تعرف على أهم الطرق التي تساعدك في الحفاظ على صحة كلبك ونشاطه اليومي.": "Learn the most important ways to keep your dog healthy and active every day.",
        "- توفير غذاء متوازن ومناسب لعمر الكلب": "- Provide balanced food suitable for your dog's age",
        "- المشي اليومي للحفاظ على النشاط واللياقة": "- Daily walks help maintain activity and fitness",
        "- الزيارات البيطرية المنتظمة للاطمئنان على صحة الكلب": "- Regular vet visits help check on your dog's health",
        "- الاهتمام بالنظافة والعناية بالفرو والأسنان": "- Pay attention to hygiene and coat and dental care",
        "اقرأ المزيد": "Read More",
        "إخفاء التفاصيل": "Hide Details",
        "كيف تجهز كلبك للإقامة في فندق الكلاب؟": "How do you prepare your dog for a stay at the dog hotel?",
        "بعض الخطوات البسيطة تساعد كلبك على التكيف بسهولة مع الإقامة.": "A few simple steps can help your dog adapt easily to the stay.",
        "نصائح لصحة الكلاب": "Tips for dog health",
        "تجهيز الكلب للإقامة": "Preparing your dog for a stay",
        "أهمية النشاط للكلاب": "The importance of activity for dogs",
        "- التأكد من توفير معلومات الطعام الخاصة بالكلب": "- Make sure food information for your dog is provided",
        "- إبلاغ الفندق بأي حالة صحية أو سلوك خاص": "- Inform the hotel about any health condition or special behavior",
        "- إحضار الألعاب أو الأغراض المفضلة للكلب": "- Bring your dog's favorite toys or belongings",
        "- التأكد من تحديث التطعيمات الأساسية قبل الإقامة": "- Make sure core vaccinations are updated before the stay",
        "أهمية النشاط اليومي واللعب للكلاب": "The Importance of Daily Activity and Play for Dogs",
        "النشاط اليومي يساعد الكلاب على البقاء بصحة جيدة وسلوك متوازن.": "Daily activity helps dogs stay healthy and maintain balanced behavior.",
        "- اللعب يقلل التوتر والملل عند الكلاب": "- Play reduces stress and boredom in dogs",
        "- التمارين اليومية تحسن اللياقة والصحة العامة": "- Daily exercise improves fitness and overall health",
        "- الأنشطة الجماعية تساعد على تحسين التفاعل الاجتماعي": "- Group activities help improve social interaction",
        "- المشي المنتظم يساعد في الحفاظ على الوزن الصحي": "- Regular walks help maintain a healthy weight",
        "في فندق Loving Homes للكلاب نحن نحترم خصوصية المستخدمين ونلتزم بحماية جميع البيانات التي يتم مشاركتها معنا.": "At Loving Homes Dog Hotel, we respect user privacy and are committed to protecting all data shared with us.",
        "المعلومات التي نقوم بجمعها": "Information We Collect",
        "قد نقوم بجمع معلومات مثل الاسم، البريد الإلكتروني، ورقم الهاتف عند قيامك بحجز إقامة لكلبك أو التواصل معنا.": "We may collect information such as your name, email address, and phone number when you book a stay for your dog or contact us.",
        "كيف نستخدم معلوماتك؟": "How Do We Use Your Information?",
        "نستخدم المعلومات لتحسين خدماتنا، إدارة حجوزات الكلاب، والتواصل مع العملاء بخصوص الخدمات أو الاستفسارات.": "We use the information to improve our services, manage dog bookings, and communicate with customers regarding services or inquiries.",
        "مشاركة البيانات": "Data Sharing",
        "لا نقوم بمشاركة بيانات المستخدمين مع أي أطراف خارجية إلا في الحالات الضرورية أو عند طلب قانوني.": "We do not share user data with any external parties except when necessary or upon legal request.",
        "حقوقك": "Your Rights",
        "يمكنك طلب تعديل أو حذف بياناتك في أي وقت من خلال التواصل معنا عبر صفحة اتصل بنا.": "You can request modification or deletion of your data at any time by contacting us through the Contact Us page.",
        "أمان البيانات": "Data Security",
        "نقوم باتخاذ إجراءات أمنية مناسبة لحماية المعلومات من الوصول غير المصرح به أو التعديل غير القانوني.": "We take appropriate security measures to protect information from unauthorized access or unlawful modification.",
        "ملفات تعريف الارتباط (Cookies)": "Cookies",
        "قد يستخدم الموقع ملفات تعريف الارتباط لتحسين تجربة المستخدم، ويمكنك تعطيلها من إعدادات المتصفح.": "The website may use cookies to improve the user experience, and you can disable them from your browser settings.",
        "منطقة لعب للكلاب": "Dog play area",
        "غرف مريحة للكلاب": "Comfortable rooms for dogs",
        "خدمات العناية بالكلاب": "Dog grooming services",
        "معدات لعب وتحفيز لباقة المرح والنشاط للكلاب": "Play and enrichment equipment for the fun and activity package",
        "مرافق مائية واسعة تناسب الباقة المميزة": "Spacious water facilities for the premium package",
        "منطقة إقامة مريحة تناسب الباقة الكلاسيكية": "A comfortable stay area for the classic package",
        "ساحة رعاية يومية آمنة ومظللة للكلاب": "A safe, shaded day-care area for dogs",
        "مرافق الفندق المناسبة للإقامة الطويلة": "Hotel facilities suitable for long stays",
        "مسار نشاط وألعاب لباقة المرح": "An activity and games path for the fun package",
        "كلب يستمتع بإقامة قصيرة داخل ساحة اللعب": "A dog enjoying a short stay inside the play area",
        "غرف الكلاب": "Dog Rooms",
        "جلسات اللعب الجماعي": "Group Play Sessions",
        "أجواء هادئة ومائية لباقة الاسترخاء والعناية للكلاب": "A calm aquatic atmosphere for the relaxation and care package",
        "شاهد الفيديو": "Watch the Video",
        "هذه صفحة مستقلة لعرض الفيديو الذي أضفته داخل الموقع.": "This standalone page displays the video you added inside the website.",
        "يمكنك تشغيل الفيديو، إيقافه، أو تكبيره من أدوات المشغل مباشرة.": "You can play, pause, or enlarge the video using the player controls directly.",
        "متصفحك لا يدعم تشغيل الفيديو. يمكنك تنزيله مباشرة من هذا الرابط.": "Your browser does not support video playback. You can open it directly from this link.",
        "فتح الفيديو مباشرة": "Open the video directly",
    });

    const SPECIAL_CONTENT = Object.freeze({
        "Home.html": [
            {
                selector: "header h1",
                property: "innerHTML",
                en: 'Welcome to <span class="highlight">Loving Homes</span> Dog Hotel'
            },
            {
                selector: "#features > h2",
                property: "innerHTML",
                en: 'Why choose <span class="highlight">Loving Homes</span> Dog Hotel?'
            }
        ],
        "About Our Hotel.html": [
            {
                selector: "header h1",
                property: "innerHTML",
                en: 'Welcome to <span class="highlight">Loving Homes</span> Dog Hotel'
            }
        ]
    });

    const normalizeText = (value = "") => value.replace(/\s+/g, " ").trim();

    const translateText = (value = "") => {
        const translation = TEXT_TRANSLATIONS[normalizeText(value)];
        return translation || value;
    };

    const preserveWhitespace = (original, translated) => {
        const leadingWhitespace = (original.match(/^\s*/) || [""])[0];
        const trailingWhitespace = (original.match(/\s*$/) || [""])[0];
        return `${leadingWhitespace}${translated}${trailingWhitespace}`;
    };

    const getStoredLanguage = () => {
        try {
            return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ar";
        } catch (error) {
            return "ar";
        }
    };

    const storeLanguage = (language) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, language);
        } catch (error) {
            return;
        }
    };

    const clampZoom = (value) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 10) / 10));

    const getStoredZoom = () => {
        try {
            const stored = Number.parseFloat(window.localStorage.getItem(ZOOM_STORAGE_KEY) || "");
            return Number.isFinite(stored) ? clampZoom(stored) : 1;
        } catch (error) {
            return 1;
        }
    };

    const storeZoom = (zoomLevel) => {
        try {
            window.localStorage.setItem(ZOOM_STORAGE_KEY, String(zoomLevel));
        } catch (error) {
            return;
        }
    };

    let currentLanguage = getStoredLanguage();
    let currentZoom = getStoredZoom();
    const languageButtons = {};
    const zoomControls = {};

    const createLanguageSwitcher = () => {
        const header = document.querySelector("header");
        if (!header) {
            return;
        }

        const switcher = document.createElement("div");
        switcher.className = "lang-switcher";
        switcher.setAttribute("data-i18n-skip", "");

        const arabicButton = document.createElement("button");
        arabicButton.type = "button";
        arabicButton.className = "lang-button";
        arabicButton.dataset.language = "ar";
        arabicButton.textContent = "العربية";
        arabicButton.addEventListener("click", () => applyLanguage("ar"));

        const englishButton = document.createElement("button");
        englishButton.type = "button";
        englishButton.className = "lang-button";
        englishButton.dataset.language = "en";
        englishButton.textContent = "English";
        englishButton.addEventListener("click", () => applyLanguage("en"));

        languageButtons.ar = arabicButton;
        languageButtons.en = englishButton;

        switcher.append(arabicButton, englishButton);

        const nav = header.querySelector("nav");
        if (nav) {
            nav.before(switcher);
        } else {
            header.append(switcher);
        }
    };

    const createZoomControls = () => {
        const header = document.querySelector("header");
        if (!header) {
            return;
        }

        const controls = document.createElement("div");
        controls.className = "zoom-controls";
        controls.setAttribute("data-i18n-skip", "");

        const zoomOutButton = document.createElement("button");
        zoomOutButton.type = "button";
        zoomOutButton.className = "zoom-button";
        zoomOutButton.textContent = "A-";
        zoomOutButton.addEventListener("click", () => applyZoom(currentZoom - ZOOM_STEP));

        const zoomValue = document.createElement("span");
        zoomValue.className = "zoom-value";
        zoomValue.setAttribute("aria-live", "polite");

        const zoomInButton = document.createElement("button");
        zoomInButton.type = "button";
        zoomInButton.className = "zoom-button";
        zoomInButton.textContent = "A+";
        zoomInButton.addEventListener("click", () => applyZoom(currentZoom + ZOOM_STEP));

        const zoomResetButton = document.createElement("button");
        zoomResetButton.type = "button";
        zoomResetButton.className = "zoom-button zoom-reset";
        zoomResetButton.textContent = "100%";
        zoomResetButton.addEventListener("click", () => applyZoom(1));

        zoomControls.out = zoomOutButton;
        zoomControls.value = zoomValue;
        zoomControls.in = zoomInButton;
        zoomControls.reset = zoomResetButton;

        controls.append(zoomOutButton, zoomValue, zoomInButton, zoomResetButton);

        const switcher = header.querySelector(".lang-switcher");
        const nav = header.querySelector("nav");

        if (switcher) {
            switcher.after(controls);
        } else if (nav) {
            nav.before(controls);
        } else {
            header.append(controls);
        }
    };

    const ensureVideoNavLink = (nav) => {
        if (nav.querySelector(`a[href="${VIDEO_PAGE_PATH}"]`)) {
            return;
        }

        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = VIDEO_PAGE_PATH;
        link.textContent = VIDEO_NAV_LABEL;
        item.append(link);

        const list = nav.querySelector("ul");
        if (list) {
            list.append(item);
        } else {
            nav.append(item);
        }
    };

    navs.forEach((nav) => {
        ensureVideoNavLink(nav);

        const list = nav.querySelector("ul");
        if (list) {
            list.classList.add("is-collapsible");
            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "nav-toggle";
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("data-i18n-skip", "");
            toggle.addEventListener("click", () => {
                const isOpen = nav.classList.toggle("nav-open");
                toggle.setAttribute("aria-expanded", String(isOpen));
            });
            nav.prepend(toggle);
        }

        nav.querySelectorAll("a").forEach((link) => {
            const href = link.getAttribute("href") || "";
            const pageName = decodeURIComponent(href.split("/").pop() || "");
            if (pageName && pageName === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });
    });

    createLanguageSwitcher();
    createZoomControls();
 
    const specialEntries = (SPECIAL_CONTENT[currentPage] || [])
        .map((entry) => {
            const element = document.querySelector(entry.selector);
            if (!element) {
                return null;
            }

            element.setAttribute("data-i18n-special", "");
            return {
                ...entry,
                element,
                original: entry.property === "innerHTML" ? element.innerHTML : element.textContent
            };
        })
        .filter(Boolean);

    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || !normalizeText(node.nodeValue || "")) {
                return NodeFilter.FILTER_REJECT;
            }

            if (
                parent.closest("[data-i18n-skip]") ||
                parent.closest("[data-i18n-special]") ||
                ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)
            ) {
                return NodeFilter.FILTER_REJECT;
            }

            return NodeFilter.FILTER_ACCEPT;
        }
    });

    while (walker.nextNode()) {
        textNodes.push({
            node: walker.currentNode,
            original: walker.currentNode.nodeValue
        });
    }

    const attributeEntries = [];
    document.querySelectorAll("[placeholder], img[alt]").forEach((element) => {
        if (element.closest("[data-i18n-skip]") || element.closest("[data-i18n-special]")) {
            return;
        }

        ["placeholder", "alt"].forEach((attribute) => {
            if (element.hasAttribute(attribute)) {
                attributeEntries.push({
                    element,
                    attribute,
                    original: element.getAttribute(attribute)
                });
            }
        });
    });

    const updateLanguageControls = () => {
        document.querySelectorAll(".nav-toggle").forEach((toggle) => {
            toggle.textContent = currentLanguage === "en" ? "Menu" : "القائمة";
        });

        Object.entries(languageButtons).forEach(([language, button]) => {
            if (!button) {
                return;
            }

            const isActive = language === currentLanguage;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    };

    const updateZoomLabels = () => {
        const labels =
            currentLanguage === "en"
                ? {
                    zoomIn: "Zoom in",
                    zoomOut: "Zoom out",
                    reset: "Reset zoom",
                    level: "Zoom level"
                }
                : {
                    zoomIn: "تكبير",
                    zoomOut: "تصغير",
                    reset: "إعادة الضبط",
                    level: "مستوى التكبير"
                };

        if (zoomControls.in) {
            zoomControls.in.title = labels.zoomIn;
            zoomControls.in.setAttribute("aria-label", labels.zoomIn);
        }

        if (zoomControls.out) {
            zoomControls.out.title = labels.zoomOut;
            zoomControls.out.setAttribute("aria-label", labels.zoomOut);
        }

        if (zoomControls.reset) {
            zoomControls.reset.title = labels.reset;
            zoomControls.reset.setAttribute("aria-label", labels.reset);
        }

        if (zoomControls.value) {
            zoomControls.value.setAttribute("aria-label", `${labels.level}: ${Math.round(currentZoom * 100)}%`);
        }
    };

    const updateZoomControls = () => {
        if (!zoomControls.value) {
            return;
        }

        zoomControls.value.textContent = `${Math.round(currentZoom * 100)}%`;

        if (zoomControls.in) {
            zoomControls.in.disabled = currentZoom >= MAX_ZOOM;
        }

        if (zoomControls.out) {
            zoomControls.out.disabled = currentZoom <= MIN_ZOOM;
        }

        if (zoomControls.reset) {
            zoomControls.reset.disabled = currentZoom === 1;
        }

        updateZoomLabels();
    };

    const setDirection = () => {
        const direction = currentLanguage === "en" ? "ltr" : "rtl";
        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = direction;
        document.body.dataset.language = currentLanguage;
        document.body.dir = direction;

        document.querySelectorAll("input, textarea, select").forEach((field) => {
            field.dir = direction;
        });
    };

    const applyTranslations = () => {
        document.title = currentLanguage === "en" ? translateText(originalTitle) : originalTitle;

        textNodes.forEach(({ node, original }) => {
            if (!node.isConnected) {
                return;
            }

            node.nodeValue =
                currentLanguage === "en"
                    ? preserveWhitespace(original, translateText(original))
                    : original;
        });

        attributeEntries.forEach(({ element, attribute, original }) => {
            if (!element.isConnected) {
                return;
            }

            element.setAttribute(attribute, currentLanguage === "en" ? translateText(original) : original);
        });

        specialEntries.forEach(({ element, property, original, en }) => {
            if (!element.isConnected) {
                return;
            }

            element[property] = currentLanguage === "en" ? en : original;
        });
    };

    function applyZoom(zoomLevel, options = {}) {
        currentZoom = clampZoom(zoomLevel);
        storeZoom(currentZoom);

        if ("zoom" in document.body.style) {
            document.body.style.zoom = String(currentZoom);
            document.documentElement.style.fontSize = "";
        } else {
            document.body.style.zoom = "";
            document.documentElement.style.fontSize = `${Math.round(currentZoom * 100)}%`;
        }

        updateZoomControls();

        if (!options.silent) {
            document.dispatchEvent(
                new CustomEvent("app:zoomchange", {
                    detail: { zoom: currentZoom }
                })
            );
        }
    }

    function applyLanguage(language, options = {}) {
        currentLanguage = language === "en" ? "en" : "ar";
        storeLanguage(currentLanguage);
        setDirection();
        applyTranslations();
        updateLanguageControls();
        updateZoomLabels();

        if (!options.silent) {
            document.dispatchEvent(
                new CustomEvent("app:languagechange", {
                    detail: { language: currentLanguage }
                })
            );
        }
    }

    window.appI18n = {
        getLanguage: () => currentLanguage,
        setLanguage: (language) => applyLanguage(language),
        translate: (value) => (currentLanguage === "en" ? translateText(value) : value)
    };

    applyLanguage(currentLanguage, { silent: true });
    applyZoom(currentZoom, { silent: true });

    document.querySelectorAll("img").forEach((image) => {
        const isHeroImage = image.closest("#hero");
        if (!isHeroImage) {
            image.loading = "lazy";
        }
        image.decoding = "async";
    });

    const revealTargets = document.querySelectorAll(
        "section, .package, .feature, .stadium, .faq-item, .blog-post, .privacy-box"
    );

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealTargets.forEach((target) => {
            target.classList.add("reveal-ready");
            observer.observe(target);
        });
    }
});
