// --- Translation Dictionary ---
const i18n = {
  en: {
    companyName: "Code Sixteen Ninety Seven",
    nav: { home: "Home", about: "About", projects: "Projects", books: "Books", founder: "Founder", contact: "Contact" },
    header: { requestService: "Request a Service" },
    hero: {
      tagline: "Building digital solutions that matter.",

      scroll: "Scroll Down"
    },
    about: {
      title: "Why Code 16.97?",
      desc: "The name Code 16.97 is inspired by Surah An-Nahl, Chapter 16, Verse 97: “Whoever does good, whether male or female, while being a believer, We will surely grant them a good life, and We will certainly reward them according to the best of what they used to do.” To me, this verse is more than a meaningful passage. It is a principle I choose to live by: to do good, to pursue excellence in what I do, and to make what I build meaningful and valuable. This is where 16:97 comes from — a constant reminder that excellence in our work is part of the journey, and that what we build today should leave a positive impact. In every line of code, every lesson, and every project — the goal is to build with purpose and excellence."
    },
    projects: {
      title: "Projects",
      details: {
        diabetes: {
          title: "Diabetes Platform",
          desc: "A digital platform that helps people with diabetes track and organize their health data easily: blood sugar and insulin readings, medical notes, lab tests, and appointments. It connects patients directly with their doctor, who can see readings instantly, add comments, and follow up day by day.",
          tags: [],
          buttons: [
            { label: "Demo link - Arabic / English version", url: "https://diyabet-ar.vercel.app/index.html" }
          ]
        },
        diabetesTurkish: {
          title: "Diabetes Platform (Turkish Version)",
          desc: "A digital platform that helps people with diabetes track and organize their health data easily: blood sugar and insulin readings, medical notes, lab tests, and appointments. It connects patients directly with their doctor, who can see readings instantly, add comments, and follow up day by day.",
          tags: [],
          buttons: [
            { label: "Demo link - Turkish version", url: "https://diyabetliyim.vercel.app/index.html" }
          ]
        },
        alnandeha: {
          title: "Alnandeha",
          desc: "A Syrian food ordering and delivery platform with a dedicated interface for every role: customers order and track their orders, sellers manage their menus and orders, drivers pick up and deliver, accountants follow payments and accounts, and the admin controls the whole system from one dashboard.",
          tags: [],
          buttons: [
            { label: "Demo link", url: "https://alnandeha-demo-web.onrender.com" }
          ]
        },
        itqan: {
          title: "Itqan (إتقان)",
          desc: "A complete learning platform for an educational institute in Syria, built for Grade 9 and Baccalaureate (scientific and literary) students. A web app that looks and feels like a mobile app.",
          tags: ["In progress"],
          features: [
            "AI-generated comprehension questions for every lesson and subject",
            "Lessons unlock in order, with a progress bar and weak-point tracking",
            "Past national exam questions and teacher-made tests",
            "Dashboards for students, teachers, parents, and the institute admin",
            "Parents follow their child's progress and teacher evaluations",
            "Flexible subscriptions: full package or single subjects"
          ],
          buttons: [
            { label: "Coming soon", url: "#", disabled: true }
          ]
        }
      },
    },
    books: {
      title: "Books",
      items: {
        book1: {
          title: "C++ syntax",
          desc: "C++ syntax explained from scratch in Arabic, step by step, with practical examples for every lesson.",
          amazonLabel: "Order from Amazon"
        },
        book2: {
          title: "Algorithms & Programming Problems (Part 1)",
          desc: "Structured problem solving: thinking, algorithm, flowchart, code, and why the solution works — with practice problems.",
          amazonLabel: "Coming soon on Amazon"
        },
        book3: {
          title: "Completing the language (advanced C++)",
          desc: "Completing C++ with advanced topics and detailed, in-depth explanations.",
          amazonLabel: "Coming soon on Amazon"
        },
        book4: {
          title: "Algorithms & Programming Problems (Part 2)",
          desc: "More structured problem solving at a higher level: thinking, algorithm, flowchart, code, and why the solution works — with practice problems built on advanced C++.",
          amazonLabel: "Coming soon on Amazon"
        }
      }
    },
      leadership: {
        title: "About Me",
        oula: {
          name: "Ola Abd Almoty",
          title: "Software Engineer & Programming Educator",
          bio: "I’m Ola Abd Almoty, a Software Engineer with around five years of experience in software development and building digital solutions. I have worked on diverse projects with different companies and have also trained and taught students programming in Türkiye. Today, I am building Code 16.97 as an educational and technology brand that brings together software development and programming education. I write programming books in Arabic, create practical educational content, and develop websites, web applications, and digital solutions for real-world needs. I believe programming is not about memorizing code. It is about understanding problems, analyzing them, and building the right solutions. Code Smart, Not Hard."
        },

      },
    contact: {
      title: "Contact",
      form: {
        name: "Name",
        service: "Service",
        services: {
          websiteDevelopment: "Website Development",
          training: "Training",
          bookInquiry: "Book Inquiry"
        },
        email: "Email",
        message: "Message",
        send: "Send"
      },
      success: "Thank you! Your message has been sent."
    },
        service: {
          form: {
            name: "Full Name",
            service: "Service you want",
            note: "Note (optional)",
            email: "Email"
          },
          // ...existing keys...
        },
    service: {
      step1: "Choose project type:",
      select: "Select type...",
      types: {
        website: "Website",
        webapp: "Web Application",
        mobile: "Mobile App",
        uiux: "UI/UX Design",
        custom: "Custom System"
      },
      step2: "Describe the project you need:",
      step3: "Contact number:",
      prev: "Back",
      next: "Next",
      submit: "Submit",
      success: "Request submitted! We will contact you soon."
    }
  },
  ar: {
    companyName: "Code Sixteen Ninety Seven",
    nav: { home: "الرئيسية", about: "من نحن", projects: "المشاريع", books: "الكتب", founder: "المؤسس", contact: "تواصل" },
    header: { requestService: "طلب خدمة" },
    hero: {
      tagline: "نبني حلولاً رقمية تحدث فرقاً.",
      scroll: "مرر للأسفل"
    },
    about: {
      title: "لماذا Code 16.97؟",
      desc: "استُلهم اسم Code 16.97 من سورة النحل، السورة رقم 16، والآية 97: ﴿مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ﴾ هذه الآية بالنسبة لي ليست مجرد آية أُعجبت بمعناها، بل مبدأ أختاره لنظام حياتي: أن يكون العمل صالحًا، وأن يُؤدّى بإتقان، وأن يكون لكل ما نبنيه معنى وقيمة. ومن هنا جاء اسم 16:97، ليكون تذكيرًا دائمًا بأن الإتقان في العمل هو جزء من الطريق، وأن ما نبنيه اليوم يجب أن يحمل أثرًا طيبًا. في كل سطر كود، وفي كل درس، وفي كل مشروع — نطمح أن يكون العمل متقنًا وذا معنى."
    },
    projects: {
      title: "المشاريع",
      details: {
        diabetes: {
          title: "منصة السكري(النسخة العربية/ الانجليزية)",
          desc: "منصة رقمية تساعد مرضى السكري على متابعة بياناتهم الصحية وتنظيمها بسهولة: تسجيل قراءات السكر والأنسولين، والملاحظات الطبية، والتحاليل، والمواعيد. تربط المريض بطبيبه مباشرة، فيرى الطبيب القراءات فوراً ويعلّق عليها ويتابع الحالة أولاً بأول.",
          tags: [],
          buttons: [
            { label: "رابط تجريبي - النسخة العربية / الإنجليزية", url: "https://diyabet-ar.vercel.app/index.html" }
          ]
        },
        diabetesTurkish: {
          title: "منصة السكري (النسخة التركية)",
          desc: "منصة رقمية تساعد مرضى السكري على متابعة بياناتهم الصحية وتنظيمها بسهولة: تسجيل قراءات السكر والأنسولين، والملاحظات الطبية، والتحاليل، والمواعيد. تربط المريض بطبيبه مباشرة، فيرى الطبيب القراءات فوراً ويعلّق عليها ويتابع الحالة أولاً بأول.",
          tags: [],
          buttons: [
            { label: "رابط تجريبي - النسخة التركية", url: "https://diyabetliyim.vercel.app/index.html" }
          ]
        },
        alnandeha: {
          title: "عالندهة",
          desc: "منصة سورية لطلب الطعام وتوصيله، فيها واجهة خاصة لكل دور: الزبون يطلب ويتابع طلبه، والبائع يدير قائمته وطلباته، والسائق يستلم الطلبات ويوصلها، والمحاسب يتابع الحسابات والمدفوعات، والأدمن يتحكم بكامل النظام من لوحة تحكم واحدة.",
          tags: [],
          buttons: [
            { label: "رابط تجريبي", url: "https://alnandeha-demo-web.onrender.com" }
          ]
        },
        itqan: {
          title: "إتقان",
          desc: "منصة تعليمية متكاملة لمعهد تعليمي في سوريا، مخصّصة لطلاب التاسع والبكالوريا (علمي وأدبي). تطبيق ويب بتجربة وشكل تطبيق موبايل.",
          tags: ["قيد العمل"],
          features: [
            "أسئلة فهم مولّدة بالذكاء الاصطناعي لكل درس ولكل مادة",
            "فتح الدروس بالتسلسل مع شريط تقدّم وتحديد نقاط الضعف",
            "أسئلة دورات سابقة واختبارات يضيفها المدرّسون",
            "لوحات تحكّم للطالب والمدرّس والأهل وإدارة المعهد",
            "متابعة الأهل لتقدّم أبنائهم وتقييمات المدرّسين",
            "اشتراكات مرنة: باقة كاملة أو مواد منفردة"
          ],
          buttons: [
            { label: "قريباً", url: "#", disabled: true }
          ]
        }
      },
    },
    books: {
      title: "الكتب",
      items: {
        book1: {
          title: "قواعد لغة C++",
          desc: "شرح قواعد لغة C++ من الصفر بالعربي، خطوة بخطوة، مع أمثلة عملية لكل درس.",
          amazonLabel: "اطلب من أمازون"
        },
        book2: {
          title: "الخوارزميات والمسائل البرمجية (الجزء الأول)",
          desc: "حل المسائل البرمجية بطريقة منظمة: التفكير، الخوارزمية، المخطط، الكود، ولماذا يعمل الحل، مع مسائل للتدريب.",
          amazonLabel: "قريباً على أمازون"
        },
        book3: {
          title: "استكمال لغة C++ (مواضيع متقدمة)",
          desc: "استكمال لغة C++ بمواضيع متقدمة وشرح مفصّل وموسّع.",
          amazonLabel: "قريباً على أمازون"
        },
        book4: {
          title: "الخوارزميات ومسائل البرمجة (الجزء الثاني)",
          desc: "حل منظّم لمسائل بمستوى أعلى: التفكير، الخوارزمية، المخطط التدفقي، الكود، ولماذا يعمل الحل — مع مسائل للتدريب باستخدام C++ المتقدمة.",
          amazonLabel: "قريباً على أمازون"
        }
      }
    },
      leadership: {
        title: "نبذة عني",
        oula: {
          name: "علا عبد المعطي",
          title: "مهندسة برمجيات ومدرّبة برمجة",
          bio: "أنا علا عبد المعطي، مهندسة برمجيات بخبرة تمتد لنحو خمس سنوات في تطوير البرمجيات وبناء الحلول الرقمية. عملت على مشاريع متنوعة مع شركات مختلفة، كما خضت تجربة تدريب وتعليم البرمجة للطلاب في تركيا. أعمل اليوم على تطوير Code 16.97 كبراند تعليمي وتقني يجمع بين تطوير البرمجيات والتعليم. أكتب كتبًا لتعليم البرمجة باللغة العربية، وأقدّم محتوى تعليميًا عمليًا، وأطوّر مواقع وتطبيقات وحلولًا رقمية تلبي احتياجات حقيقية. أؤمن أن البرمجة لا تتعلق بحفظ الأكواد، بل بفهم المشكلة، وتحليلها، وبناء الحل المناسب لها. Code Smart, Not Hard."
        },

      },
    contact: {
      title: "تواصل",
      form: {
        name: "الاسم",
        service: "الخدمة",
        services: {
          websiteDevelopment: "تطوير موقع",
          training: "تدريب",
          bookInquiry: "استفسار عن الكتاب"
        },
        email: "البريد الإلكتروني",
        message: "الرسالة",
        send: "إرسال"
      },
      success: "شكراً لك! تم إرسال رسالتك."
    },
        service: {
          form: {
            name: "الاسم الكامل",
            service: "الخدمة المطلوبة",
            note: "ملاحظة (اختياري)",
            email: "البريد الإلكتروني"
          },
          // ...existing keys...
        },
    service: {
      step1: "اختر نوع المشروع:",
      select: "اختر النوع...",
      types: {
        website: "موقع إلكتروني",
        webapp: "تطبيق ويب",
        mobile: "تطبيق موبايل",
        uiux: "تصميم واجهات",
        custom: "نظام مخصص"
      },
      step2: "صف المشروع المطلوب:",
      step3: "رقم التواصل:",
      prev: "السابق",
      next: "التالي",
      submit: "إرسال",
      success: "تم إرسال الطلب! سنتواصل معك قريباً."
    }
  },
  tr: {
    companyName: "Code Sixteen Ninety Seven",
    nav: { home: "Anasayfa", about: "Hakkımızda", projects: "Projeler", books: "Kitaplar", founder: "Kurucu", contact: "İletişim" },
    header: { requestService: "Hizmet Talebi" },
    hero: {
      tagline: "Fark yaratan dijital çözümler üretiyoruz.",
      scroll: "Aşağı Kaydır"
    },
    about: {
      title: "Neden Code 16.97?",
      desc: "Code 16.97 adı, Nahl Suresi'nin 16. suresi ve 97. ayetinden ilham alınmıştır: “Erkek veya kadın, kim iman etmiş olarak iyi işler yaparsa, ona mutlaka güzel bir hayat yaşatacağız ve onları yaptıklarının en güzeliyle mükâfatlandıracağız.” Bu ayet benim için sadece güzel bir anlam taşıyan bir ayet değil; hayatımda benimsediğim bir ilkedir: iyilik yapmak, yaptığım işi en iyi şekilde gerçekleştirmeye çalışmak ve ortaya anlamlı ve değerli işler koymak. 16:97 ismi de buradan gelir. Yaptığımız işte gösterdiğimiz özenin ve mükemmelliğin yolculuğun bir parçası olduğunu ve bugün inşa ettiklerimizin güzel bir iz bırakması gerektiğini hatırlatır. Her kod satırında, her derste ve her projede — amaç, anlam ve özenle üretmektir."
    },
    projects: {
      title: "Projeler",
      details: {
        diabetes: {
          title: "Diyabet Platformu",
          desc: "Diyabet hastalarının sağlık verilerini kolayca takip edip düzenlemelerine yardımcı olan dijital bir platform: kan şekeri ve insülin ölçümleri, tıbbi notlar, tahliller ve randevular. Hastayı doğrudan doktoruna bağlar; doktor ölçümleri anında görür, yorum yapar ve takibi günlük olarak sürdürür.",
          tags: [],
          buttons: [
            { label: "Demo bağlantısı - Arapça / İngilizce sürüm", url: "https://diyabet-ar.vercel.app/index.html" }
          ]
        },
        diabetesTurkish: {
          title: "Diyabet Platformu (Türkçe Sürüm)",
          desc: "Diyabet hastalarının sağlık verilerini kolayca takip edip düzenlemelerine yardımcı olan dijital bir platform: kan şekeri ve insülin ölçümleri, tıbbi notlar, tahliller ve randevular. Hastayı doğrudan doktoruna bağlar; doktor ölçümleri anında görür, yorum yapar ve takibi günlük olarak sürdürür.",
          tags: [],
          buttons: [
            { label: "Demo bağlantısı - Türkçe sürüm", url: "https://diyabetliyim.vercel.app/index.html" }
          ]
        },
        alnandeha: {
          title: "Alnandeha",
          desc: "Her rol için ayrı arayüzü olan Suriyeli bir yemek siparişi ve teslimat platformu: müşteri sipariş verir ve takip eder, satıcı menüsünü ve siparişlerini yönetir, sürücü siparişleri teslim alıp ulaştırır, muhasebeci ödemeleri ve hesapları izler, yönetici ise tüm sistemi tek bir panelden kontrol eder.",
          tags: [],
          buttons: [
            { label: "Demo bağlantısı", url: "https://alnandeha-demo-web.onrender.com" }
          ]
        },
        itqan: {
          title: "Itqan (إتقان)",
          desc: "Suriye'deki bir eğitim kurumu için 9. sınıf ve Bakalorya (sayısal ve sözel) öğrencilerine yönelik kapsamlı bir öğrenme platformu. Mobil uygulama deneyimi sunan bir web uygulaması.",
          tags: ["Geliştiriliyor"],
          features: [
            "Her ders ve konu için yapay zekâ ile üretilen anlama soruları",
            "Sırayla açılan dersler, ilerleme çubuğu ve zayıf nokta takibi",
            "Geçmiş sınav soruları ve öğretmen testleri",
            "Öğrenci, öğretmen, veli ve yönetici panelleri",
            "Velilerin çocuklarının ilerlemesini ve öğretmen değerlendirmelerini takip etmesi",
            "Esnek abonelik: tam paket veya tek ders"
          ],
          buttons: [
            { label: "Yakında", url: "#", disabled: true }
          ]
        }
      },
    },
    books: {
      title: "Kitaplar",
      items: {
        book1: {
          title: "C++ Söz Dizimi",
          desc: "C++ söz dizimi sıfırdan, Arapça, adım adım ve her derste pratik örneklerle.",
          amazonLabel: "Amazon'dan Sipariş Ver"
        },
        book2: {
          title: "Algoritmalar ve Programlama Problemleri (1. Bölüm)",
          desc: "Düzenli problem çözme: düşünme, algoritma, akış şeması, kod ve çözümün neden çalıştığı — alıştırma problemleriyle.",
          amazonLabel: "Yakında Amazon'da"
        },
        book3: {
          title: "C++ Dilini Tamamlama (İleri Seviye C++)",
          desc: "İleri seviye konularla ve ayrıntılı açıklamalarla C++'ı tamamlama.",
          amazonLabel: "Yakında Amazon'da"
        },
        book4: {
          title: "Algoritmalar ve Programlama Problemleri (2. Kısım)",
          desc: "Daha ileri seviyede yapılandırılmış problem çözme: düşünme, algoritma, akış şeması, kod ve çözümün neden çalıştığı — ileri C++ ile alıştırma problemleri.",
          amazonLabel: "Yakında Amazon'da"
        }
      }
    },
      leadership: {
        title: "Hakkımda",
        oula: {
          name: "Ola Abd Almoty",
          title: "Yazılım Mühendisi ve Programlama Eğitmeni",
          bio: "Ben Ola Abd Almoty. Yazılım geliştirme ve dijital çözümler geliştirme alanında yaklaşık beş yıllık deneyime sahip bir Yazılım Mühendisiyim. Farklı şirketlerle çeşitli projelerde çalıştım ve Türkiye’de öğrencilere programlama eğitimi ve uygulamalı eğitimler verdim. Bugün Code 16.97 markasını yazılım geliştirme ve programlama eğitimini bir araya getiren eğitim ve teknoloji odaklı bir marka olarak geliştiriyorum. Arapça programlama kitapları yazıyor, uygulamalı eğitim içerikleri hazırlıyor ve gerçek ihtiyaçlara yönelik web siteleri, web uygulamaları ve dijital çözümler geliştiriyorum. Programlamanın kod ezberlemekten ibaret olmadığına inanıyorum. Önemli olan problemi anlamak, analiz etmek ve doğru çözümü geliştirmektir. Code Smart, Not Hard."
        },

      },
    contact: {
      title: "İletişim",
      form: {
        name: "Ad",
        service: "Hizmet",
        services: {
          websiteDevelopment: "Web Sitesi Geliştirme",
          training: "Eğitim",
          bookInquiry: "Kitap Hakkında Bilgi"
        },
        email: "E-posta",
        message: "Mesaj",
        send: "Gönder"
      },
      success: "Teşekkürler! Mesajınız gönderildi."
    },
        service: {
          form: {
            name: "Ad Soyad",
            service: "İstediğiniz hizmet",
            note: "Not (isteğe bağlı)",
            email: "E-posta"
          },
          // ...existing keys...
        },
    service: {
      step1: "Proje türünü seçin:",
      select: "Tür seçin...",
      types: {
        website: "Web Sitesi",
        webapp: "Web Uygulaması",
        mobile: "Mobil Uygulama",
        uiux: "UI/UX Tasarımı",
        custom: "Özel Sistem"
      },
      step2: "İhtiyacınız olan projeyi açıklayın:",
      step3: "İletişim numarası:",
      prev: "Geri",
      next: "İleri",
      submit: "Gönder",
      success: "Talebiniz alındı! Yakında sizinle iletişime geçeceğiz."
    }
  }
};

