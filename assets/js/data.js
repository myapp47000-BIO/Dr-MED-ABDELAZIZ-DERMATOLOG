/* ==========================================================================
   عيادة الحكيم عبد العزيز م — بيانات العيادة والخدمات
   البيانات الأساسية مستخرجة من تطبيق العيادة الرسمي على Jotform
   (المعرّف 233532896322560) ويمكن تعديلها من هذا الملف فقط.
   ========================================================================== */
window.HAKIM = {
  meta: {
    version: "1.1.23",
    lastReviewed: "2026-12-03",
    source: "https://www.jotform.com/app/233532896322560"
  },

  clinic: {
    name: "عيادة الحكيم عبد العزيز م، أخصائي الأمراض الجلدية والتناسلية والليزر",
    fullName: "عيادة طب وجراحة الجلد الحكيم عبد العزيز محمد",
    doctor: "د. عبد العزيز محمد",
    city: "غرداية، الجزائر",
    addressShort: "غرداية، الجزائر",
    addressLine: "عيادة الحكيم عبد العزيز م، أخصائي الأمراض الجلدية والتناسلية والليزر — غرداية، الجزائر",
    phoneDisplay: "029 58 68 68",
    phoneRaw: "+21329586868",
    mobileDisplay: "0799 60 56 13",
    mobileRaw: "+213799605613",
    whatsapp: "213799605613",
    email: "dermamed47000@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=100089484260301",
    geo: { lat: 32.48786, lng: 3.68092 },
    mapEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=3.6649%2C32.4809%2C3.6969%2C32.4949&layer=mapnik&marker=32.48786%2C3.68092",
    mapLink:
      "https://maps.app.goo.gl/TLqCYdouyLeLRmDK8",
    hours: {
      opens: "08:30",
      closes: "14:00",
      closedDay: 5,
      label: "السبت – الخميس",
      timeLabel: "08:30 – 14:00",
      note: "الجمعة مغلق"
    },
    bookingRelease: {
      days: [6, 2],
      time: "08:00",
      label: "كل سبت وثلاثاء على الساعة 08:00"
    },
    bookingEndpoint: ""
  },

  services: [
    {
      id: "consultation",
      name: "استشارة جلدية ومتابعة",
      shortName: "استشارة ومتابعة",
      icon: "stethoscope",
      duration: 15,
      mode: "online",
      desc: "تشخيص وعلاج أمراض الجلد ومتابعة نتائج العلاج. احجز بالتطبيق واختر الطبيب.",
      tags: ["تشخيص", "علاج", "متابعة"],
      accent: "mint",
      images: [
        {
          src: "assets/img/services/consultation.jpg",
          width: 605,
          height: 404,
          alt: "طبيب يشرح نتائج الفحص لمريض داخل عيادة الحكيم عبد العزيز م",
          caption: "استشارة جلدية: مناقشة نتائج الفحص ووضع خطة العلاج"
        }
      ]
    },
    {
      id: "hair",
      name: "علاج تساقط الشعر",
      shortName: "تساقط الشعر",
      icon: "leaf",
      duration: 20,
      mode: "online",
      desc: "تشخيص أسباب التساقط ووضع خطة علاج تجمع بين الأدوية والجلسات الداعمة. احجز بالتطبيق واختر الطبيب.",
      tags: ["تشخيص", "جلسات", "عناية"],
      accent: "mint",
      images: [
        {
          src: "assets/img/services/hair-trichoscope.jpg",
          alt: "جهاز Trichoscope لفحص الشعر وفروة الرأس في عيادة الحكيم عبد العزيز م",
          caption: "فحص دقيق للشعر وفروة الرأس بجهاز Trichoscope"
        }
      ]
    },
    {
      id: "mesotherapy-hair",
      name: "الميزوثيرابي لعلاج تساقط الشعر (Mésotherapy)",
      shortName: "ميزوثيرابي الشعر",
      icon: "syringe",
      duration: 30,
      mode: "contact",
      desc: "جلسات ميزوثيرابي لفروة الرأس لتحفيز البصيلات وتقوية الشعر والحد من التساقط، بمواد علاجية مختارة حسب الحالة.",
      tags: ["Mésotherapy", "تساقط الشعر", "فروة الرأس"],
      accent: "teal",
      images: [
        {
          src: "assets/img/services/mesotherapy.jpg",
          width: 1000,
          height: 750,
          alt: "جلسة ميزوثيرابي لعلاج تساقط الشعر في عيادة الحكيم عبد العزيز م",
          caption: "الميزوثيرابي لفروة الرأس لتحفيز البصيلات والحد من تساقط الشعر"
        }
      ]
    },
    {
      id: "phototherapy",
      name: "العلاج الضوئي",
      shortName: "علاج ضوئي",
      icon: "sun",
      duration: 20,
      mode: "contact",
      desc: "جلسات علاج ضوئي بالأشعة فوق البنفسجية UVB لعلاج البهاق والصدفية والأكزيما تحت إشراف طبي.",
      tags: ["UVB", "بهاق", "صدفية", "أكزيما"],
      accent: "gold",
      images: [
        {
          src: "assets/img/services/consultation-phototherapy-1.jpg",
          alt: "جهاز العلاج الضوئي بالأشعة فوق البنفسجية UVB في عيادة الحكيم عبد العزيز م",
          caption: "العلاج الضوئي بالأشعة فوق البنفسجية (UVB) للبهاق والصدفية والأكزيما"
        },
        {
          src: "assets/img/services/consultation-phototherapy-2.jpg",
          alt: "كبينة العلاج الضوئي Philips Narrowband UVB 311nm",
          caption: "كبينة Philips Narrowband UVB بطول موجي 311nm"
        }
      ]
    },
    {
      id: "cryolipolyse",
      name: "تذويب الدهون بالتبريد (Cryolipolyse)",
      shortName: "تذويب الدهون",
      icon: "snow",
      duration: 45,
      mode: "contact",
      desc: "تقنية غير جراحية لتقليل مناطق الدهون الموضعية عبر التبريد التدريجي.",
      tags: ["Cryolipolyse", "نحت الجسم"],
      accent: "teal",
      images: [
        {
          src: "assets/img/services/cryolipolyse.jpg",
          alt: "جهاز تذويب الدهون بالتبريد 360° Cryolipolysis في عيادة الحكيم عبد العزيز م",
          caption: "تجميد الدهون الموضعية ونحت الجسم بتقنية 360° Cryolipolysis"
        }
      ]
    },
    {
      id: "hydrafacial",
      name: "تنظيف البشرة بالهيدرافاسيال (Hydrafacial)",
      shortName: "هيدرافاسيال",
      icon: "droplet",
      duration: 45,
      mode: "contact",
      desc: "تنظيف عميق وترطيب وتجديد للبشرة بخطوات متكاملة ولطيفة.",
      tags: ["تنظيف", "ترطيب", "تجديد"],
      accent: "mint",
      images: [
        {
          src: "assets/img/services/hydrafacial.jpg",
          alt: "جهاز العناية بالبشرة والهيدرافاسيال في عيادة الحكيم عبد العزيز م",
          caption: "تنظيف المسام، الترطيب، الرش بالأكسجين وتغذية البشرة"
        }
      ]
    },
    {
      id: "laser",
      name: "جلسات الليزر بدون الألم (Soprano)",
      shortName: "ليزر Soprano",
      icon: "laser",
      duration: 30,
      mode: "contact",
      desc: "إزالة الشعر وتجديد البشرة بتقنية Soprano اللطيفة والمناسبة لأنواع البشرة.",
      tags: ["Soprano", "إزالة الشعر"],
      accent: "gold",
      images: [
        {
          src: "assets/img/services/laser-soprano.jpg",
          alt: "مقارنة أجهزة الليزر Soprano Titanium وCynosure Elite+ لإزالة الشعر",
          caption: "أجهزة ليزر Soprano Titanium وCynosure Elite+ حسب لون البشرة ونوع الشعر"
        }
      ]
    },
    {
      id: "laser-hair-tattoo",
      name: "ليزر إزالة الشعر والوشم والتصبغات (Alexandrit & Q-switched)",
      shortName: "ليزر الشعر والوشم والتصبغات",
      icon: "laser",
      duration: 30,
      mode: "contact",
      desc: "إزالة الشعر بتقنية Alexandrit، وإزالة الوشم والتصبغات بتقنية Q-switched، حسب نوع البشرة ولون الشعر والوشم.",
      tags: ["Alexandrit", "Q-switched", "إزالة الوشم"],
      accent: "gold",
      images: [
        {
          src: "assets/img/services/cosmetic-q-switch.jpg",
          alt: "جهاز ليزر Q-Switch Nd:YAG لإزالة الوشم والتصبغات في عيادة الحكيم عبد العزيز م",
          caption: "ليزر Q-switched لإزالة الوشم والتصبغات وتنقية البشرة"
        },
        {
          src: "assets/img/services/laser-soprano.jpg",
          alt: "أجهزة ليزر إزالة الشعر في عيادة الحكيم عبد العزيز م",
          caption: "أجهزة ليزر إزالة الشعر حسب لون البشرة ونوع الشعر"
        }
      ]
    },
    {
      id: "surgery",
      name: "جراحة الجلد",
      shortName: "جراحة جلدية",
      icon: "scalpel",
      duration: 30,
      mode: "contact",
      desc: "إزالة الشامات والأورام الحميدة والأكياس الدهنية بخيارات جراحية دقيقة وآمنة.",
      tags: ["شامات", "أكياس", "أورام حميدة"],
      accent: "teal",
      images: [
        {
          src: "assets/img/services/surgery.jpg",
          width: 400,
          height: 267,
          alt: "صورة توضيحية لجراحة الجلد في عيادة الحكيم عبد العزيز م",
          caption: "جراحة الجلد: إزالة الشامات والأكياس والأورام الحميدة"
        }
      ]
    },
    {
      id: "cosmetic",
      name: "التجميل الجلدي",
      shortName: "تجميل جلدية",
      icon: "sparkle",
      duration: 30,
      mode: "contact",
      desc: "التقشير والميزوثيرابي، مع ليزر تجميلي للتصبغات والوشم وتجديد البشرة.",
      tags: ["تقشير", "ميزوثيرابي", "ليزر تجميلي"],
      accent: "rose",
      images: [
        {
          src: "assets/img/services/cosmetic-led.jpg",
          alt: "جلسة العلاج بالضوء LED لتحفيز الكولاجين وتوحيد لون البشرة",
          caption: "العلاج بالضوء LED لتحفيز الكولاجين وشد البشرة وتخفيف الاحمرار"
        },
        {
          src: "assets/img/services/cosmetic-fractional-laser.jpg",
          alt: "جهاز الليزر الكسري Fractional Laser لتجديد البشرة",
          caption: "الليزر الكسري لتجديد البشرة وتحسين التجاعيد وآثار الحروق"
        },
        {
          src: "assets/img/services/cosmetic-q-switch.jpg",
          alt: "جهاز ليزر Q-Switch Nd:YAG لإزالة الوشم والتصبغات",
          caption: "ليزر Q-Switch Nd:YAG لإزالة الوشم والتصبغات وتنقية البشرة"
        }
      ]
    },
    {
      id: "filler",
      name: "الفيلر والبوتوكس",
      shortName: "فيلر وبوتوكس",
      icon: "syringe",
      duration: 30,
      mode: "contact",
      desc: "حقن الفيلر والبوتوكس لتحديد ملامح الوجه، ملء التجاعيد، ونحت الشفاه تحت إشراف طبي.",
      tags: ["فيلر", "بوتوكس", "تجميل الوجه"],
      accent: "rose",
      images: [
        {
          src: "assets/img/services/filler-botox.jpg",
          width: 1000,
          height: 667,
          alt: "حقن الفيلر والبوتوكس لتجديد شباب الوجه في عيادة الحكيم عبد العزيز م",
          caption: "الفيلر والبوتوكس: تحديد ملامح الوجه وملء التجاعيد ونحت الشفاه"
        }
      ]
    },
    {
      id: "prp",
      name: "علاج التساقط بالبلازما PRP",
      shortName: "بلازما PRP",
      icon: "droplet",
      duration: 30,
      mode: "contact",
      desc: "علاج تساقط الشعر بالبلازما الغنية بالصفائح PRP لتحفيز بصيلات الشعر وتقويته.",
      tags: ["PRP", "تساقط الشعر", "تحفيز النمو"],
      accent: "gold",
      images: [
        {
          src: "assets/img/services/prp-hair.jpg",
          width: 612,
          height: 408,
          alt: "علاج تساقط الشعر بالبلازما PRP في عيادة الحكيم عبد العزيز م",
          caption: "البلازما الغنية بالصفائح PRP لتحفيز بصيلات الشعر وتقوية الشعر"
        }
      ]
    }
  ],

  doctors: [
    {
      id: "dr",
      name: "د. عبد العزيز محمد",
      role: "أخصائي أمراض وجراحة الجلد",
      initials: "ع",
      note: "مؤسس العيادة",
      services: ["consultation", "hair"],
      availability: "جميع أيام العمل",
      bookingUrl: "https://zcal.co/drabdelazizmed/rdv15min",
      bookingLabel: "حجز استشارة جلدية"
    },
    {
      id: "assist",
      name: "أخصائية الجلد المساعدة",
      role: "أخصائية مستخلفة",
      initials: "أ",
      note: "حسب التوفر",
      services: ["consultation", "hair"],
      availability: "حسب توفر الأخصائية",
      bookingUrl: "https://zcal.co/clinicdrabdelazizmed/rdvconsultation/",
      bookingLabel: "حجز استشارة مع الأخصائية"
    }
  ],

  faqs: [
    {
      q: "كيف أحجز موعدًا في العيادة؟",
      a: "للفحوصات والمتابعة (الاستشارة الجلدية): يتم الحجز عبر التطبيق أيام السبت والثلاثاء ابتداءً من الساعة 08:00 صباحًا حسب الأماكن المتاحة (اختر الخدمة ثم الطبيب ثم رابط الحجز). أما بقية الخدمات الأخرى (الليزر، التجميل، الجراحة، تذويب الدهون، الهيدرافاسيال، الفيلر والبوتوكس، البلازما…) فيتم الحجز مباشرة عبر أرقام الهاتف/واتساب العيادة: 029 58 68 68 / 0799 60 56 13. وأدام الله لكم الصحة والعافية."
    },
    {
      q: "هل يمكنني اختيار وقت الموعد؟",
      a: "نعم. للاستشارة الجلدية والمتابعة يُفتح رابط الحجز الخاص بالطبيب على منصة زكال، حيث تظهر الأوقات المتاحة وتختار ما يناسبك. أما الخدمات الأخرى فيُحدَّد موعدها بالتواصل مع العيادة."
    },
    {
      q: "ما هي أوقات عمل العيادة؟",
      a: "تعمل العيادة من السبت إلى الخميس، من 08:30 صباحًا إلى 14:00 زوالًا. يوم الجمعة مغلق."
    },
    {
      q: "هل يمكن حجز العمليات والليزر عبر التطبيق؟",
      a: "هذه الخدمات تُطلب وتُحجز بالتواصل المباشر مع العيادة عبر واتساب أو الهاتف. تُؤكَّد مواعيد العمليات والليزر والتجميل هاتفيًا فقط، ويُرجى إرسال نسخة من البطاقة الطبية عبر واتساب العيادة."
    },
    {
      q: "ماذا أحضر معي إلى الموعد؟",
      a: "أحضر بطاقة الهوية أو البطاقة الطبية، قائمة الأدوية التي تتناولها، وأي تقارير أو فحوصات سابقة. يُفضّل الحضور قبل الموعد بـ 10 إلى 15 دقيقة."
    },
    {
      q: "كيف أعدّل موعدي أو ألغيه؟",
      a: "يمكنك إدارة موعدك من رابط الحجز نفسه على منصة زكال، أو الاتصال بالعيادة على 029 58 68 68، أو مراسلتها على واتساب."
    },
    {
      q: "هل بياناتي ومعلوماتي الطبية محفوظة؟",
      a: "هذا التطبيق لا يحفظ بيانات الحجز على جهازك. عند فتح رابط الحجز، تُدخل بياناتك مباشرة في منصة زكال الرسمية التابعة للعيادة وتخضع لسياسة الخصوصية الخاصة بها."
    }
  ],

  promises: [
    {
      icon: "heart",
      title: "استقبال يليق بك",
      text: "نسعى لحسن الاستقبال وتوفير جو مناسب للعمل والتوجيه الأنسب لكل مريض."
    },
    {
      icon: "shield",
      title: "خصوصية تامة",
      text: "بياناتك وموعدك يخصّانك وحدك، وتُحفظ على جهازك دون مشاركة تلقائية."
    },
    {
      icon: "sparkle",
      title: "عناية متخصصة",
      text: "خطة علاجية مدروسة تجمع بين الدقة الطبية واللمسة الإنسانية."
    }
  ]
};