// --- Language State ---
let currentLang = "en";

// --- Helper: Update all i18n texts ---
function updateTexts() {
  const dict = i18n[currentLang];
  // Text content
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const keys = el.getAttribute("data-i18n").split(".");
    let val = dict;
    for (const k of keys) val = val && val[k];
    if (val) el.textContent = val;
  });
  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const keys = el.getAttribute("data-i18n-placeholder").split(".");
    let val = dict;
    for (const k of keys) val = val && val[k];
    if (val) el.placeholder = val;
  });
  // Project cards (re-render for language)
  renderProjects();
  renderBooks();
  // Footer
  document.getElementById("footerText").textContent =
    `© ${new Date().getFullYear()} ${dict.companyName}. ${currentLang === "ar" ? "جميع الحقوق محفوظة." : currentLang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}`;
  // Direction
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
}

// --- Language Switcher ---
document.getElementById("lang-switcher").addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    currentLang = e.target.getAttribute("data-lang");
    document.querySelectorAll(".lang-switcher button").forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    updateTexts();
  }
});

// --- Sticky Header Glass Effect ---
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 30) header.classList.add("glass");
  else header.classList.remove("glass");
});

// --- Smooth Scroll for Nav Links ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// --- Section Reveal on Scroll ---
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// --- Hero: Scroll Down Button ---
document.getElementById("scrollDown").addEventListener("click", () => {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

// --- Hero: Animated Particles (lightweight) ---
const canvas = document.getElementById("particles");
function resizeParticles() {
  canvas.width = window.innerWidth;
  canvas.height = document.getElementById("hero").offsetHeight;
}
window.addEventListener("resize", resizeParticles);
let particles = [];
function createParticles() {
  particles = [];
  for (let i = 0; i < 32; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 2.5,
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2,
      alpha: 0.15 + Math.random() * 0.15
    });
  }
}
function drawParticles() {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
    ctx.fillStyle = `rgba(247,185,201,${p.alpha})`;
    ctx.shadowColor = "#f7b9c9";
    ctx.shadowBlur = 8;
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  }
  requestAnimationFrame(drawParticles);
}
resizeParticles();
createParticles();
drawParticles();
window.addEventListener("resize", () => {
  resizeParticles();
  createParticles();
});

// --- Projects Data ---
const projectsData = [
  {
    key: "diabetes",
    img: "media/arabic.png"
  },
  {
    key: "diabetesTurkish",
    img: "media/turk (1).png"
  },
  {
    key: "alnandeha",
    img: "media/اللوغو — على تركواز غامق@1x.png"
  },
  {
    key: "itqan",
    img: "media/شعار إتقان المطرّز على قماش داكن.png"
  }
];

const booksData = [
  {
    key: "book1",
    cover: "media/Book1_3D_mockup.png",
    amazonUrl: "https://www.amazon.com/gp/product/B0HVR6DY4T?ref_=dbs_m_mng_rwt_calw_tkin_0&storeType=ebooks#detailBullets_feature_div"
  },
  { key: "book2", cover: "media/Book2_3D_mockup.png" },
  { key: "book3", cover: "media/Book3_3D_mockup.png" },
  { key: "book4", cover: "media/Book4_3D_mockup.png" }
];

// --- Render Projects Grid ---
function renderProjects() {
  const dict = i18n[currentLang].projects.details;
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  projectsData.forEach(proj => {
    const p = dict[proj.key];
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-img">${proj.img ? `<img src="${proj.img}" alt="${p.title}" style="width:100%;height:100%;object-fit:contain;max-height:120px;">` : ""}</div>
      <div class="project-content">
        <div>
          <div class="project-title">${p.title}</div>
          <div class="project-desc">${p.desc}${p.notePosition === "description" ? `<br><small>${p.note}</small>` : ""}</div>
          <div class="project-tags">
            ${p.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}
          </div>
          ${p.features ? `<ul class="project-desc">${p.features.map(feature => `<li>${feature}</li>`).join("")}</ul>` : ""}
        </div>
        <div class="project-actions">
          <div style="text-align:right;">
            ${p.buttons.map(button => `<button type="button" class="project-details-btn" data-url="${button.url}" ${button.disabled ? "disabled" : ""}>${button.label}</button>`).join(" ")}
            ${p.notePosition === "button" ? `<br><small>${p.note}</small>` : ""}
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  document.querySelectorAll(".project-details-btn").forEach(btn => {
    btn.onclick = function() {
      window.open(this.getAttribute("data-url"), "_blank", "noopener,noreferrer");
    };
  });
}
renderProjects();

// --- Render Books Grid ---
function renderBooks() {
  const dict = i18n[currentLang].books.items;
  const grid = document.getElementById("booksGrid");
  grid.innerHTML = "";
  booksData.forEach(book => {
    const details = dict[book.key];
    const coverMarker = book.key === "book2"
      ? "<!-- COVER_BOOK_2 -->"
      : book.key === "book3" ? "<!-- COVER_BOOK_3 -->"
        : book.key === "book4" ? "<!-- COVER_BOOK_4 -->" : "";
    const cover = `${coverMarker}<img src="${book.cover}" alt="${book.key === "book1" ? details.title : ""}" style="width:100%;height:100%;object-fit:contain;max-height:120px;">`;
    const amazonButton = book.amazonUrl
      ? `<!-- AMAZON_LINK_BOOK_1 --><button type="button" class="project-details-btn book-amazon-btn" data-url="${book.amazonUrl}">${details.amazonLabel}</button>`
      : book.key === "book2"
        ? `<!-- AMAZON_LINK_BOOK_2 --><button type="button" class="project-details-btn book-amazon-btn" disabled>${details.amazonLabel}</button>`
        : book.key === "book3"
          ? `<!-- AMAZON_LINK_BOOK_3 --><button type="button" class="project-details-btn book-amazon-btn" disabled>${details.amazonLabel}</button>`
          : `<!-- AMAZON_LINK_BOOK_4 --><button type="button" class="project-details-btn book-amazon-btn" disabled>${details.amazonLabel}</button>`;
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-img">${cover}</div>
      <div class="project-content">
        <div>
          <div class="project-title">${details.title}</div>
          <div class="project-desc">${details.desc}</div>
          <div class="project-tags"></div>
        </div>
        <div class="project-actions">${amazonButton}</div>
      </div>
    `;
    grid.appendChild(card);
  });
  document.querySelectorAll(".book-amazon-btn[data-url]").forEach(btn => {
    btn.onclick = function() {
      window.open(this.getAttribute("data-url"), "_blank", "noopener,noreferrer");
    };
  });
}
renderBooks();

// --- Project Modal ---
function showProjectModal(key) {
  const dict = i18n[currentLang].projects.details[key];
  const modal = document.getElementById("projectModal");
  document.getElementById("modalProjectContent").innerHTML = `
    <h3 style="margin-top:0">${dict.title}</h3>
    <p>${dict.desc}</p>
    <div class="project-tags" style="margin-bottom:1.2rem;">
      ${dict.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}
    </div>
    <button class="btn-glow" onclick="document.getElementById('projectModal').classList.remove('active')">${currentLang === "ar" ? "إغلاق" : currentLang === "tr" ? "Kapat" : "Close"}</button>
  `;
  modal.classList.add("active");
}
document.getElementById("closeProjectModal").onclick = () => {
  document.getElementById("projectModal").classList.remove("active");
};
window.onclick = function(e) {
  if (e.target.classList.contains("modal")) e.target.classList.remove("active");
};

// --- Contact Form: Send admin + auto-reply emails via EmailJS ---
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const params = {
    name: document.getElementById("contactName").value,
    email: document.getElementById("contactEmail").value,
    service: document.getElementById("contactService").value,
    message: document.getElementById("contactMessage").value
  };

  // 1️⃣ Send to admin (Contact Us template)
  emailjs.send(
    "service_r5fj15v",
    "template_145yz56",
    params
  ).then(() => {
    // 2️⃣ Auto-reply to customer (Auto-Reply template)
    return emailjs.send(
      "service_r5fj15v",
      "template_n3ogb2t",
      params
    );
  }).then(() => {
    showToast("contactToast", i18n[currentLang].contact.success);
    contactForm.reset();
  }).catch(error => {
    console.error("EmailJS Error:", error);
    showToast("contactToast", "Something went wrong. Please try again.");
  });
});

// --- Toast Message ---
function showToast(id, msg) {
  const toast = document.getElementById(id);
  toast.textContent = msg;
  toast.classList.add("active");
  setTimeout(() => toast.classList.remove("active"), 3200);
}

// --- Request Service Modal Wizard ---
const serviceModal = document.getElementById("serviceModal");
const serviceBtn = document.getElementById("requestServiceBtn");
const closeServiceModal = document.getElementById("closeServiceModal");
const serviceForm = document.getElementById("serviceForm");
const steps = Array.from(serviceForm.querySelectorAll(".modal-step"));
let currentStep = 0;
function showStep(idx) {
  steps.forEach((step, i) => step.style.display = i === idx ? "" : "none");
  document.getElementById("prevStep").style.display = idx === 0 ? "none" : "";
  document.getElementById("nextStep").style.display = idx < steps.length - 1 ? "" : "none";
  document.getElementById("submitService").style.display = idx === steps.length - 1 ? "" : "none";
}
serviceBtn.onclick = () => {
  serviceModal.classList.add("active");
  currentStep = 0;
  showStep(currentStep);
  serviceForm.reset();
  serviceForm.querySelectorAll(".form-error").forEach(el => el.textContent = "");
};
closeServiceModal.onclick = () => serviceModal.classList.remove("active");
document.getElementById("prevStep").onclick = () => {
  if (currentStep > 0) showStep(--currentStep);
};
document.getElementById("nextStep").onclick = () => {
  // Validate current step
  const step = steps[currentStep];
  step.querySelectorAll(".form-error").forEach(el => el.textContent = "");
  let valid = true;
  if (currentStep === 0) {
    const val = document.getElementById("serviceName").value.trim();
    if (!val) {
      valid = false;
      step.querySelector(".form-error").textContent = "*";
    }
  }
  if (currentStep === 1) {
    const val = document.getElementById("serviceTypeText").value.trim();
    if (!val) {
      valid = false;
      step.querySelector(".form-error").textContent = "*";
    }
  }
  if (currentStep === 2) {
    // Note is optional, skip validation
  }
  if (currentStep === 3) {
    const val = document.getElementById("serviceEmail").value.trim();
    if (!val || !/^\S+@\S+\.\S+$/.test(val)) {
      valid = false;
      step.querySelector(".form-error").textContent = "*";
    }
  }
  if (valid) {
    if (currentStep === 3) {
      // Show summary
      const name = document.getElementById("serviceName").value.trim();
      const service = document.getElementById("serviceTypeText").value.trim();
      const note = document.getElementById("serviceNote").value.trim();
      const email = document.getElementById("serviceEmail").value.trim();
      document.getElementById("serviceSummary").innerHTML = `
        <b>${name}</b><br>
        <span>${service}</span><br>
        <span>${note}</span><br>
        <span>${email}</span>
      `;
    }
    if (currentStep < steps.length - 1) showStep(++currentStep);
  }
};
serviceForm.onsubmit = function(e) {
  e.preventDefault();
  const params = {
    name: document.getElementById("serviceName").value,
    service: document.getElementById("serviceTypeText").value,
    note: document.getElementById("serviceNote").value,
    email: document.getElementById("serviceEmail").value
  };
  // 1️⃣ Send to admin
  emailjs.send(
    "service_r5fj15v",
    "template_145yz56",
    params
  ).then(() => {
    // 2️⃣ Auto-reply to customer
    return emailjs.send(
      "service_r5fj15v",
      "template_n3ogb2t",
      params
    );
  }).then(() => {
    showToast("serviceToast", i18n[currentLang].service.success);
    serviceForm.reset();
    setTimeout(() => serviceModal.classList.remove("active"), 1800);
  }).catch(error => {
    console.error("EmailJS Error:", error);
    showToast("serviceToast", "Something went wrong. Please try again.");
  });
};

// --- Also open service modal from hero (optional) ---
document.querySelectorAll('[data-i18n="header.requestService"]').forEach(btn => {
  btn.addEventListener('click', () => {
    serviceModal.classList.add("active");
    currentStep = 0;
    showStep(currentStep);
    serviceForm.reset();
    serviceForm.querySelectorAll(".form-error").forEach(el => el.textContent = "");
  });
});

// --- Multi-language: update texts only (no select options) ---
function updateAll() {
  updateTexts();
}
updateAll();

// --- On language change, update texts only ---
document.getElementById("lang-switcher").addEventListener("click", updateAll);

// --- On load, set footer year and initial texts ---
document.addEventListener("DOMContentLoaded", updateAll);

// --- Mobile Hamburger Menu Dropdown ---
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenuDropdown = document.getElementById("mobileMenuDropdown");
if (mobileMenuBtn && mobileMenuDropdown) {
  mobileMenuBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    mobileMenuDropdown.classList.toggle("open");
    mobileMenuBtn.classList.toggle("active");
  });
  // Hide dropdown when clicking outside
  document.addEventListener("click", function(e) {
    if (!mobileMenuDropdown.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mobileMenuDropdown.classList.remove("open");
      mobileMenuBtn.classList.remove("active");
    }
  });
  // Hide dropdown after clicking a link
  mobileMenuDropdown.querySelectorAll(".mobile-menu-link").forEach(link => {
    link.addEventListener("click", function() {
      mobileMenuDropdown.classList.remove("open");
      mobileMenuBtn.classList.remove("active");
    });
  });
}