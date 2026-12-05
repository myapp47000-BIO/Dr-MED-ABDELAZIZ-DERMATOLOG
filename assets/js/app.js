/* ==========================================================================
   عيادة الحكيم عبد العزيز م — تطبيق حجز المواعيد
   يعمل دون إطار عمل، ويحفظ المواعيد محليًا في المتصفح.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. الأساسيات
     ------------------------------------------------------------------------ */
  var H = window.HAKIM;
  if (!H) return;

  var clinic = H.clinic;
  /* ------------------------------------------------------------------------
     0. اللغة (AR / FR)
     ------------------------------------------------------------------------ */
  var LANG_KEY = "hakim.lang";
  function getLang() { try { return localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "ar"; } catch (e) { return "ar"; } }
  var currentLang = getLang();
  function isFr() { return currentLang === "fr"; }
  function t(ar, fr) { return isFr() ? fr : ar; }
  var I18N = {
    announce:{ar:"احجز استشارتك داخل التطبيق، أو تواصل مع العيادة عبر <strong>واتساب</strong> أو <strong>الهاتف</strong> لحجز بقية الخدمات",fr:"Réservez votre consultation dans l'application, ou contactez la clinique par <strong>WhatsApp</strong> ou <strong>téléphone</strong> pour les autres services."},
    book_now:{ar:"احجز موعدًا",fr:"Rendez-vous"},
    nav_home:{ar:"الرئيسية",fr:"Accueil"},nav_services:{ar:"الخدمات",fr:"Services"},nav_clinic:{ar:"العيادة",fr:"Clinique"},nav_booking:{ar:"الحجز",fr:"Réservation"},nav_mybooking:{ar:"حجزك",fr:"Mes RDV"},nav_contact:{ar:"اتصل بنا",fr:"Contact"},
    nav_book_short:{ar:"حجز",fr:"RDV"},nav_call:{ar:"اتصل",fr:"Appel"},
    brand_full:{ar:"عيادة الحكيم عبد العزيز م، أخصائي الأمراض الجلدية والتناسلية والليزر",fr:"Clinique El Hakim Abdelaziz M., spécialiste en dermatologie, vénérologie et laser"},
    brand_short:{ar:"عيادة الحكيم عبد العزيز م",fr:"Clinique El Hakim"},
    brand_tiny:{ar:"عيادة الحكيم",fr:"Clinique El Hakim"},
    brand_footer_strong:{ar:"عيادة الحكيم عبد العزيز م",fr:"Clinique El Hakim Abdelaziz M."},
    brand_tagline:{ar:"أخصائي طب وجراحة الجلد والأمراض التناسلية — غرداية",fr:"Dermatologie et vénérologie — Ghardaïa"},
    brand_footer_small:{ar:"أخصائي الأمراض الجلدية والتناسلية والليزر",fr:"Spécialiste en dermatologie, vénérologie et laser"},
    hero_title:{ar:"استشارة تثق بها،<br><span class=\"accent\">وخدمة أفضل نسعى إليها.</span>",fr:"Une consultation de confiance,<br><span class=\"accent\">un service de qualité.</span>"},
    hero_lead:{ar:"احجز استشارتك في طب وجراحة الجلد مع د. عبد العزيز محمد أو أخصائية الجلد المساعدة في غرداية، واختر الوقت المناسب مباشرة عبر رابط الحجز الرسمي.",fr:"Réservez votre consultation en dermatologie avec le Dr. Abdelaziz Mohamed ou l'assistante spécialiste à Ghardaïa, et choisissez l'horaire via le lien officiel."},
    book_now_cta:{ar:"إحجز الآن",fr:"Réserver maintenant"},explore_services:{ar:"استكشف الخدمات",fr:"Voir les services"},download_app:{ar:"تنزيل التطبيق",fr:"Télécharger l'app"},
    trust_1:{ar:"حجز مباشر أو بالتطبيق",fr:"Réservation directe ou via l'app"},trust_2:{ar:"اختيار الوقت",fr:"Choix de l'horaire"},trust_3:{ar:"خصوصية تامة",fr:"Confidentialité"},
    services_eyebrow:{ar:"خدماتنا",fr:"Nos services"},services_title:{ar:"عناية متكاملة لبشرتك",fr:"Des soins complets pour votre peau"},services_desc:{ar:"من الاستشارة الطبية الدقيقة إلى الجراحة والتجميل والليزر، كل ما تحتاجه بشرتك في مكان واحد.",fr:"De la consultation médicale à la chirurgie, l'esthétique et le laser : tout au même endroit."},
    how_eyebrow:{ar:"خطوات بسيطة",fr:"Étapes simples"},how_title:{ar:"الحجز في خطوات بسيطة",fr:"Réserver en quelques étapes"},how_desc:{ar:"الاستشارة وتساقط الشعر تُحجز بالتطبيق مع اختيار الطبيب، وبقية الخدمات تُحجز مباشرة عبر واتساب أو هاتف العيادة.",fr:"La consultation et la chute de cheveux se réservent dans l'application. Les autres services par WhatsApp ou téléphone."},
    step1_t:{ar:"اختر الخدمة",fr:"Choisissez le service"},step1_d:{ar:"استشارة جلدية ومتابعة، أو إحدى خدمات العناية والليزر والتجميل.",fr:"Consultation dermatologique ou autre service de soin, laser et esthétique."},
    step2_t:{ar:"اختر الطريقة",fr:"Choisissez le mode"},step2_d:{ar:"للاستشارة: اختر الطبيب بالتطبيق. للخدمات الأخرى: احجز مباشرة عبر واتساب أو الهاتف.",fr:"Consultation : choisissez le médecin dans l'app. Autres services : WhatsApp ou téléphone."},
    step3_t:{ar:"أكمل الحجز",fr:"Confirmez"},step3_d:{ar:"أكمل اختيار الوقت على رابط زكال للاستشارة، أو نسّق موعدك مباشرة مع العيادة.",fr:"Choisissez l'horaire sur Zcal, ou contactez directement la clinique."},
    about_eyebrow:{ar:"عن العيادة",fr:"À propos"},about_title:{ar:"عناية متخصصة،<br>بلمسة إنسانية.",fr:"Des soins spécialisés,<br>avec une touche humaine."},
    about_p:{ar:"عيادة الحكيم عبد العزيز م، أخصائي الأمراض الجلدية والتناسلية والليزر، عيادة متخصصة بغرداية. نجمع بين الاستشارة الطبية الدقيقة، الجراحة الجلدية، التجميل غير الجراحي وجلسات الليزر، في بيئة منظمة تحترم خصوصية المريض ووقته.",fr:"Clinique El Hakim Abdelaziz M., spécialiste en dermatologie, vénérologie et laser à Ghardaïa. Consultation précise, chirurgie dermatologique, esthétique et laser."},
    about_l1:{ar:"تشخيص دقيق وخطة علاج واضحة",fr:"Diagnostic précis et plan clair"},about_l2:{ar:"متابعة شخصية بعد الجلسات والعمليات",fr:"Suivi personnalisé après les séances"},about_l3:{ar:"مواعيد منظمة واحترام لوقت المريض",fr:"Rendez-vous organisés"},
    fact_days:{ar:"أيام العمل",fr:"Jours"},fact_hours:{ar:"التوقيت",fr:"Horaires"},fact_city:{ar:"المدينة",fr:"Ville"},fact_days_v:{ar:"السبت – الخميس",fr:"Samedi – Jeudi"},fact_hours_v:{ar:"08:30 – 14:00",fr:"08:30 – 14:00"},fact_city_v:{ar:"غرداية",fr:"Ghardaïa"},
    visit_clinic:{ar:"زور العيادة",fr:"Visiter la clinique"},book_consult:{ar:"احجز استشارتك",fr:"Réserver"},
    booking_eyebrow:{ar:"حجز إلكتروني",fr:"Réservation en ligne"},booking_title:{ar:"احجز استشارتك أو تواصل مع العيادة",fr:"Réservez ou contactez la clinique"},booking_desc:{ar:"اختر الخدمة: الاستشارة، المتابعة وتساقط الشعر تُحجز داخل التطبيق، وبقية الخدمات تُوجَّه إلى واتساب أو هاتف العيادة.",fr:"Consultation, suivi et chute de cheveux se réservent dans l'app ; les autres services via WhatsApp ou téléphone."},
    note_title:{ar:"ملاحظة",fr:"Remarque"},note_text:{ar:"نعلم كافة الزوار أن أيام الحجز للفحوصات والمتابعة تتم عبر التطبيق أيام السبت والثلاثاء ابتداءً من الساعة 08:00 صباحًا حسب الأماكن المتاحة، أما الخدمات الأخرى عبر أرقام الهاتف العيادة. وأدام الله لكم الصحة والعافية.",fr:"Les RDV examens/suivi se font via l'application les samedi et mardi à partir de 08h00 selon disponibilité. Les autres services par téléphone de la clinique."},
    links_eyebrow:{ar:"روابط الحجز",fr:"Liens de réservation"},links_title:{ar:"احجز أو تابع موعدك مباشرة",fr:"Réservez ou gérez votre RDV"},links_desc:{ar:"روابط الحجز الرسمية لكل طبيب. استخدم نفس الرابط لعرض موعدك أو تعديله أو إلغائه.",fr:"Liens officiels pour chaque médecin. Utilisez le même lien pour modifier ou annuler."},
    new_booking:{ar:"حجز جديد",fr:"Nouveau RDV"},
    faq_eyebrow:{ar:"أسئلة شائعة",fr:"FAQ"},faq_title:{ar:"كل ما تحتاج معرفته قبل موعدك",fr:"Avant votre rendez-vous"},faq_desc:{ar:"إجابات سريعة على أكثر الأسئلة تكرارًا. لم تجد إجابتك؟ تواصل معنا مباشرة.",fr:"Réponses aux questions fréquentes. Contactez-nous si besoin."},
    contact_eyebrow:{ar:"تواصل معنا",fr:"Contact"},contact_title:{ar:"نحن قريبون منك",fr:"Nous sommes proches de vous"},contact_desc:{ar:"لأي استفسار أو حجز هاتفي، فريق العيادة في خدمتك خلال أوقات العمل.",fr:"Pour toute question ou réservation par téléphone, notre équipe est à votre service."},
    help_title:{ar:"تحتاج مساعدة؟",fr:"Besoin d'aide ?"},help_desc:{ar:"فريق العيادة جاهز للإجابة على أسئلتك.",fr:"L'équipe est prête à vous répondre."},wa_clinic:{ar:"واتساب العيادة",fr:"WhatsApp clinique"},
    footer_desc:{ar:"عيادة متخصصة في طب وجراحة الجلد بغرداية. نضع صحتك وثقتك في قلب اهتمامنا.",fr:"Clinique spécialisée en dermatologie à Ghardaïa. Votre santé et votre confiance sont notre priorité."},
    footer_nav:{ar:"التنقل",fr:"Navigation"},footer_contact:{ar:"التواصل",fr:"Contact"},footer_hours:{ar:"أوقات العمل",fr:"Horaires"},
    rights:{ar:"جميع الحقوق محفوظة.",fr:"Tous droits réservés."},disclaimer:{ar:"",fr:""},
    assistant_title:{ar:"مساعد العيادة",fr:"Assistant de la clinique"},assistant_sub:{ar:"إرشاد حول الخدمات والحجز — ليس بديلاً عن الاستشارة الطبية",fr:"Aide sur les services et la réservation — pas un avis médical"},
    assistant_welcome:{ar:"مرحبًا بك في عيادة الحكيم عبد العزيز م. يمكنني مساعدتك في معرفة الخدمات، طريقة الحجز، وأوقات العمل. اكتب سؤالك أو اختر سؤالًا جاهزًا.",fr:"Bienvenue à la Clinique El Hakim Abdelaziz M. Je peux vous aider sur les services, la réservation et les horaires."},
    assistant_placeholder:{ar:"اكتب سؤالك هنا...",fr:"Écrivez votre question..."},
    assistant_q1:{ar:"كيف أحجز موعدًا؟",fr:"Comment réserver ?"},assistant_q2:{ar:"أوقات العمل",fr:"Horaires"},assistant_q3:{ar:"ما هي خدمات العيادة؟",fr:"Services de la clinique"},assistant_q4:{ar:"هل يوجد ليزر إزالة الشعر والوشم؟",fr:"Laser épilation/tatouage ?"},
    status_checking:{ar:"جارٍ التحقق من أوقات العمل…",fr:"Vérification des horaires..."},
    quick_hours:{ar:"أوقات العمل",fr:"Horaires"},quick_days:{ar:"السبت – الخميس",fr:"Samedi – Jeudi"},quick_location:{ar:"الموقع",fr:"Lieu"},quick_city:{ar:"غرداية",fr:"Ghardaïa"},quick_country:{ar:"الجزائر",fr:"Algérie"},quick_call:{ar:"اتصل بنا",fr:"Appelez-nous"},quick_or:{ar:"أو 0799 60 56 13",fr:"ou 0799 60 56 13"},
    quick_booking_methods:{ar:"طرق الحجز",fr:"Modes de réservation"},quick_booking_direct:{ar:"حجز مباشر أو بالتطبيق",fr:"Directe ou via l'app"},quick_booking_consult:{ar:"استشارة أو تواصل",fr:"Consultation ou contact"},
    booking_note_label:{ar:"ملاحظة مواعيد الحجز",fr:"Note sur les rendez-vous"},
    quick_consult:{ar:"حجز الاستشارة",fr:"Réservation consultation"},quick_consult_title:{ar:"احجز موعدك مع الطبيب المناسب",fr:"Réservez avec le bon médecin"},quick_consult_desc:{ar:"الاستشارة، المتابعة وتساقط الشعر تُحجز بالتطبيق عبر منصة زكال — وبقية الخدمات تُحجز مباشرة عبر واتساب أو هاتف العيادة.",fr:"Consultation, suivi et chute de cheveux via Zcal. Les autres services par WhatsApp ou téléphone."},
    dr_abdelaziz:{ar:"د. عبد العزيز",fr:"Dr. Abdelaziz"},assistant_derm:{ar:"أخصائية الجلد",fr:"Assistante dermato"},
    map_location:{ar:"موقع العيادة",fr:"Localisation"},
    share_app:{ar:"مشاركة التطبيق",fr:"Partager l'application"},
    share_app_copied:{ar:"تم نسخ الرابط",fr:"Lien copié"}
  };
  function tr(key){ var e=I18N[key]; return e ? (isFr()?e.fr:e.ar) : key; }

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var STORE_KEY = "hakim.bookings.v1";
  var THEME_KEY = "hakim.theme";
  var INSTALL_KEY = "hakim.install.dismissed";

  var pad2 = function (n) { return String(n).padStart(2, "0"); };

  var esc = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  };

  var icon = function (name, extraClass) {
    return '<svg class="icon' + (extraClass ? " " + extraClass : "") +
      '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  };

  var MONTHS = [
    "جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان",
    "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];
  var WEEKDAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var WEEKDAYS_SHORT = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];

  var DAY_START = clinic.hours.opens.split(":").reduce(function (acc, v, i) {
    return i === 0 ? Number(v) * 60 : acc + Number(v);
  }, 0);
  var DAY_END = clinic.hours.closes.split(":").reduce(function (acc, v, i) {
    return i === 0 ? Number(v) * 60 : acc + Number(v);
  }, 0);
  var CLOSED_DAY = Number(clinic.hours.closedDay);
  var LEAD_MINUTES = 20;
  var HORIZON_DAYS = 56;

  /* ------------------------------------------------------------------------
     1. أدوات التاريخ والوقت
     ------------------------------------------------------------------------ */
  function parseISO(iso) {
    if (!iso || typeof iso !== "string") return null;
    var parts = iso.split("-").map(Number);
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function toISO(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  }

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function addDays(date, days) {
    var next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    next.setDate(next.getDate() + days);
    return next;
  }

  function dateTimeOf(iso, time) {
    var d = parseISO(iso);
    if (!d) return null;
    var hm = String(time || "00:00").split(":").map(Number);
    d.setHours(hm[0] || 0, hm[1] || 0, 0, 0);
    return d;
  }

  function formatLongDate(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    return WEEKDAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function formatMediumDate(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    return WEEKDAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  }

  function formatShortDate(date) {
    return date.getDate() + " " + MONTHS[date.getMonth()];
  }

  // صيغ العدد العربية: مفرد، مثنى، جمع (3–10)، تمييز (11 فأكثر)
  function arabicCount(n, singular, dual, plural, accusative) {
    if (n === 1) return singular;
    if (n === 2) return dual;
    if (n >= 3 && n <= 10) return n + " " + plural;
    return n + " " + accusative;
  }

  function relativeDayLabel(iso) {
    var d = parseISO(iso);
    if (!d) return "";
    var today = startOfDay(new Date());
    var diff = Math.round((startOfDay(d) - today) / 86400000);
    if (diff === 0) return "اليوم";
    if (diff === 1) return "غدًا";
    if (diff === 2) return "بعد غد";
    return "";
  }

  function isClosedDay(date) {
    return date.getDay() === CLOSED_DAY;
  }

  function nextWorkingDayLabel(from) {
    var d = addDays(from || new Date(), 1);
    var guard = 0;
    while (d.getDay() === CLOSED_DAY && guard < 10) {
      d = addDays(d, 1);
      guard += 1;
    }
    return WEEKDAYS[d.getDay()];
  }

  /* ------------------------------------------------------------------------
     2. تخزين المواعيد
     ------------------------------------------------------------------------ */
  var bookings = [];

  function loadBookings() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (b) {
        return b && b.id && b.date && b.time && b.serviceId;
      });
    } catch (err) {
      return [];
    }
  }

  function saveBookings() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(bookings));
      return true;
    } catch (err) {
      toast("error", "تعذّر حفظ الموعد", "ذاكرة المتصفح ممتلئة أو محظورة. جرّب إضافة الموعد إلى تقويمك.");
      return false;
    }
  }

  function findBooking(ref) {
    for (var i = 0; i < bookings.length; i += 1) {
      if (bookings[i].id === ref) return bookings[i];
    }
    return null;
  }

  function isBookingActive(b) {
    return b && b.status !== "cancelled";
  }

  function futureBookings() {
    var now = new Date();
    return bookings.filter(function (b) {
      return isBookingActive(b) && dateTimeOf(b.date, b.time) >= now;
    });
  }

  function sortByDateTimeAsc(a, b) {
    return dateTimeOf(a.date, a.time) - dateTimeOf(b.date, b.time);
  }

  function sortByDateTimeDesc(a, b) {
    return dateTimeOf(b.date, b.time) - dateTimeOf(a.date, a.time);
  }

  /* ------------------------------------------------------------------------
     3. الخدمات والأطباء والأسعار الزمنية
     ------------------------------------------------------------------------ */
  function getService(id) {
    return H.services.filter(function (s) { return s.id === id; })[0] || null;
  }

  function getDoctor(id) {
    return H.doctors.filter(function (d) { return d.id === id; })[0] || null;
  }

  function doctorsForService(serviceId) {
    var list = H.doctors.filter(function (d) {
      return !d.services || d.services.indexOf(serviceId) !== -1;
    });
    return list.length ? list : [H.doctors[0]];
  }

  function defaultDoctor(serviceId) {
    return doctorsForService(serviceId)[0];
  }

  var ladderCache = {};

  function slotLadder(duration) {
    var key = String(duration);
    if (ladderCache[key]) return ladderCache[key].slice();
    var list = [];
    for (var m = DAY_START; m + duration <= DAY_END; m += 15) {
      list.push(pad2(Math.floor(m / 60)) + ":" + pad2(m % 60));
    }
    ladderCache[key] = list;
    return list.slice();
  }

  function hash32(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function slotNoise(dateISO, serviceId, doctorId, time) {
    return (hash32(dateISO + "|" + serviceId + "|" + doctorId + "|" + time) % 1000) / 1000;
  }

  /**
   * يعيد قائمة الأوقات المتاحة ليوم معيّن.
   * التوفر الأساسي حتميّ (ثابت لنفس اليوم والخدمة) لمحاكاة جدول العيادة،
   * ثم تُستبعد الأوقات المحجوزة محليًا والأوقات الماضية.
   */
  function daySlots(dateISO, service, doctorId, editingId) {
    var date = parseISO(dateISO);
    if (!date || !service || isClosedDay(date)) return [];

    var times = slotLadder(service.duration);
    var items = times.map(function (time) {
      return {
        time: time,
        available: slotNoise(dateISO, service.id, doctorId, time) > 0.34
      };
    });

    var taken = bookings.filter(function (b) {
      return b.id !== editingId &&
        b.status !== "cancelled" &&
        b.date === dateISO &&
        b.time &&
        (b.doctorId || "dr") === doctorId;
    }).map(function (b) { return b.time; });

    items.forEach(function (item) {
      if (taken.indexOf(item.time) !== -1) item.available = false;
    });

    // عند تعديل حجز قائم، يبقى وقته الحالي متاحًا له حتى لو كان نمط التوفر يمنعه
    if (editingId) {
      var own = findBooking(editingId);
      if (own && own.date === dateISO && own.time) {
        items.forEach(function (item) {
          if (item.time === own.time) item.available = true;
        });
      }
    }

    // لا نترك يوم عمل دون أي وقت متاح بسبب نمط التوفر فقط
    if (taken.length === 0 && !items.some(function (item) { return item.available; }) && items.length) {
      items[0].available = true;
    }

    var leadCutoff = Date.now() + LEAD_MINUTES * 60000;
    items.forEach(function (item) {
      if (dateTimeOf(dateISO, item.time) < leadCutoff) item.available = false;
    });

    return items;
  }

  function openTimesFor(dateISO, service, doctorId) {
    return daySlots(dateISO, service, doctorId, null).filter(function (s) { return s.available; });
  }

  function firstOpenDate(serviceId, doctorId) {
    var service = getService(serviceId);
    if (!service) return null;
    var today = startOfDay(new Date());
    for (var i = 0; i < HORIZON_DAYS; i += 1) {
      var date = addDays(today, i);
      if (isClosedDay(date)) continue;
      var iso = toISO(date);
      if (openTimesFor(iso, service, doctorId).length) return iso;
    }
    return null;
  }

  function nextAvailable(serviceId) {
    var service = getService(serviceId) || H.services[0];
    var doctor = defaultDoctor(service.id);
    var today = startOfDay(new Date());
    for (var i = 0; i < HORIZON_DAYS; i += 1) {
      var date = addDays(today, i);
      if (isClosedDay(date)) continue;
      var iso = toISO(date);
      var open = openTimesFor(iso, service, doctor.id);
      if (open.length) {
        return { date: iso, time: open[0].time, service: service, doctor: doctor };
      }
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     4. التنبيهات والنوافذ
     ------------------------------------------------------------------------ */
  function toast(kind, title, text) {
    var stack = $("#toastStack");
    if (!stack) return;
    var iconName = kind === "success" ? "check-circle" : kind === "error" ? "alert" : "info";
    var el = document.createElement("div");
    el.className = "toast toast--" + (kind || "info");
    el.setAttribute("role", "status");
    el.innerHTML =
      '<span class="toast__icon">' + icon(iconName) + "</span>" +
      '<div class="toast__body"><strong>' + esc(title) + "</strong>" +
      (text ? "<p>" + esc(text) + "</p>" : "") + "</div>" +
      '<button class="toast__close" type="button" aria-label="إغلاق التنبيه">' + icon("close") + "</button>";
    stack.appendChild(el);

    var dismiss = function () {
      if (!el.parentNode) return;
      el.classList.add("is-leaving");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    };
    el.querySelector(".toast__close").addEventListener("click", dismiss);
    window.setTimeout(dismiss, kind === "error" ? 8000 : 5200);
  }

  var confirmResolver = null;

  function askConfirm(options) {
    var dlg = $("#confirmDialog");
    if (!dlg) return Promise.resolve(false);
    if (confirmResolver) {
      confirmResolver(false);
      confirmResolver = null;
    }
    $("#confirmTitle").textContent = options.title || "هل أنت متأكد؟";
    $("#confirmBody").textContent = options.body || "";
    var ok = $("#confirmOk");
    ok.textContent = options.okLabel || "تأكيد";
    ok.className = "btn " + (options.danger === false ? "btn--primary" : "btn--danger");
    $("#confirmIcon").className = "dialog__icon " + (options.danger === false ? "" : "dialog__icon--warn");
    $("#confirmIcon").innerHTML = icon(options.icon || (options.danger === false ? "info" : "alert"));

    return new Promise(function (resolve) {
      confirmResolver = resolve;
      dlg.returnValue = "";
      dlg.showModal();
      ok.onclick = function () {
        dlg.returnValue = "ok";
        resolve(true);
        confirmResolver = null;
        dlg.close();
      };
      dlg.addEventListener("close", function onClose() {
        dlg.removeEventListener("close", onClose);
        if (confirmResolver === resolve) {
          resolve(dlg.returnValue === "ok");
          confirmResolver = null;
        }
      });
    });
  }

  function closeDialog(el) {
    var dlg = el && el.closest ? el.closest("dialog") : null;
    if (dlg && dlg.open) dlg.close();
  }

  /* ------------------------------------------------------------------------
     5. المظهر والترويسة والتنقل
     ------------------------------------------------------------------------ */
  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (err) { /* ignore */ }
    var color = theme === "dark" ? "#061F1C" : "#F6F2E9";
    $$('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", color); });
  }

  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    toast("info", next === "dark" ? "تم تفعيل المظهر الداكن" : "تم تفعيل المظهر الفاتح");
  }

  function initHeader() {
    var header = $("#siteHeader");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setActiveNav(id) {
    $$("[data-nav]").forEach(function (link) {
      link.classList.toggle("is-active", link.dataset.nav === id);
    });
  }

  function initNavObserver() {
    var ids = ["home", "services", "doctor", "booking", "appointments", "contact"];
    var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
      if (!Object.keys(visible).some(function (k) { return visible[k]; })) {
        if (window.scrollY < 300) setActiveNav("home");
      }
    }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });

    $$('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        var id = (link.getAttribute("href") || "").slice(1);
        if (id === "home" || id === "services" || id === "doctor" || id === "booking" ||
            id === "appointments" || id === "contact") {
          setActiveNav(id);
        }
      });
    });
  }

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------------
     6. حالة العيادة وأقرب موعد
     ------------------------------------------------------------------------ */
  function refreshOpenStatus() {
    var pill = $("#openStatus");
    if (!pill) return;
    var now = new Date();
    var minutes = now.getHours() * 60 + now.getMinutes();
    var closedToday = now.getDay() === CLOSED_DAY;
    var isOpen = !closedToday && minutes >= DAY_START && minutes < DAY_END;
    var text;

    if (isOpen) {
      text = "مفتوح الآن · يغلق على 14:00";
    } else if (!closedToday && minutes < DAY_START) {
      text = "مغلق الآن · يفتح اليوم على 08:30";
    } else if (closedToday) {
      text = "مغلق اليوم (الجمعة) · يفتح " + nextWorkingDayLabel(now) + " على 08:30";
    } else {
      text = "مغلق الآن · يفتح " + nextWorkingDayLabel(now) + " على 08:30";
    }

    pill.dataset.state = isOpen ? "open" : "closed";
    var label = $(".status-pill__text", pill);
    if (label) label.textContent = text;
  }

  var nextSlotCache = null;

  function refreshNextSlot() {
    var result = nextAvailable("consultation");
    var text = $("#nextSlotText");
    var sub = $("#nextSlotSub");
    var heroDay = $("#heroDay");
    var heroMonth = $("#heroMonth");
    var heroWeekday = $("#heroWeekday");
    var heroTime = $("#heroTime");

    nextSlotCache = result;

    if (!result) {
      if (text) text.textContent = "تواصل مع العيادة للاستفسار عن المواعيد";
      if (sub) sub.textContent = "اتصل على " + clinic.phoneDisplay;
      return;
    }

    var d = parseISO(result.date);
    if (heroDay) heroDay.textContent = pad2(d.getDate());
    if (heroMonth) heroMonth.textContent = MONTHS[d.getMonth()];
    if (heroWeekday) heroWeekday.textContent = WEEKDAYS[d.getDay()];
    if (heroTime) heroTime.textContent = result.time;

    if (text) text.textContent = formatMediumDate(result.date) + " — " + result.time;
    if (sub) sub.textContent = result.service.shortName + " مع " + result.doctor.name;
  }

  function refreshClinicState() {
    refreshOpenStatus();
  }

  /* ------------------------------------------------------------------------
     7. رسم أقسام الصفحة
     ------------------------------------------------------------------------ */
  function serviceCard(service) {
    var online = service.mode === "online";
    var images = Array.isArray(service.images) ? service.images : [];
    var media = "";
    if (images.length) {
      var cover = images[0];
      var coverWidth = Number(cover.width) || 820;
      var coverHeight = Number(cover.height) || 1230;
      media =
        '<button class="service-card__media" type="button" data-action="open-gallery" data-service="' +
          esc(service.id) + '" aria-label="' +
            (images.length > 1 ? "معرض الصور · " + images.length : "عرض الصورة") +
            " — " + esc(service.name) + '">' +
          '<img src="' + esc(cover.src) + '" alt="' + esc(cover.alt) + '" width="' + coverWidth + '" height="' + coverHeight + '" loading="lazy" decoding="async">' +
          '<span class="service-card__media-shade" aria-hidden="true"></span>' +
          '<span class="service-card__media-label">' + icon("services") +
            (images.length > 1 ? " معرض الصور · " + images.length : " عرض الصورة") + "</span>" +
        "</button>";
    }
    var mode = online
      ? '<span class="service-card__badge">' + icon("check") + " حجز بالتطبيق</span>"
      : '<span class="service-card__badge service-card__badge--request">' + icon("whatsapp") + " حجز مباشر</span>";
    var tags = service.tags.map(function (tag) { return "<span>" + esc(tag) + "</span>"; }).join("");

    var bookingActions;
    if (online) {
      bookingActions =
        '<button class="btn btn--sm btn--primary service-card__book" type="button" data-action="start-booking" data-service="' +
          esc(service.id) + '">' + icon("calendar-check") + " احجز بالتطبيق</button>";
    } else {
      var message = "السلام عليكم، أرغب في حجز موعد لخدمة: " + service.name;
      var wa = "https://wa.me/" + clinic.whatsapp + "?text=" + encodeURIComponent(message);
      bookingActions =
        '<a class="btn btn--sm btn--whatsapp service-card__book" href="' + esc(wa) +
          '" target="_blank" rel="noopener">' + icon("whatsapp") + " احجز عبر واتساب</a>" +
        '<a class="btn btn--sm btn--outline service-card__book" href="tel:' + esc(clinic.phoneRaw) + '">' +
          icon("phone") + " احجز بالهاتف</a>";
    }

    return (
      '<article class="service-card" data-accent="' + esc(service.accent || "mint") + '">' +
        media +
        '<div class="service-card__top">' +
          '<span class="service-card__icon">' + icon(service.icon) + "</span>" + mode +
        "</div>" +
        "<h3>" + esc(service.name) + "</h3>" +
        "<p>" + esc(service.desc) + "</p>" +
        '<div class="service-card__tags">' + tags + "</div>" +
        '<div class="service-card__foot' + (online ? "" : " service-card__foot--contact") + '">' +
          bookingActions +
        "</div>" +
      "</article>"
    );
  }

  function renderServices() {
    var grid = $("#servicesGrid");
    if (!grid) return;
    grid.innerHTML = H.services.map(serviceCard).join("");
  }

  /* ------------------------------------------------------------------------
     7.1 معرض صور الخدمات
     ------------------------------------------------------------------------ */
  var galleryState = { serviceId: "", index: 0 };

  function galleryService() {
    return getService(galleryState.serviceId);
  }

  function galleryImages(service) {
    return service && Array.isArray(service.images) ? service.images : [];
  }

  function openGallery(serviceId, index) {
    var service = getService(serviceId);
    var images = galleryImages(service);
    if (!images.length) return;
    var nextIndex = Number(index);
    if (!isFinite(nextIndex)) nextIndex = 0;
    galleryState.serviceId = service.id;
    galleryState.index = Math.max(0, Math.min(images.length - 1, nextIndex));
    renderGallery();
    var dialog = $("#galleryDialog");
    if (dialog && !dialog.open) dialog.showModal();
  }

  function renderGallery() {
    var service = galleryService();
    var images = galleryImages(service);
    if (!service || !images.length) return;

    var image = images[galleryState.index];
    var picture = $("#galleryImage");
    var title = $("#galleryTitle");
    var caption = $("#galleryCaption");
    var counter = $("#galleryCounter");
    var thumbs = $("#galleryThumbs");
    var prev = $('[data-action="gallery-prev"]');
    var next = $('[data-action="gallery-next"]');
    var multiple = images.length > 1;

    if (title) title.textContent = service.name;
    if (picture) {
      picture.src = image.src;
      picture.alt = image.alt || service.name;
      picture.setAttribute("width", Number(image.width) || 820);
      picture.setAttribute("height", Number(image.height) || 1230);
    }
    if (caption) caption.textContent = image.caption || image.alt || "";
    if (counter) counter.textContent = multiple ? (galleryState.index + 1) + " من " + images.length : "";
    if (prev) prev.hidden = !multiple;
    if (next) next.hidden = !multiple;

    if (thumbs) {
      thumbs.innerHTML = images.map(function (item, index) {
        var active = index === galleryState.index;
        var itemWidth = Number(item.width) || 820;
        var itemHeight = Number(item.height) || 1230;
        return (
          '<button class="gallery-thumb' + (active ? " is-active" : "") +
            '" type="button" data-action="gallery-select" data-index="' + index +
            '" aria-label="عرض الصورة ' + (index + 1) + '" aria-pressed="' + active + '">' +
            '<img src="' + esc(item.src) + '" alt="" width="' + itemWidth + '" height="' + itemHeight + '" loading="lazy" decoding="async">' +
          "</button>"
        );
      }).join("");
    }
  }

  function stepGallery(direction) {
    var images = galleryImages(galleryService());
    if (images.length < 2) return;
    galleryState.index = (galleryState.index + direction + images.length) % images.length;
    renderGallery();
  }

  function renderBookingLinks() {
    var wrap = $("#bookingLinks");
    if (!wrap) return;
    wrap.innerHTML = H.doctors.filter(function (doctor) {
      return !!doctor.bookingUrl;
    }).map(function (doctor) {
      return (
        '<article class="booking-link-card">' +
          '<span class="avatar">' + esc(doctor.initials) + "</span>" +
          '<div class="booking-link-card__body">' +
            "<h3>" + esc(doctor.name) + "</h3>" +
            "<p>" + esc(doctor.role) + "</p>" +
            "<small>" + esc(doctor.bookingLabel || doctor.availability) + "</small>" +
          "</div>" +
          '<a class="btn btn--primary" href="' + esc(doctor.bookingUrl) +
            '" target="_blank" rel="noopener noreferrer">' + icon("calendar-check") +
            " فتح رابط الحجز " + icon("arrow-up-left") + "</a>" +
        "</article>"
      );
    }).join("");
  }

  function renderPromises() {
    var grid = $("#promisesGrid");
    if (!grid) return;
    grid.innerHTML = H.promises.map(function (p) {
      return (
        '<article class="promise-card">' +
          '<span class="promise-card__icon">' + icon(p.icon) + "</span>" +
          "<div><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></div>" +
        "</article>"
      );
    }).join("");
  }

  function renderFaq() {
    var list = $("#faqList");
    if (!list) return;
    list.innerHTML = H.faqs.map(function (faq, index) {
      return (
        '<details class="faq-item"' + (index === 0 ? " open" : "") + ">" +
          "<summary>" +
            '<span class="faq-item__icon">' + icon("plus") + "</span>" +
            '<span class="faq-item__q">' + esc(faq.q) + "</span>" +
            icon("chevron-down") +
          "</summary>" +
          '<div class="faq-item__a">' + esc(faq.a) + "</div>" +
        "</details>"
      );
    }).join("");
  }

  /* ------------------------------------------------------------------------
     8. التثبيت وService Worker
     ------------------------------------------------------------------------ */
  var deferredPrompt = null;
  var bannerScheduled = false;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  function isIos() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent) && !window.MSStream;
  }

  function installDismissed() {
    try { return localStorage.getItem(INSTALL_KEY) === "1"; } catch (err) { return false; }
  }

  function syncInstallButtons() {
    var btn = $(".install-btn");
    var heroBtn = $(".hero-install");
    var canInstall = !!deferredPrompt || (isIos() && !isStandalone());
    if (btn) btn.hidden = !canInstall || isStandalone();
    if (heroBtn) heroBtn.hidden = isStandalone();
  }

  function showInstallBanner() {
    var banner = $("#installBanner");
    if (!banner || installDismissed() || isStandalone()) return;
    if (!deferredPrompt && !isIos()) return;
    banner.hidden = false;
  }

  function scheduleInstallBanner() {
    if (bannerScheduled || installDismissed() || isStandalone()) return;
    bannerScheduled = true;
    window.setTimeout(showInstallBanner, 4200);
  }

  async function shareApp(trigger) {
    var url = (document.querySelector('link[rel="canonical"]') || {}).href || "https://myapp47000-bio.github.io/Dr-MED-ABDELAZIZ-DERMATOLOG/";
    var title = (H && H.clinic && H.clinic.name) ? H.clinic.name : document.title;
    var text = isFr()
      ? "Application de la Clinique El Hakim — prise de rendez-vous et services."
      : "تطبيق عيادة الحكيم — الحجز والخدمات.";
    try {
      if (navigator.share) {
        await navigator.share({ title: title, text: text, url: url });
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
      /* fall through to clipboard */
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("success", tr("share_app"), tr("share_app_copied"));
    } catch (err) {
      var ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast("success", tr("share_app"), tr("share_app_copied")); }
      catch (e) { window.prompt(tr("share_app"), url); }
      document.body.removeChild(ta);
    }
    if (trigger) {
      var span = trigger.querySelector("span");
      if (span) {
        var old = span.textContent;
        span.textContent = tr("share_app_copied");
        setTimeout(function () { span.textContent = old; }, 1800);
      }
    }
  }

  function handleInstall() {
    if (isStandalone()) {
      toast("info", "التطبيق مثبّت بالفعل", "يمكنك فتحه من الشاشة الرئيسية في أي وقت.");
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === "accepted") {
          toast("success", "جارٍ تثبيت التطبيق", "ستجد أيقونة عيادة الحكيم عبد العزيز م على شاشتك الرئيسية.");
        }
        deferredPrompt = null;
        syncInstallButtons();
        var banner = $("#installBanner");
        if (banner) banner.hidden = true;
      }).catch(function () { /* ignore */ });
      return;
    }
    if (isIos()) {
      var dlg = $("#iosDialog");
      if (dlg && !dlg.open) dlg.showModal();
      return;
    }
    toast("info", "تثبيت التطبيق",
      "افتح قائمة المتصفح ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");
  }

  function initPwa() {
    syncInstallButtons();

    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();
      deferredPrompt = event;
      syncInstallButtons();
      scheduleInstallBanner();
    });

    window.addEventListener("appinstalled", function () {
      deferredPrompt = null;
      syncInstallButtons();
      var banner = $("#installBanner");
      if (banner) banner.hidden = true;
      toast("success", "تم تثبيت التطبيق", "يمكنك الآن فتحه مباشرة من شاشتك الرئيسية.");
    });

    if (isIos()) scheduleInstallBanner();

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {
          /* التطبيق يظل يعمل دون تسجيل عامل الخدمة */
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. التهيئة العامة
     ------------------------------------------------------------------------ */
  function initYear() {
    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function bindDialogBackdrops() {
    $$("dialog").forEach(function (dlg) {
      dlg.addEventListener("click", function (event) {
        if (event.target === dlg) dlg.close();
      });
    });

    var galleryDialog = $("#galleryDialog");
    if (galleryDialog) {
      galleryDialog.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepGallery(-1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepGallery(1);
        }
      });
    }
  }

  function init() {
    bookings = loadBookings();
    applyTheme(currentTheme());

    renderServices();
    renderPromises();
    renderFaq();
    initHeader();
    initNavObserver();
    initReveal();
    initYear();
    bindDialogBackdrops();
    refreshClinicState();

    window.setInterval(refreshClinicState, 60000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) refreshClinicState();
    });

    initPwa();
    initBooking();
    applyStaticI18n();
    renderBookingLinks();
  }

  /* ------------------------------------------------------------------------
     10. حالة معالج الحجز
     ------------------------------------------------------------------------ */
  var booking;
  var submitting = false;

  var BOOKING_STEPS = [
    { title: "اختر الخدمة", sub: "نوع الاستشارة أو الجلسة" },
    { title: "اختر الطبيب", sub: "رابط الحجز المناسب لك" },
    { title: "أكمل الحجز", sub: "عبر منصة زكال الرسمية" }
  ];

  var CONTACT_STEPS = [
    { title: "اختر الخدمة", sub: "نوع الخدمة المطلوبة" },
    { title: "تواصل مع العيادة", sub: "واتساب أو هاتف" }
  ];

  function bookingStepDefs() {
    var service = bookingService();
    return service && service.mode === "contact" ? CONTACT_STEPS : BOOKING_STEPS;
  }

  function newBookingState(serviceId) {
    return {
      step: 1,
      serviceId: serviceId || "",
      doctorId: "",
      done: false,
      saved: null,
      // حقول قديمة محفوظة للتوافق مع الدوال غير المستخدمة
      date: "",
      time: "",
      patient: { name: "", phone: "", age: "", notes: "" },
      consent: false,
      editingId: null,
      windowOffset: 0,
      errors: {}
    };
  }

  function bookingService() {
    return getService(booking.serviceId);
  }

  function bookingDoctor() {
    return getDoctor(booking.doctorId) || defaultDoctor(booking.serviceId);
  }

  function windowOffsetFor(iso) {
    var d = parseISO(iso);
    if (!d) return 0;
    var diff = Math.round((startOfDay(d) - startOfDay(new Date())) / 86400000);
    if (diff < 0) return 0;
    return Math.max(0, Math.min(42, Math.floor(diff / 14) * 14));
  }

  function ensureSchedule() {
    var service = bookingService();
    if (!service) return;
    var docs = doctorsForService(service.id);
    if (!booking.doctorId || !docs.some(function (d) { return d.id === booking.doctorId; })) {
      booking.doctorId = docs[0].id;
    }
    if (!booking.date) {
      var first = firstOpenDate(service.id, booking.doctorId);
      booking.date = first || "";
      booking.windowOffset = first ? windowOffsetFor(first) : 0;
    } else {
      booking.windowOffset = windowOffsetFor(booking.date);
    }
  }

  function scrollToBooking() {
    var section = document.getElementById("booking");
    if (!section) return;
    var header = document.getElementById("siteHeader");
    var offset = (header ? header.offsetHeight : 0) + 12;
    var top = section.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function focusWizard() {
    window.setTimeout(function () {
      var title = $("#wizardTitle");
      if (title) title.focus({ preventScroll: true });
    }, 60);
  }

  function renderBookingSteps() {
    var list = $("#bookingSteps");
    if (!list) return;
    var steps = bookingStepDefs();
    list.innerHTML = steps.map(function (step, index) {
      var n = index + 1;
      var done = booking.done || n < booking.step;
      var active = !booking.done && n === booking.step;
      return (
        '<li class="' + (active ? "is-active " : "") + (done ? "is-done" : "") + '">' +
          '<span class="booking-step__num">' + (done ? icon("check") : n) + "</span>" +
          '<span class="booking-step__body"><strong>' + step.title + "</strong><small>" + step.sub + "</small></span>" +
        "</li>"
      );
    }).join("");
  }

  function wizardHead(kicker, title, sub) {
    return (
      '<div class="wizard-head">' +
        '<span class="wizard-kicker">' + esc(kicker) + "</span>" +
        '<h3 class="wizard-title" id="wizardTitle" tabindex="-1">' + esc(title) + "</h3>" +
        '<p class="wizard-sub">' + esc(sub) + "</p>" +
      "</div>"
    );
  }

  function selectedServiceBar(service) {
    if (!service) return "";
    var online = service.mode === "online";
    var modeLabel = online ? "حجز بالتطبيق" : "حجز مباشر";
    return (
      '<div class="selected-service">' + icon(service.icon) +
        "<span>" + esc(service.name) + "</span>" +
        '<span class="badge-mode">' + modeLabel + "</span>" +
      "</div>"
    );
  }

  function serviceChoiceHTML() {
    return (
      '<div class="choice-grid" role="radiogroup" aria-label="اختر الخدمة">' +
        H.services.map(function (service) {
          var selected = booking.serviceId === service.id;
          var online = service.mode === "online";
          var modeLabel = online ? "حجز بالتطبيق" : "حجز مباشر";
          var modeIcon = online ? "calendar-check" : "whatsapp";
          return (
            '<button type="button" class="choice-card' + (selected ? " is-selected" : "") +
              '" data-action="select-service" data-service="' + esc(service.id) +
              '" role="radio" aria-checked="' + selected + '">' +
              '<span class="choice-card__icon">' + icon(service.icon) + "</span>" +
              '<span class="choice-card__body"><strong>' + esc(service.shortName) +
                "</strong><small>" + esc(service.desc) + "</small></span>" +
              '<span class="choice-card__meta">' + icon(modeIcon) + " " + modeLabel + "</span>" +
              '<span class="choice-card__check">' + icon("check") + "</span>" +
            "</button>"
          );
        }).join("") +
      "</div>"
    );
  }

  function renderStepService() {
    return (
      wizardHead("الخطوة الأولى", "ما الخدمة التي تحتاجها؟",
        "الاستشارة الجلدية والمتابعة تُحجز بالتطبيق مع اختيار الطبيب، وبقية الخدمات تُحجز مباشرة عبر واتساب أو هاتف العيادة.") +
      serviceChoiceHTML()
    );
  }

  function renderStepDoctor() {
    var service = bookingService();
    if (!service) return renderStepService();
    return (
      wizardHead("الخطوة الثانية", "اختر الطبيب الذي ترغب في مقابلته",
        "سيتم توجيهك إلى رابط الحجز الخاص بالطبيب على منصة زكال الرسمية.") +
      selectedServiceBar(service) +
      '<div class="wizard-section">' +
        '<div class="wizard-section__label">' + icon("user") + "الطبيب</div>" +
        doctorChoiceHTML(service) +
      "</div>" +
      '<div class="notice notice--info">' + icon("info") +
        "<div>يمكنك الرجوع وتغيير الخدمة أو الطبيب قبل فتح رابط الحجز.</div></div>"
    );
  }

  function renderStepRedirect() {
    var service = bookingService();
    var doctor = getDoctor(booking.doctorId);
    if (!service || !doctor) return renderStepDoctor();
    var url = doctor.bookingUrl || "";

    return (
      wizardHead("الخطوة الثالثة", "أكمل حجزك على منصة العيادة",
        "سيُفتح رابط الحجز الخاص بـ " + doctor.name + " في نافذة جديدة. اختر الوقت المناسب وأكمل بياناتك هناك.") +
      '<div class="review">' +
        '<div class="review-block">' +
          '<div class="review-block__head"><span>ملخص الحجز</span></div>' +
          summaryRow("الخدمة", esc(service.name)) +
          summaryRow("الطبيب", esc(doctor.name)) +
          summaryRow("طريقة الحجز", "منصة زكال الرسمية") +
        "</div>" +
        '<div class="notice notice--info">' + icon("lock") +
          "<div>سيتم فتح رابط خارجي تابع للعيادة. هذا التطبيق لا يحفظ بيانات الحجز على جهازك.</div></div>" +
        '<div class="notice notice--info">' + icon("check-circle") +
          "<div><strong>حجز بالتطبيق:</strong> اختر الوقت المناسب وأكمل التأكيد على منصة العيادة.</div></div>" +
        (url
          ? '<a class="btn btn--gold btn--lg booking-open-link" href="' + esc(url) +
            '" target="_blank" rel="noopener noreferrer">فتح رابط الحجز ' + icon("arrow-up-left") + "</a>"
          : '<div class="notice notice--warn">' + icon("alert") +
            "<div>رابط الحجز غير متوفر حاليًا. يرجى الاتصال بالعيادة.</div></div>") +
        '<div class="booking-contact-row">' +
          '<a class="btn btn--outline btn--sm" href="tel:+21329586868">' + icon("phone") + " اتصل بالعيادة</a>" +
          '<a class="btn btn--whatsapp btn--sm" href="https://wa.me/213799605613" target="_blank" rel="noopener">' +
            icon("whatsapp") + " واتساب</a>" +
        "</div>" +
      "</div>"
    );
  }

  function renderStepContact() {
    var service = bookingService();
    if (!service) return renderStepService();
    var message = "السلام عليكم، أرغب في حجز موعد لخدمة: " + service.name;
    var wa = "https://wa.me/" + clinic.whatsapp + "?text=" + encodeURIComponent(message);

    return (
      wizardHead("الخطوة الثانية", "احجز موعدك مباشرة عبر واتساب أو الهاتف",
        "هذه الخدمة تُحجز مباشرة بالتواصل مع العيادة. راسلنا على واتساب أو اتصل بنا وسنساعدك في اختيار الموعد.") +
      selectedServiceBar(service) +
      '<div class="notice notice--info">' + icon("info") +
        "<div>يمكنك إرسال رسالة واتساب جاهزة تتضمن اسم الخدمة، أو الاتصال بالعيادة مباشرة خلال أوقات العمل.</div></div>" +
      '<div class="booking-contact-actions">' +
        '<a class="btn btn--whatsapp btn--lg" href="' + esc(wa) + '" target="_blank" rel="noopener">' +
          icon("whatsapp") + " احجز عبر واتساب</a>" +
        '<a class="btn btn--primary btn--lg" href="tel:' + esc(clinic.phoneRaw) + '">' +
          icon("phone") + " اتصل بالعيادة</a>" +
      "</div>" +
      '<div class="booking-contact-row">' +
        '<span class="contact-hours">' + icon("clock") + " " + esc(clinic.hours.label) + " · " + esc(clinic.hours.timeLabel) + "</span>" +
      "</div>"
    );
  }

  function doctorChoiceHTML(service) {
    var docs = doctorsForService(service.id);
    return (
      '<div class="choice-grid choice-grid--doctor" role="radiogroup" aria-label="اختر الطبيب">' +
        docs.map(function (doctor) {
          var selected = booking.doctorId === doctor.id;
          return (
            '<button type="button" class="choice-card choice-card--doctor' + (selected ? " is-selected" : "") +
              '" data-action="select-doctor" data-doctor="' + esc(doctor.id) +
              '" role="radio" aria-checked="' + selected + '">' +
              '<span class="avatar avatar--sm">' + esc(doctor.initials) + "</span>" +
              '<span class="choice-card__body"><strong>' + esc(doctor.name) +
                "</strong><small>" + esc(doctor.role) + " · " + esc(doctor.availability) + " · حجز عبر زكال</small></span>" +
              '<span class="choice-card__check">' + icon("check") + "</span>" +
            "</button>"
          );
        }).join("") +
      "</div>"
    );
  }

  function dateStripHTML() {
    var start = addDays(startOfDay(new Date()), booking.windowOffset);
    var end = addDays(start, 13);
    var todayIso = toISO(new Date());
    var cells = "";

    for (var i = 0; i < 14; i += 1) {
      var date = addDays(start, i);
      var iso = toISO(date);
      var closed = isClosedDay(date);
      var selected = booking.date === iso;
      var isToday = iso === todayIso;
      cells += (
        '<button type="button" class="date-btn' + (selected ? " is-selected" : "") +
          (closed ? " is-closed" : "") + '" data-action="select-date" data-date="' + iso +
          '" aria-pressed="' + selected + '" aria-label="' +
          esc(WEEKDAYS[date.getDay()] + " " + date.getDate() + " " + MONTHS[date.getMonth()]) +
          '"' + (closed ? " disabled" : "") + ">" +
          "<small>" + (isToday ? "اليوم" : WEEKDAYS_SHORT[date.getDay()]) + "</small>" +
          "<strong>" + date.getDate() + "</strong>" +
          "<span>" + MONTHS[date.getMonth()] + "</span>" +
        "</button>"
      );
    }

    return (
      '<div class="wizard-section">' +
        '<div class="wizard-section__label">' + icon("calendar") + "التاريخ" +
          '<span class="date-nav" style="margin-inline-start:auto">' +
            '<button type="button" class="date-nav__btn" data-action="date-prev" aria-label="الأسبوعين السابقين"' +
              (booking.windowOffset <= 0 ? " disabled" : "") + ">" + icon("arrow-right") + "</button>" +
            '<span class="date-nav__range">' + formatShortDate(start) + " — " + formatShortDate(end) + "</span>" +
            '<button type="button" class="date-nav__btn" data-action="date-next" aria-label="الأسبوعين التاليين"' +
              (booking.windowOffset >= 42 ? " disabled" : "") + ">" + icon("arrow-left") + "</button>" +
          "</span>" +
        "</div>" +
        '<div class="date-strip">' + cells + "</div>" +
      "</div>"
    );
  }

  function slotsHTML(service) {
    if (!booking.date) {
      return (
        '<div class="slot-empty">' + icon("info") +
          "<span>اختر يومًا من الشريط أعلاه لعرض الأوقات المتاحة.</span></div>"
      );
    }

    var date = parseISO(booking.date);
    if (!date || isClosedDay(date)) {
      return '<div class="slot-empty">' + icon("info") +
        "<span>العيادة مغلقة يوم الجمعة. يرجى اختيار يوم آخر من السبت إلى الخميس.</span></div>";
    }

    var items = daySlots(booking.date, service, booking.doctorId, booking.editingId);
    if (!items.length) {
      return '<div class="slot-empty">' + icon("info") +
        "<span>لا توجد أوقات متاحة لهذه الخدمة في هذا اليوم. جرّب يومًا آخر أو اتصل بالعيادة.</span></div>";
    }

    if (!items.some(function (item) { return item.available; })) {
      return '<div class="slot-empty">' + icon("alert") +
        "<span>كل الأوقات في هذا اليوم محجوزة. اختر يومًا آخر، أو اتصل بالعيادة على " +
        esc(clinic.phoneDisplay) + " للاستفسار عن قائمة الانتظار.</span></div>";
    }

    var groups = [
      { label: "صباحًا", items: items.filter(function (item) { return Number(item.time.slice(0, 2)) < 12; }) },
      { label: "بعد الزوال", items: items.filter(function (item) { return Number(item.time.slice(0, 2)) >= 12; }) }
    ];

    return groups.filter(function (group) { return group.items.length; }).map(function (group) {
      return (
        '<div class="slot-group">' +
          '<div class="slot-group__head">' + group.label + "</div>" +
          '<div class="slot-grid">' +
            group.items.map(function (item) {
              var selected = booking.time === item.time;
              return (
                '<button type="button" class="slot-btn' + (selected ? " is-selected" : "") +
                  '" data-action="select-slot" data-time="' + item.time +
                  '" aria-pressed="' + selected + '"' + (item.available ? "" : " disabled") + ">" +
                  item.time + "</button>"
              );
            }).join("") +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderStepSchedule() {
    var service = bookingService();
    if (!service) return renderStepService();
    var rel = relativeDayLabel(booking.date);
    var dateLabel = booking.date
      ? formatMediumDate(booking.date) + (rel ? " (" + rel + ")" : "")
      : "لم يتم اختيار يوم";

    return (
      wizardHead("الخطوة الثانية", "اختر يوم وساعة الموعد",
        "الأوقات المعروضة متاحة مبدئيًا لهذه الخدمة. تُحجز الأوقات المحلية على جهازك فور التأكيد.") +
      selectedServiceBar(service) +
      '<div class="wizard-section">' +
        '<div class="wizard-section__label">' + icon("stethoscope") + "الطبيب</div>" +
        doctorChoiceHTML(service) +
      "</div>" +
      dateStripHTML() +
      '<div class="wizard-section">' +
        '<div class="wizard-section__label">' + icon("clock") + "الساعة" +
          '<small style="margin-inline-start:auto">' + esc(dateLabel) + "</small>" +
        "</div>" +
        slotsHTML(service) +
        '<p class="field__hint" style="margin-top:8px">كل الأوقات بتوقيت الجزائر (UTC+1).</p>' +
      "</div>" +
      (service.mode === "request"
        ? '<div class="notice notice--warn" style="margin-top:16px">' + icon("alert") +
          "<div><strong>طلب مبدئي:</strong> مواعيد " + esc(service.shortName) +
          " تُؤكَّد هاتفيًا فقط. بعد إرسال الطلب، سيتصل بك فريق العيادة، ويُرجى إرسال نسخة من البطاقة الطبية عبر واتساب.</div></div>"
        : "")
    );
  }

  function patientFieldError(key) {
    return booking.errors[key]
      ? '<span class="field__error" id="err' + key.charAt(0).toUpperCase() + key.slice(1) + '">' +
        icon("alert") + esc(booking.errors[key]) + "</span>"
      : '<span class="field__error" id="err' + key.charAt(0).toUpperCase() + key.slice(1) + '" hidden></span>';
  }

  function renderStepPatient() {
    var p = booking.patient;
    var invalid = booking.errors;
    return (
      wizardHead("الخطوة الثالثة", "أخبرنا بمن سيحضر الموعد",
        "نحتاج فقط إلى الحد الأدنى من المعلومات لتأكيد الحجز والتواصل معك. لا تُرسل بياناتك تلقائيًا إلى أي خادم.") +
      '<form class="patient-form" id="patientForm" novalidate>' +
        '<div class="field field--full">' +
          '<label for="fieldName">الاسم الكامل <span class="req">*</span></label>' +
          '<input class="field__control" id="fieldName" name="name" data-field="name" type="text" autocomplete="name" ' +
            'placeholder="مثال: محمد بن علي" value="' + esc(p.name) + '" aria-invalid="' + (invalid.name ? "true" : "false") + '">' +
          patientFieldError("name") +
        "</div>" +
        '<div class="field">' +
          '<label for="fieldPhone">رقم الهاتف <span class="req">*</span></label>' +
          '<input class="field__control" id="fieldPhone" name="phone" data-field="phone" type="tel" inputmode="tel" ' +
            'autocomplete="tel" placeholder="05xx xx xx xx" dir="ltr" value="' + esc(p.phone) + '" aria-invalid="' + (invalid.phone ? "true" : "false") + '">' +
          patientFieldError("phone") +
        "</div>" +
        '<div class="field">' +
          '<label for="fieldAge">العمر <small>(اختياري)</small></label>' +
          '<input class="field__control" id="fieldAge" name="age" data-field="age" type="number" inputmode="numeric" ' +
            'min="1" max="120" placeholder="مثال: 32" value="' + esc(p.age) + '" aria-invalid="' + (invalid.age ? "true" : "false") + '">' +
          patientFieldError("age") +
        "</div>" +
        '<div class="field field--full">' +
          '<label for="fieldNotes">ملاحظات أو سبب الزيارة <small>(اختياري)</small></label>' +
          '<textarea class="field__control" id="fieldNotes" name="notes" data-field="notes" rows="3" ' +
            'placeholder="حساسية معروفة، أدوية حالية، أو أي معلومة تود أن يعرفها الطبيب.">' + esc(p.notes) + "</textarea>" +
        "</div>" +
        '<div class="field field--full">' +
          '<label class="checkbox' + (invalid.consent ? " is-invalid" : "") + '" for="fieldConsent">' +
            '<input type="checkbox" id="fieldConsent" name="consent" data-field="consent"' + (booking.consent ? " checked" : "") + ">" +
            "<span>أوافق على حفظ بيانات هذا الموعد على جهازي، وعلى تواصل العيادة معي لتأكيد الموعد. " +
              "يمكنني حذف الموعد من قسم «مواعيدي» في أي وقت.</span>" +
          "</label>" +
          patientFieldError("consent") +
        "</div>" +
      "</form>"
    );
  }

  function summaryRow(label, value) {
    return '<div class="summary-row"><span class="label">' + esc(label) +
      '</span><span class="value">' + value + "</span></div>";
  }

  function renderStepReview() {
    var service = bookingService();
    var doctor = bookingDoctor();
    var date = parseISO(booking.date);
    var p = booking.patient;
    var editLabel = booking.editingId ? "سيتم تحديث الحجز الحالي بنفس رقم الحجز." :
      "سيُحفظ الموعد على جهازك، ويمكنك إدارته من قسم «مواعيدي».";

    return (
      wizardHead("الخطوة الرابعة", "راجع موعدك قبل التأكيد",
        "تأكد من صحة المعلومات. يمكنك الرجوع لتعديل أي خطوة قبل الحفظ.") +
      '<div class="review">' +
        '<div class="review-block">' +
          '<div class="review-block__head"><span>الموعد</span>' +
            '<button type="button" data-action="edit-step" data-step="2">تعديل</button></div>' +
          '<div class="review-appt">' +
            '<span class="review-appt__date"><strong>' + (date ? date.getDate() : "—") +
              "</strong><small>" + (date ? MONTHS[date.getMonth()] : "") + "</small></span>" +
            '<span class="review-appt__meta"><strong>' + esc(service ? service.name : "") +
              "</strong><span>" + esc(doctor ? doctor.name : "") + "</span></span>" +
            '<span class="review-appt__time">' + esc(booking.time) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="review-block">' +
          '<div class="review-block__head"><span>بيانات المريض</span>' +
            '<button type="button" data-action="edit-step" data-step="3">تعديل</button></div>' +
          summaryRow("الاسم", esc(p.name)) +
          summaryRow("الهاتف", '<span dir="ltr">' + esc(p.phone) + "</span>") +
          (p.age ? summaryRow("العمر", esc(p.age) + " سنة") : "") +
          (p.notes ? summaryRow("ملاحظات", esc(p.notes).replace(/\n/g, "<br>")) : "") +
        "</div>" +
        '<div class="notice notice--info">' + icon("lock") + "<div>" + esc(editLabel) + "</div></div>" +
        (service && service.mode === "request"
          ? '<div class="notice notice--warn">' + icon("alert") +
            "<div><strong>تذكير:</strong> هذا الحجز طلب مبدئي. تُؤكَّد مواعيد الليزر والجراحة والتجميل هاتفيًا فقط، " +
            "ويُرجى إرسال نسخة من البطاقة الطبية عبر واتساب العيادة.</div></div>"
          : '<div class="notice notice--info">' + icon("check-circle") +
            "<div><strong>تأكيد فوري:</strong> سيُسجَّل الموعد مباشرة بعد الضغط على «تأكيد الحجز».</div></div>") +
      "</div>"
    );
  }

  function successHTML() {
    var record = booking.saved;
    if (!record) return "";
    var service = getService(record.serviceId);
    var doctor = getDoctor(record.doctorId);
    var date = parseISO(record.date);
    var pending = record.status === "pending";
    var editing = !!booking.editingId;
    var title = pending ? "تم إرسال طلب الحجز" : editing ? "تم تحديث موعدك" : "تم تأكيد موعدك";
    var lead = pending
      ? "طلبك محفوظ الآن على جهازك. سيتصل بك فريق العيادة لتأكيد الموعد النهائي، ويُرجى إرسال نسخة من البطاقة الطبية عبر واتساب."
      : "موعدك محفوظ على جهازك. أضفه إلى تقويمك لتذكيرك، ويمكنك إدارته في أي وقت من قسم «مواعيدي».";

    return (
      '<div class="success">' +
        '<span class="success__seal' + (pending ? " success__seal--pending" : "") + '">' +
          icon(pending ? "clock" : "check") + "</span>" +
        "<h3>" + esc(title) + "</h3>" +
        '<p class="success__lead">' + esc(lead) + "</p>" +
        '<span class="ref-pill">' + icon("lock") + "<span>" + esc(record.id) + "</span></span>" +
        '<div class="success-details">' +
          "<div><small>التاريخ</small><strong>" + esc(formatMediumDate(record.date)) + "</strong></div>" +
          "<div><small>الساعة</small><strong dir=\"ltr\">" + esc(record.time) + "</strong></div>" +
          "<div><small>الخدمة</small><strong>" + esc(service ? service.shortName : "") + "</strong></div>" +
          "<div><small>الطبيب</small><strong>" + esc(doctor ? doctor.name : "") + "</strong></div>" +
        "</div>" +
        '<div class="success-actions">' +
          '<button class="btn btn--' + (pending ? "whatsapp" : "primary") + ' btn--sm" type="button" ' +
            'data-action="add-calendar" data-ref="' + esc(record.id) + '">' + icon("calendar") + " أضف للتقويم</button>" +
          '<a class="btn btn--' + (pending ? "gold" : "outline") + ' btn--sm" href="' +
            esc(whatsappLink(record)) + '" target="_blank" rel="noopener">' + icon("whatsapp") +
            (pending ? " أرسل البطاقة الطبية" : " تأكيد عبر واتساب") + "</a>" +
          '<button class="btn btn--ghost btn--sm" type="button" data-action="view-appointments">' +
            icon("calendar-check") + " مواعيدي</button>" +
        "</div>" +
        '<button class="service-card__cta" type="button" data-action="book-another" style="margin-top:14px">' +
          icon("plus") + " حجز موعد آخر</button>" +
        (pending
          ? '<div class="notice notice--warn" style="margin-top:16px;text-align:start">' + icon("phone") +
            "<div>لتأكيد الموعد، اتصل بالعيادة على <strong>" + esc(clinic.phoneDisplay) +
            "</strong> أو راسلها على واتساب مع رقم الحجز.</div></div>"
          : "") +
      "</div>"
    );
  }

  function bookingActionsHTML() {
    var defs = bookingStepDefs();
    var total = defs.length;
    var service = bookingService();
    var isContact = !!(service && service.mode === "contact");
    var hint = '<span class="booking-actions__hint">الخطوة ' + Math.min(booking.step, total) + " من " + total + "</span>";
    var back = booking.step > 1
      ? '<button class="btn btn--ghost" type="button" data-action="wizard-back">' + icon("arrow-right") + " رجوع</button>"
      : "";
    var next = "";

    if (booking.step === 1) {
      next = '<button class="btn btn--primary" type="button" data-action="wizard-next"' +
        (booking.serviceId ? "" : " disabled") + ">" +
        (isContact ? "متابعة إلى التواصل " : "متابعة إلى الطبيب ") + icon("arrow-left") + "</button>";
    } else if (booking.step === 2 && !isContact) {
      next = '<button class="btn btn--primary" type="button" data-action="wizard-next"' +
        (booking.doctorId ? "" : " disabled") + ">متابعة إلى رابط الحجز " + icon("arrow-left") + "</button>";
    }

    return back + hint + '<div class="booking-actions__right">' + next + "</div>";
  }

  function renderBooking() {
    var body = $("#bookingBody");
    var actions = $("#bookingActions");
    var progress = $("#bookingProgress");
    if (!body || !actions) return;

    var service = bookingService();
    var isContact = !!(service && service.mode === "contact");
    var total = bookingStepDefs().length;

    if (progress) progress.style.width = Math.min(100, (booking.step / total) * 100) + "%";
    renderBookingSteps();

    if (booking.step === 1) body.innerHTML = renderStepService();
    else if (booking.step === 2) {
      body.innerHTML = isContact ? renderStepContact() : renderStepDoctor();
    } else body.innerHTML = renderStepRedirect();

    actions.innerHTML = bookingActionsHTML();
  }

  function startBooking(serviceId) {
    var service = serviceId ? getService(serviceId) : null;
    booking = newBookingState(service ? service.id : "");
    if (service) booking.step = 2;
    renderBooking();
    scrollToBooking();
    focusWizard();
  }

  function resetBooking(serviceId) {
    booking = newBookingState(serviceId || "");
    renderBooking();
  }

  /* ------------------------------------------------------------------------
     11. التحقق من بيانات المريض
     ------------------------------------------------------------------------ */
  function syncPatientFromForm() {
    var name = $("#fieldName");
    var phone = $("#fieldPhone");
    var age = $("#fieldAge");
    var notes = $("#fieldNotes");
    var consent = $("#fieldConsent");
    if (name) booking.patient.name = name.value;
    if (phone) booking.patient.phone = phone.value;
    if (age) booking.patient.age = age.value;
    if (notes) booking.patient.notes = notes.value;
    if (consent) booking.consent = consent.checked;
  }

  function validatePatient() {
    syncPatientFromForm();
    var errors = {};
    var name = booking.patient.name.trim();
    var phoneDigits = booking.patient.phone.replace(/[^\d]/g, "");
    var age = booking.patient.age === "" ? null : Number(booking.patient.age);

    if (name.length < 3) errors.name = "يرجى إدخال الاسم الكامل (3 أحرف على الأقل).";
    if (phoneDigits.length < 9 || phoneDigits.length > 13) {
      errors.phone = "يرجى إدخال رقم هاتف صحيح (9 إلى 13 رقمًا).";
    }
    if (age !== null && (!Number.isFinite(age) || age < 1 || age > 120)) {
      errors.age = "يرجى إدخال عمر صحيح بين 1 و120.";
    }
    if (!booking.consent) errors.consent = "يجب الموافقة قبل المتابعة.";

    booking.errors = errors;
    paintPatientErrors();
    return Object.keys(errors).length === 0;
  }

  function paintPatientErrors() {
    var map = {
      name: "fieldName",
      phone: "fieldPhone",
      age: "fieldAge",
      consent: "fieldConsent"
    };
    Object.keys(map).forEach(function (key) {
      var control = document.getElementById(map[key]);
      var error = document.getElementById("err" + key.charAt(0).toUpperCase() + key.slice(1));
      var message = booking.errors[key];
      if (control) {
        control.setAttribute("aria-invalid", message ? "true" : "false");
        if (key === "consent" && control.closest(".checkbox")) {
          control.closest(".checkbox").classList.toggle("is-invalid", !!message);
        }
      }
      if (error) {
        error.hidden = !message;
        error.innerHTML = message ? icon("alert") + esc(message) : "";
      }
    });
  }

  function focusFirstInvalid() {
    var order = ["name", "phone", "age", "consent"];
    for (var i = 0; i < order.length; i += 1) {
      if (booking.errors[order[i]]) {
        var id = { name: "fieldName", phone: "fieldPhone", age: "fieldAge", consent: "fieldConsent" }[order[i]];
        var field = document.getElementById(id);
        if (field) {
          field.focus({ preventScroll: true });
          field.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
    }
  }

  /* ------------------------------------------------------------------------
     12. حفظ الحجز
     ------------------------------------------------------------------------ */
  function makeRef() {
    var ref;
    var guard = 0;
    do {
      ref = "HK-" + Math.floor(1000 + Math.random() * 9000) + "-" + Math.floor(100 + Math.random() * 900);
      guard += 1;
    } while (findBooking(ref) && guard < 20);
    return ref;
  }

  function persistBooking() {
    if (submitting) return;
    if (!validatePatient()) {
      focusFirstInvalid();
      toast("error", "بيانات غير مكتملة", "يرجى تصحيح الحقول المظللة ثم المحاولة مجددًا.");
      return;
    }
    var service = bookingService();
    var doctor = bookingDoctor();
    if (!service || !booking.date || !booking.time || !doctor) {
      toast("error", "الموعد غير مكتمل", "يرجى اختيار الطبيب واليوم والساعة.");
      booking.step = 2;
      renderBooking();
      return;
    }

    submitting = true;
    var existing = booking.editingId ? findBooking(booking.editingId) : null;
    var wasEditing = !!existing;
    var status = service.mode === "online" ? "confirmed" : "pending";
    var nowIso = new Date().toISOString();
    var record = existing ? existing : {
      id: makeRef(),
      createdAt: nowIso,
      source: "pwa"
    };

    record.serviceId = service.id;
    record.doctorId = doctor.id;
    record.date = booking.date;
    record.time = booking.time;
    record.mode = service.mode;
    record.status = status;
    record.updatedAt = nowIso;
    record.patient = {
      name: booking.patient.name.trim(),
      phone: booking.patient.phone.trim(),
      age: booking.patient.age === "" ? "" : Number(booking.patient.age),
      notes: booking.patient.notes.trim()
    };

    if (!existing) bookings.push(record);
    if (!saveBookings()) {
      submitting = false;
      return;
    }

    booking.saved = record;
    booking.done = true;
    booking.editingId = existing ? existing.id : null;
    submitting = false;

    renderBooking();
    renderAppointments();
    refreshNextSlot();

    if (record.status === "confirmed") fireConfetti();
    toast(
      record.status === "confirmed" ? "success" : "info",
      record.status === "confirmed" ? (wasEditing ? "تم تحديث الموعد" : "تم تأكيد الموعد") : "تم إرسال طلب الحجز",
      record.status === "confirmed"
        ? "رقم الحجز " + record.id + " — أضفه إلى تقويمك."
        : "سيتم التواصل معك هاتفيًا للتأكيد. رقم الحجز " + record.id + "."
    );

    postBooking(record);

    window.setTimeout(function () {
      var panel = $(".booking-panel");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }

  function postBooking(record) {
    var url = clinic.bookingEndpoint;
    if (!url || typeof fetch !== "function") return;
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record)
    }).catch(function () {
      /* الحفظ المحلي هو المصدر الأساسي؛ فشل المزامنة لا يمنع الحجز */
    });
  }

  /* ------------------------------------------------------------------------
     13. قائمة المواعيد
     ------------------------------------------------------------------------ */
  var appointmentsFilter = "upcoming";

  function setAppointmentsFilter(filter) {
    appointmentsFilter = filter || "upcoming";
    $$(".segmented__btn").forEach(function (btn) {
      var active = btn.dataset.filter === appointmentsFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderAppointments();
  }

  function appointmentStatus(record) {
    var now = new Date();
    var past = dateTimeOf(record.date, record.time) < now;
    if (record.status === "cancelled") return { label: "ملغى", cls: "status-pill--cancelled", past: false };
    if (past) return { label: "منتهي", cls: "status-pill--past", past: true };
    if (record.status === "pending") return { label: "بانتظار التأكيد", cls: "status-pill--pending", past: false };
    return { label: "مؤكد", cls: "status-pill--success", past: false };
  }

  function filteredAppointments() {
    var now = new Date();
    var list = bookings.slice();
    if (appointmentsFilter === "cancelled") {
      return list.filter(function (b) { return b.status === "cancelled"; }).sort(function (a, b) {
        return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
      });
    }
    if (appointmentsFilter === "past") {
      return list.filter(function (b) {
        return b.status !== "cancelled" && dateTimeOf(b.date, b.time) < now;
      }).sort(sortByDateTimeDesc);
    }
    return list.filter(function (b) {
      return b.status !== "cancelled" && dateTimeOf(b.date, b.time) >= now;
    }).sort(sortByDateTimeAsc);
  }

  function appointmentCard(record) {
    var service = getService(record.serviceId) || { shortName: "موعد", name: "موعد", duration: 0 };
    var doctor = getDoctor(record.doctorId);
    var date = parseISO(record.date);
    var status = appointmentStatus(record);
    var cancelled = record.status === "cancelled";
    var actions = '<button class="appt-action" type="button" data-action="view-details" data-ref="' +
      esc(record.id) + '">' + icon("notes") + " التفاصيل</button>";

    if (!cancelled && !status.past) {
      actions +=
        '<button class="appt-action" type="button" data-action="add-calendar" data-ref="' + esc(record.id) + '">' +
          icon("calendar") + " التقويم</button>" +
        '<button class="appt-action appt-action--primary" type="button" data-action="reschedule" data-ref="' +
          esc(record.id) + '">' + icon("edit") + " إعادة جدولة</button>" +
        '<button class="appt-action appt-action--danger" type="button" data-action="cancel-booking" data-ref="' +
          esc(record.id) + '">' + icon("close") + " إلغاء</button>";
    } else if (cancelled) {
      actions +=
        '<button class="appt-action" type="button" data-action="rebook" data-ref="' + esc(record.id) + '">' +
          icon("refresh") + " حجز جديد</button>" +
        '<button class="appt-action appt-action--danger" type="button" data-action="delete-booking" data-ref="' +
          esc(record.id) + '">' + icon("trash") + " حذف</button>";
    } else {
      actions +=
        '<button class="appt-action" type="button" data-action="rebook" data-ref="' + esc(record.id) + '">' +
          icon("refresh") + " حجز موعد جديد</button>";
    }

    return (
      '<article class="appt-card' + (cancelled ? " appt-card--cancelled" : "") + '">' +
        '<div class="appt-date"><strong>' + (date ? date.getDate() : "—") + "</strong><small>" +
          (date ? MONTHS[date.getMonth()] : "") + "</small></div>" +
        '<div class="appt-main">' +
          '<div class="appt-top">' +
            "<div><h3>" + esc(service.shortName) + "</h3>" +
              '<span class="appt-ref">' + esc(record.id) + "</span></div>" +
            '<span class="status-pill ' + status.cls + '">' + status.label + "</span>" +
          "</div>" +
          '<div class="appt-meta">' +
            "<span>" + icon("clock") + '<span dir="ltr">' + esc(record.time) + "</span></span>" +
            (doctor ? "<span>" + icon("user") + esc(doctor.name) + "</span>" : "") +
            "<span>" + icon("calendar") + esc(formatMediumDate(record.date)) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="appt-actions">' + actions + "</div>" +
      "</article>"
    );
  }

  function emptyAppointmentsHTML() {
    var messages = {
      upcoming: {
        title: "لا توجد مواعيد قادمة",
        text: "احجز موعدك الأول في أقل من دقيقة، وسيظهر هنا مباشرة مع رقم الحجز.",
        icon: "calendar-check"
      },
      past: {
        title: "لا توجد مواعيد سابقة",
        text: "ستظهر هنا المواعيد التي حضرتها أو التي انتهى وقتها.",
        icon: "clock"
      },
      cancelled: {
        title: "لا توجد مواعيد ملغاة",
        text: "كل مواعيدك نشطة. إذا ألغيت موعدًا فستجده في هذه القائمة.",
        icon: "close"
      }
    };
    var info = messages[appointmentsFilter] || messages.upcoming;
    return (
      '<div class="appt-empty">' +
        '<span class="appt-empty__icon">' + icon(info.icon) + "</span>" +
        "<h3>" + info.title + "</h3>" +
        "<p>" + info.text + "</p>" +
        '<button class="btn btn--primary btn--sm" type="button" data-action="start-booking">' +
          icon("calendar") + " احجز موعدًا</button>" +
      "</div>"
    );
  }

  function renderAppointments() {
    var list = $("#appointmentsList");
    if (!list) return;
    var items = filteredAppointments();

    if (!items.length) {
      list.innerHTML = emptyAppointmentsHTML();
    } else {
      list.innerHTML = items.map(appointmentCard).join("");
    }

    var count = $("#appointmentsCount");
    if (count) {
      count.textContent = items.length
        ? arabicCount(items.length, "موعد واحد", "موعدان", "مواعيد", "موعدًا")
        : "لا توجد مواعيد";
    }

    var upcoming = futureBookings();
    var badge = $("#apptBadge");
    if (badge) {
      badge.textContent = String(upcoming.length);
      badge.hidden = upcoming.length === 0;
    }
  }

  /* ------------------------------------------------------------------------
     14. واتساب والتقويم
     ------------------------------------------------------------------------ */
  function whatsappLink(record) {
    var service = getService(record.serviceId);
    var doctor = getDoctor(record.doctorId);
    var patient = record.patient || {};
    var pending = record.status === "pending";
    var lines = [
      "مرحبًا عيادة الحكيم عبد العزيز م،",
      "أنا " + (patient.name || "مريض") + " وأرغب في " + (pending ? "تأكيد طلب الحجز" : "تأكيد موعدي") + ".",
      "رقم الحجز: " + record.id,
      "الخدمة: " + (service ? service.name : record.serviceId),
      "التاريخ: " + formatMediumDate(record.date) + " — " + record.time,
      doctor ? "الطبيب: " + doctor.name : "",
      patient.phone ? "الهاتف: " + patient.phone : "",
      "",
      pending
        ? "سأرسل نسخة من البطاقة الطبية في هذه المحادثة. أرجو تأكيد الموعد هاتفيًا."
        : "أرجو تأكيد استلام الحجز. شكرًا لكم."
    ].filter(Boolean);
    return "https://wa.me/" + clinic.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function icsEscape(value) {
    return String(value || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function icsDate(date) {
    return date.getUTCFullYear() + pad2(date.getUTCMonth() + 1) + pad2(date.getUTCDate()) +
      "T" + pad2(date.getUTCHours()) + pad2(date.getUTCMinutes()) + pad2(date.getUTCSeconds()) + "Z";
  }

  function buildICS(record) {
    var service = getService(record.serviceId);
    var doctor = getDoctor(record.doctorId);
    var patient = record.patient || {};
    var duration = service ? service.duration : 30;
    var parts = String(record.date).split("-").map(Number);
    var hm = String(record.time || "08:30").split(":").map(Number);
    // الجزائر تعمل بالتوقيت UTC+1 طوال السنة
    var start = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], hm[0] - 1, hm[1], 0));
    var end = new Date(start.getTime() + duration * 60000);
    var summary = "موعد " + (service ? service.shortName : "") + " — عيادة الحكيم عبد العزيز م";
    var description = [
      "رقم الحجز: " + record.id,
      "الطبيب: " + (doctor ? doctor.name : ""),
      "الهاتف: " + (patient.phone || ""),
      record.status === "pending" ? "الموعد بانتظار تأكيد هاتفي من العيادة." : "الموعد مؤكد.",
      "عيادة طب وجراحة الجلد الحكيم عبد العزيز محمد — غرداية، الجزائر",
      "الهاتف: " + clinic.phoneDisplay + " / " + clinic.mobileDisplay
    ].join("\n");

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Hakim Clinic//Appointments//AR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + icsEscape(record.id) + "@hakim-clinic",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:" + icsEscape(summary),
      "DESCRIPTION:" + icsEscape(description),
      "LOCATION:" + icsEscape("عيادة الحكيم عبد العزيز م، غرداية، الجزائر"),
      "STATUS:" + (record.status === "pending" ? "TENTATIVE" : "CONFIRMED"),
      "BEGIN:VALARM",
      "TRIGGER:-PT2H",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + icsEscape("تذكير: موعدك في عيادة الحكيم عبد العزيز م بعد ساعتين"),
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
  }

  function downloadICS(record) {
    var ics = buildICS(record);
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "hakim-" + record.id + ".ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  /* ------------------------------------------------------------------------
     15. تفاصيل الموعد
     ------------------------------------------------------------------------ */
  function renderDetails(record) {
    var service = getService(record.serviceId) || { name: "موعد", shortName: "موعد", duration: 0 };
    var doctor = getDoctor(record.doctorId);
    var patient = record.patient || {};
    var date = parseISO(record.date);
    var status = appointmentStatus(record);
    var upcoming = !status.past && record.status !== "cancelled";

    var actions =
      (upcoming
        ? '<button class="appt-action" type="button" data-action="add-calendar" data-ref="' + esc(record.id) + '">' +
          icon("calendar") + " أضف للتقويم</button>"
        : "") +
      (upcoming
        ? '<button class="appt-action appt-action--primary" type="button" data-action="reschedule" data-ref="' +
          esc(record.id) + '">' + icon("edit") + " إعادة جدولة</button>" +
          '<button class="appt-action appt-action--danger" type="button" data-action="cancel-booking" data-ref="' +
          esc(record.id) + '">' + icon("close") + " إلغاء الموعد</button>"
        : '<button class="appt-action" type="button" data-action="rebook" data-ref="' + esc(record.id) + '">' +
          icon("refresh") + " حجز موعد جديد</button>") +
      '<a class="appt-action" href="' + esc(whatsappLink(record)) +
        '" target="_blank" rel="noopener">' + icon("whatsapp") + " واتساب</a>";

    return (
      '<div class="details-head">' +
        '<span class="review-appt__date"><strong>' + (date ? date.getDate() : "—") +
          "</strong><small>" + (date ? MONTHS[date.getMonth()] : "") + "</small></span>" +
        '<div class="details-head__meta"><strong style="font-size:1rem;font-weight:800">' +
          esc(service.shortName) + "</strong><small>" + esc(formatLongDate(record.date)) +
          " · " + esc(record.time) + "</small></div>" +
        '<span class="status-pill ' + status.cls + '">' + status.label + "</span>" +
      "</div>" +
      '<div class="success-details">' +
        "<div><small>رقم الحجز</small><strong dir=\"ltr\">" + esc(record.id) + "</strong></div>" +
        "<div><small>الطبيب</small><strong>" + esc(doctor ? doctor.name : "—") + "</strong></div>" +
        "<div><small>المريض</small><strong>" + esc(patient.name || "—") + "</strong></div>" +
        "<div><small>الهاتف</small><strong dir=\"ltr\">" + esc(patient.phone || "—") + "</strong></div>" +
        (patient.age ? "<div><small>العمر</small><strong>" + esc(patient.age) + " سنة</strong></div>" : "") +
      "</div>" +
      (patient.notes
        ? '<div class="notice notice--info details-note">' + icon("notes") +
          "<div><strong>ملاحظات:</strong> " + esc(patient.notes).replace(/\n/g, "<br>") + "</div></div>"
        : "") +
      (record.status === "pending"
        ? '<div class="notice notice--warn details-note">' + icon("phone") +
          "<div>هذا الموعد بانتظار التأكيد الهاتفي. اتصل بالعيادة على <strong>" +
          esc(clinic.phoneDisplay) + "</strong> أو أرسل البطاقة الطبية عبر واتساب.</div></div>"
        : "") +
      '<div class="details-actions">' + actions + "</div>"
    );
  }

  function openDetails(ref) {
    var record = findBooking(ref);
    if (!record) {
      toast("error", "الموعد غير موجود", "ربما حُذف من هذا الجهاز.");
      return;
    }
    var title = $("#detailsTitle");
    var body = $("#detailsBody");
    if (title) title.textContent = "تفاصيل الموعد";
    if (body) body.innerHTML = renderDetails(record);
    var dlg = $("#detailsDialog");
    if (dlg && !dlg.open) dlg.showModal();
  }

  /* ------------------------------------------------------------------------
     16. إعادة الجدولة والإلغاء والحذف
     ------------------------------------------------------------------------ */
  function startReschedule(ref) {
    var record = findBooking(ref);
    if (!record) return;
    if (record.status === "cancelled") {
      toast("error", "لا يمكن تعديل موعد ملغى", "يمكنك حجز موعد جديد بدلًا منه.");
      return;
    }
    if (dateTimeOf(record.date, record.time) < new Date()) {
      toast("error", "الموعد منتهٍ", "لا يمكن إعادة جدولة موعد مضى. احجز موعدًا جديدًا.");
      return;
    }
    var service = getService(record.serviceId);
    booking = newBookingState(record.serviceId);
    booking.step = 2;
    booking.doctorId = record.doctorId || (service ? defaultDoctor(service.id).id : "");
    booking.date = record.date;
    booking.time = record.time;
    booking.patient = {
      name: (record.patient && record.patient.name) || "",
      phone: (record.patient && record.patient.phone) || "",
      age: record.patient && record.patient.age != null ? String(record.patient.age) : "",
      notes: (record.patient && record.patient.notes) || ""
    };
    booking.consent = true;
    booking.editingId = record.id;
    booking.windowOffset = windowOffsetFor(record.date);
    renderBooking();
    scrollToBooking();
    focusWizard();
    toast("info", "وضع التعديل", "اختر التاريخ أو الساعة الجديدة ثم احفظ التعديلات.");
  }

  function cancelBooking(ref) {
    var record = findBooking(ref);
    if (!record || record.status === "cancelled") return;
    var service = getService(record.serviceId);
    askConfirm({
      title: "إلغاء الموعد؟",
      body: "سيتم إلغاء موعد " + (service ? service.shortName : "") + " يوم " +
        formatMediumDate(record.date) + " على الساعة " + record.time +
        ". يمكنك حجز موعد جديد لاحقًا.",
      okLabel: "نعم، ألغِ الموعد",
      danger: true,
      icon: "alert"
    }).then(function (confirmed) {
      if (!confirmed) return;
      record.status = "cancelled";
      record.updatedAt = new Date().toISOString();
      saveBookings();
      if (booking.saved && booking.saved.id === ref) {
        booking = newBookingState();
        renderBooking();
      }
      renderAppointments();
      refreshNextSlot();
      toast("success", "تم إلغاء الموعد", "رقم الحجز " + ref + " أصبح ملغى.");
    });
  }

  function deleteBooking(ref) {
    var record = findBooking(ref);
    if (!record) return;
    askConfirm({
      title: "حذف الموعد نهائيًا؟",
      body: "سيُحذف هذا الموعد من ذاكرة جهازك ولا يمكن استرجاعه. إن كنت تريد الاحتفاظ بسجل الموعد، استخدم الإلغاء بدلًا من الحذف.",
      okLabel: "حذف نهائي",
      danger: true,
      icon: "trash"
    }).then(function (confirmed) {
      if (!confirmed) return;
      bookings = bookings.filter(function (b) { return b.id !== ref; });
      saveBookings();
      if (booking.saved && booking.saved.id === ref) {
        booking = newBookingState();
        renderBooking();
      }
      renderAppointments();
      refreshNextSlot();
      toast("success", "تم حذف الموعد", "أُزيل الموعد " + ref + " من هذا الجهاز.");
    });
  }

  /* ------------------------------------------------------------------------
     17. تأثير الاحتفال
     ------------------------------------------------------------------------ */
  function fireConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    var colors = ["#C9A227", "#E7CD7D", "#0B5348", "#2E9A85", "#F0D58A", "#A85B60"];

    for (var i = 0; i < 42; i += 1) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = (Math.random() * 100) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
      piece.style.animationDelay = (Math.random() * 0.5) + "s";
      piece.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");
      piece.style.setProperty("--spin", (Math.random() * 900 + 360) + "deg");
      layer.appendChild(piece);
    }

    document.body.appendChild(layer);
    window.setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 4600);
  }

  /* ------------------------------------------------------------------------
     18. أحداث الواجهة
     ------------------------------------------------------------------------ */
  function scrollToAppointments() {
    var section = document.getElementById("appointments");
    if (!section) return;
    var header = document.getElementById("siteHeader");
    var offset = (header ? header.offsetHeight : 0) + 12;
    window.scrollTo({
      top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset),
      behavior: "smooth"
    });
  }

  function handleWizardNext() {
    if (booking.step === 1) {
      if (!booking.serviceId) {
        toast("error", "اختر خدمة أولًا", "حدّد الخدمة المطلوبة للمتابعة.");
        return;
      }
      booking.step = 2;
      renderBooking();
      focusWizard();
      return;
    }

    if (booking.step === 2) {
      var service = bookingService();
      if (service && service.mode === "contact") return;
      if (!booking.doctorId) {
        toast("error", "اختر الطبيب", "حدّد الطبيب الذي ترغب في الحجز معه.");
        return;
      }
      booking.step = 3;
      renderBooking();
      focusWizard();
    }
  }

  /* ------------------------------------------------------------------------
     16. المساعد الاستشاري (محلي)
     ------------------------------------------------------------------------ */
  function assistantPanel() { return document.getElementById("assistantPanel"); }
  function assistantMessages() { return document.getElementById("assistantMessages"); }

  function toggleAssistant(force) {
    var panel = assistantPanel();
    var fab = document.querySelector('[data-action="toggle-assistant"][aria-controls="assistantPanel"]');
    if (!panel) return;
    var open = typeof force === "boolean" ? force : panel.hidden;
    panel.hidden = !open;
    if (fab) fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var input = document.getElementById("assistantInput");
      if (input) input.focus({ preventScroll: true });
    }
  }

  function appendAssistantMessage(text, who, links) {
    var box = assistantMessages();
    if (!box) return;
    var div = document.createElement("div");
    div.className = "assistant-msg assistant-msg--" + (who === "user" ? "user" : "bot");
    var p = document.createElement("p");
    p.textContent = text;
    div.appendChild(p);
    if (links && links.length) {
      var actions = document.createElement("div");
      actions.className = "assistant-msg__links";
      links.forEach(function (link) {
        var a = document.createElement(link.action ? "button" : "a");
        a.className = "assistant-link";
        if (link.action) {
          a.type = "button";
          a.setAttribute("data-action", link.action);
          if (link.service) a.setAttribute("data-service", link.service);
          if (link.hrefTarget) a.setAttribute("data-href", link.hrefTarget);
        } else {
          a.href = link.href;
          if (link.external) { a.target = "_blank"; a.rel = "noopener"; }
        }
        a.textContent = link.label;
        actions.appendChild(a);
      });
      div.appendChild(actions);
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ء/g, "")
      .replace(/[^\u0600-\u06FFa-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function assistantAnswer(question) {
    var q = normalizeText(question);
    var links = [
      { label: "احجز موعدًا", action: "start-booking" },
      { label: "اتصل بالعيادة", href: "tel:+21329586868" },
      { label: "واتساب", href: "https://wa.me/213799605613", external: true }
    ];

    function hasAny(words) {
      return words.some(function (w) { return q.indexOf(normalizeText(w)) !== -1; });
    }

    if (!q) {
      return { text: "اكتب سؤالك وسأساعدك بخصوص الحجز أو الخدمات أو أوقات العمل.", links: links };
    }

    if (hasAny(["حجز", "موعد", "احجز", "كيف اسجل", "تسجيل", "طريقة الحجز"])) {
      return {
        text: "للفحوصات والمتابعة (الاستشارة الجلدية): يتم الحجز عبر التطبيق أيام السبت والثلاثاء ابتداءً من الساعة 08:00 صباحًا حسب الأماكن المتاحة (اختر الخدمة ثم الطبيب ثم رابط الحجز). أما بقية الخدمات الأخرى فيتم الحجز مباشرة عبر أرقام الهاتف/واتساب العيادة: 029 58 68 68 / 0799 60 56 13. وأدام الله لكم الصحة والعافية.",
        links: links
      };
    }

    if (hasAny(["ساع", "وقت", "متى", "تفتح", "تغلق", "دوام", "عمل"])) {
      return {
        text: "أوقات العمل: السبت إلى الخميس من 08:30 صباحًا إلى 14:00. يوم الجمعة مغلق. ملاحظة: حجز الفحوصات والمتابعة عبر التطبيق يكون أيام السبت والثلاثاء ابتداءً من 08:00 صباحًا حسب الأماكن المتاحة.",
        links: links
      };
    }

    if (hasAny(["عنوان", "مكان", "وين", "اين", "خريط", "غردايه"])) {
      return {
        text: "العيادة في غرداية، الجزائر. يمكنك فتح قسم «اتصل بنا» لرؤية الخريطة والعنوان، أو الاتصال مباشرة على 029 58 68 68.",
        links: [
          { label: "قسم الاتصال", href: "#contact" },
          { label: "اتصل بالعيادة", href: "tel:+21329586868" }
        ]
      };
    }

    if (hasAny(["وشم", "تاتو", "اليكساندريت", "alexandrit", "q switched", "q-switched", "qswitched"]) || (hasAny(["ليزر"]) && hasAny(["شعر", "ازاله الشعر", "إزالة الشعر", "ازالة الوشم", "إزالة الوشم"]))) {
      var laser = getService("laser-hair-tattoo");
      return {
        text: "نعم. تتوفر خدمة «" + (laser ? laser.name : "ليزر إزالة الشعر والوشم") + "». إزالة الشعر بتقنية Alexandrit، وإزالة الوشم/التصبغات بتقنية Q-switched حسب نوع البشرة ولون الشعر/الوشم. الحجز لهذه الخدمة يكون مباشرة عبر الهاتف أو واتساب العيادة.",
        links: [
          { label: "احجز عبر واتساب", href: "https://wa.me/" + clinic.whatsapp + "?text=" + encodeURIComponent("السلام عليكم، أرغب في حجز موعد لخدمة: ليزر إزالة الشعر والوشم (Alexandrit & Q-switched)"), external: true },
          { label: "اتصل بالعيادة", href: "tel:" + clinic.phoneRaw }
        ]
      };
    }

    if (hasAny(["خدم", "علاج", "ليزر", "بوتوكس", "فيلر", "بلازما", "هيدرافاسيال", "تذويب", "جراح", "حب شباب", "اكزيما", "صدفيه", "بهاق"])) {
      var names = H.services.map(function (s) { return "• " + s.name; }).join("\n");
      var extra = "للحالات الجلدية (حب الشباب، الأكزيما، الصدفية، البهاق، التساقط...) يُنصح بحجز استشارة جلدية للتشخيص.";
      return {
        text: "خدمات العيادة:\n" + names + "\n\n" + extra,
        links: links
      };
    }

    if (hasAny(["سعر", "ثمن", "كم", "تكلف"])) {
      return {
        text: "تختلف التكلفة حسب الحالة ونوع الخدمة وعدد الجلسات. للحصول على السعر الدقيق، تواصل مع العيادة عبر الهاتف أو واتساب أو احجز استشارة تقييم.",
        links: links
      };
    }

    if (hasAny(["الغاء", "تعديل", "تغيير"])) {
      return {
        text: "يمكنك تعديل أو إلغاء موعد الاستشارة من رابط الحجز نفسه على منصة زكال، أو التواصل مع العيادة مباشرة على 029 58 68 68 / واتساب.",
        links: links
      };
    }

    // FAQ keyword fallback
    var best = null;
    var bestScore = 0;
    H.faqs.forEach(function (faq) {
      var hay = normalizeText(faq.q + " " + faq.a);
      var score = 0;
      q.split(" ").forEach(function (token) {
        if (token.length < 3) return;
        if (hay.indexOf(token) !== -1) score += 1;
      });
      if (score > bestScore) { bestScore = score; best = faq; }
    });
    if (best && bestScore > 0) {
      return { text: best.a, links: links };
    }

    return {
      text: "يمكنني مساعدتك في: طريقة الحجز، أوقات العمل، خدمات العيادة (بما فيها ليزر إزالة الشعر والوشم Alexandrit & Q-switched)، والعنوان. للحالة الطبية الخاصة، الأفضل حجز استشارة جلدية لأن هذا المساعد للإرشاد العام فقط.",
      links: links
    };
  }

  function askAssistant(question) {
    var q = String(question || "").trim();
    if (!q) return;
    appendAssistantMessage(q, "user");
    var answer = assistantAnswer(q);
    window.setTimeout(function () {
      appendAssistantMessage(answer.text, "bot", answer.links);
    }, 120);
  }


  /* ------------------------------------------------------------------------
     تطبيق اللغة على الواجهة
     ------------------------------------------------------------------------ */
  function setElText(el, val, html) {
    if (!el) return;
    if (html) { el.innerHTML = val; return; }
    // preserve leading SVG icon if present
    var svg = el.querySelector(':scope > svg.icon');
    if (svg) {
      // remove text nodes
      Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 3) el.removeChild(n); });
      var span = el.querySelector(':scope > span[data-i18n-text]');
      if (!span) { span = document.createElement('span'); span.setAttribute('data-i18n-text','1'); el.appendChild(span); }
      span.textContent = val;
      // but keep order: if original had text before svg in RTL/LTR, easier to just set last text span
      return;
    }
    el.textContent = val;
  }
  function setBtnText(sel, key) {
    var el = $(sel); if (!el) return;
    // keep svg
    var svg = el.querySelector('svg.icon');
    Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 3) n.textContent = ''; });
    var span = el.querySelector('span[data-i18n-text]');
    if (!span) { span = document.createElement('span'); span.setAttribute('data-i18n-text','1'); if (svg) el.insertBefore(span, svg); else el.appendChild(span); }
    span.textContent = tr(key) + ' ';
  }
  function applyStaticI18n() {
    document.documentElement.lang = isFr() ? "fr" : "ar";
    document.documentElement.dir = isFr() ? "ltr" : "rtl";
    document.title = isFr() ? "Clinique El Hakim Abdelaziz M. — Rendez-vous" : "عيادة الحكيم عبد العزيز م — حجز المواعيد";
    var set = function(sel, key, html){ var el=$(sel); if(!el) return; if(html) el.innerHTML=tr(key); else setElText(el,tr(key),false); };
    var setText = function(sel, key){ var el=$(sel); if(el) el.textContent = tr(key); };
    setText('.announcement__inner p', 'announce'); $('.announcement__inner p') && ($('.announcement__inner p').innerHTML = tr('announce'));
    setText('.announcement__link', 'book_now'); var ann=$('.announcement__link'); if(ann){ var svg=ann.querySelector('svg'); ann.innerHTML = tr('book_now') + ' '; if(svg) ann.appendChild(svg); }
    setText('.main-nav a[data-nav="home"]','nav_home'); setText('.main-nav a[data-nav="services"]','nav_services'); setText('.main-nav a[data-nav="doctor"]','nav_clinic');
    setText('.main-nav a[data-nav="booking"]','nav_booking'); setText('.main-nav a[data-nav="appointments"]','nav_mybooking'); setText('.main-nav a[data-nav="contact"]','nav_contact');
    setText('.brand__name-full','brand_full'); setText('.brand__name-short','brand_short'); setText('.brand__name-tiny','brand_tiny'); setText('.site-header .brand__text small','brand_tagline');
    setText('.brand--footer .brand__text strong','brand_footer_strong'); setText('.brand--footer .brand__text small','brand_footer_small');
    var brandLink = $('.brand');
    if (brandLink) brandLink.setAttribute('aria-label', tr('brand_full') + (isFr() ? ' — Accueil' : ' — الصفحة الرئيسية'));
    setText('.bottom-nav__item[data-nav="home"] span','nav_home'); setText('.bottom-nav__item[data-nav="services"] span','nav_services');
    setText('.bottom-nav__item[data-nav="booking"] > span:not(.bottom-nav__fab)','nav_book_short'); setText('.bottom-nav__item[data-nav="appointments"] span','nav_mybooking');
    setText('.bottom-nav__item:not([data-nav]) span','nav_call');
    setBtnText('.header-cta','book_now');
    var hero=$('#heroTitle'); if(hero) hero.innerHTML = tr('hero_title');
    setText('.hero-copy__lead','hero_lead');
    setBtnText('.hero-actions .btn--gold.btn--lg','book_now_cta');
    setText('.hero-actions a.btn--ghost-light','explore_services');
    setBtnText('.hero-actions .hero-install','download_app');
    [['.hero-trust li:nth-child(1)','trust_1'],['.hero-trust li:nth-child(2)','trust_2'],['.hero-trust li:nth-child(3)','trust_3']].forEach(function(p){
      var el=$(p[0]); if(!el) return; var svg=el.querySelector('svg'); el.innerHTML=''; if(svg) {el.appendChild(svg); el.appendChild(document.createTextNode(' '+tr(p[1])));} else el.textContent=tr(p[1]);
    });
    setText('#services .eyebrow','services_eyebrow'); setText('#servicesTitle','services_title'); setText('#services .section-head p','services_desc');
    setBtnText('#services .section-head__action','book_now');
    setText('#how .eyebrow','how_eyebrow'); setText('#howTitle','how_title'); setText('#how .section-head p','how_desc');
    setText('.steps li:nth-child(1) h3','step1_t'); setText('.steps li:nth-child(1) p','step1_d');
    setText('.steps li:nth-child(2) h3','step2_t'); setText('.steps li:nth-child(2) p','step2_d');
    setText('.steps li:nth-child(3) h3','step3_t'); setText('.steps li:nth-child(3) p','step3_d');
    setText('#doctor .about-copy .eyebrow','about_eyebrow'); var at=$('#doctorTitle'); if(at) at.innerHTML=tr('about_title'); setText('#doctor .about-copy > p','about_p');
    [['.check-list li:nth-child(1)','about_l1'],['.check-list li:nth-child(2)','about_l2'],['.check-list li:nth-child(3)','about_l3']].forEach(function(p){ var el=$(p[0]); if(!el) return; var svg=el.querySelector('svg'); el.innerHTML=''; if(svg){el.appendChild(svg); el.appendChild(document.createTextNode(' '+tr(p[1])));} else el.textContent=tr(p[1]); });
    setText('.about-facts div:nth-child(1) small','fact_days'); setText('.about-facts div:nth-child(1) strong','fact_days_v');
    setText('.about-facts div:nth-child(2) small','fact_hours'); setText('.about-facts div:nth-child(2) strong','fact_hours_v');
    setText('.about-facts div:nth-child(3) small','fact_city'); setText('.about-facts div:nth-child(3) strong','fact_city_v');
    setBtnText('#doctor .about-actions button.btn--primary','book_consult'); setText('#doctor .about-actions a.btn--outline','visit_clinic');
    setText('#booking .eyebrow','booking_eyebrow'); setText('#bookingTitle','booking_title'); setText('#booking .section-head p','booking_desc');
    $$("#booking .booking-note, #appointments .booking-note, #faq .booking-note").forEach(function (n) { var strong = n.querySelector("strong"), p = n.querySelector("p"); if (strong) strong.textContent = tr("note_title"); if (p) p.textContent = tr("note_text"); n.setAttribute("aria-label", tr("booking_note_label")); });
    setText('#appointments .eyebrow','links_eyebrow'); setText('#appointmentsTitle','links_title'); setText('#appointments .section-head p','links_desc'); setBtnText('#appointments .section-head__action','new_booking');
    setText('#faq .eyebrow','faq_eyebrow'); setText('#faqTitle','faq_title'); setText('#faq .section-head p','faq_desc');
    setText('#contact .eyebrow','contact_eyebrow'); setText('#contactTitle','contact_title'); setText('#contact .section-head p','contact_desc');
    setText('.booking-help__title','help_title'); setText('.booking-help p','help_desc'); setText('.booking-help__link--wa span','wa_clinic');
    setText('.footer-disclaimer','disclaimer');
    // footer rights line keeps year span
    var rightsP = document.querySelector('.footer-bottom p:first-child'); if (rightsP){ var yr = rightsP.querySelector('#year'); rightsP.innerHTML='© <span id="year">'+(new Date().getFullYear())+'</span> ' + (isFr()? 'Clinique El Hakim Abdelaziz M. ' : 'عيادة الحكيم عبد العزيز م، أخصائي الأمراض الجلدية والتناسلية والليزر. ') + tr('rights'); }
    setText('.assistant-panel__head strong','assistant_title'); setText('.assistant-panel__head small','assistant_sub');
    var aw = document.querySelector('.assistant-msg--bot p'); if(aw) aw.textContent = tr('assistant_welcome');
    var ai = document.getElementById('assistantInput'); if(ai) ai.placeholder = tr('assistant_placeholder');
    var chips = $$('.assistant-chip'); if(chips[0]) chips[0].textContent = tr('assistant_q1'); if(chips[1]) chips[1].textContent = tr('assistant_q2'); if(chips[2]) chips[2].textContent = tr('assistant_q3'); if(chips[3]) chips[3].textContent = tr('assistant_q4');
    setText('.status-pill__text','status_checking');
    setText('.quick-item:nth-child(1) small','quick_hours'); setText('.quick-item:nth-child(1) strong','quick_days');
    setText('.quick-item:nth-child(2) small','quick_location'); setText('.quick-item:nth-child(2) strong','quick_city'); setText('.quick-item:nth-child(2) div span','quick_country');
    setText('.quick-item:nth-child(3) small','quick_call'); setText('.quick-item:nth-child(3) div span:last-child','quick_or');
    setText('.quick-item:nth-child(4) small','quick_booking_methods'); setText('.quick-item:nth-child(4) strong','quick_booking_direct'); setText('.quick-item:nth-child(4) div span','quick_booking_consult');
    setText('.slot-banner .eyebrow','quick_consult'); setText('#quickBookingTitle','quick_consult_title'); setText('.slot-banner__copy small','quick_consult_desc');
    setBtnText('.slot-banner__actions a.btn--gold','dr_abdelaziz'); setBtnText('.slot-banner__actions a.btn--ghost-light','assistant_derm');
    setBtnText('#mapLocationBtn','map_location');
    var shareBtn = $('#shareAppBtn span'); if (shareBtn) shareBtn.textContent = tr('share_app');
    var langBtn = $('[data-action="toggle-lang"]'); if (langBtn) { langBtn.textContent = isFr() ? "AR" : "FR"; langBtn.setAttribute("aria-label", isFr() ? "Passer en arabe" : "Changer la langue"); }
    $$("#booking .booking-note, #appointments .booking-note, #faq .booking-note").forEach(function (n) {
      var strong = n.querySelector("strong"), p = n.querySelector("p");
      if (strong) strong.textContent = tr("note_title");
      if (p) p.textContent = tr("note_text");
      n.setAttribute("aria-label", tr("booking_note_label"));
    });
    var langBtn = $('[data-action="toggle-lang"]');
    if (langBtn) { langBtn.textContent = isFr() ? "AR" : "FR"; langBtn.setAttribute("aria-label", isFr() ? "Passer en arabe" : "Changer la langue"); }
    var frTitles = {
      "consultation":"Consultation dermatologique et suivi","phototherapy":"Photothérapie","cryolipolyse":"Cryolipolyse","hydrafacial":"Hydrafacial",
      "laser":"Épilation laser Soprano","laser-hair-tattoo":"Épilation laser, tatouage et pigmentation (Alexandrit & Q-switched)","surgery":"Chirurgie dermatologique",
      "cosmetic":"Esthétique dermatologique","filler":"Filler & Botox","filler-botox":"Filler & Botox","prp":"PRP cheveux","hair":"Traitement de la chute des cheveux","mesotherapy-hair":"Mésothérapie capillaire (chute de cheveux)","trichoscope":"Trichoscope"
    };
    var frShort = {"consultation":"Consultation","phototherapy":"Photothérapie","cryolipolyse":"Cryolipolyse","hydrafacial":"Hydrafacial","laser":"Laser Soprano","laser-hair-tattoo":"Laser cheveux/tatouage/pigmentation","surgery":"Chirurgie","cosmetic":"Esthétique","filler":"Filler & Botox","filler-botox":"Filler & Botox","prp":"PRP","hair":"Chute de cheveux","mesotherapy-hair":"Mésothérapie cheveux","trichoscope":"Trichoscope"};
    var frDesc = {
      "consultation":"Diagnostic précis et plan de traitement pour les maladies de la peau, cheveux et ongles.",
      "phototherapy":"Traitement par lumière UVB pour le vitiligo, le psoriasis et l'eczéma.",
      "cryolipolyse":"Réduction non chirurgicale des amas graisseux localisés par refroidissement.",
      "hydrafacial":"Nettoyage profond, hydratation et renouvellement de la peau.",
      "laser":"Épilation et rajeunissement doux adaptés à votre type de peau.",
      "laser-hair-tattoo":"Épilation Alexandrit, détatouage et pigmentation par Q-switched selon peau et couleur.",
      "surgery":"Retrait des grains de beauté, kystes et lésions bénignes en toute sécurité.",
      "cosmetic":"Peeling, mésothérapie et laser esthétique pour taches et rajeunissement.",
      "filler":"Comblement des rides et restauration du volume du visage.","filler-botox":"Comblement des rides et restauration du volume du visage.",
      "prp":"Stimulation naturelle de la repousse capillaire par plasma PRP.",
      "hair":"Diagnostic des causes de la chute et plan de traitement (médicaments et séances). Réservation via l'application.",
      "mesotherapy-hair":"Séances de mésothérapie du cuir chevelu pour stimuler les follicules et réduire la chute. Réservation par téléphone/WhatsApp.",
      "trichoscope":"Examen précis du cuir chevelu et des cheveux pour un diagnostic ciblé."
    };
    H.services.forEach(function (sv) {
      if (!sv._nameAr) { sv._nameAr = sv.name; sv._shortAr = sv.shortName; sv._descAr = sv.desc; }
      if (isFr()) { sv.name = frTitles[sv.id] || sv._nameAr; sv.shortName = frShort[sv.id] || sv._shortAr; sv.desc = frDesc[sv.id] || sv._descAr; }
      else { sv.name = sv._nameAr; sv.shortName = sv._shortAr; sv.desc = sv._descAr; }
    });
    H.faqs.forEach(function (f) {
      if (!f._qAr) { f._qAr = f.q; f._aAr = f.a; }
    });
    var frFaq = {
      "كيف أحجز موعدًا في العيادة؟": {q:"Comment prendre rendez-vous ?", a:"Pour les examens et le suivi (consultation dermatologique) : réservez via l'application les samedi et mardi à partir de 08h00 selon disponibilité (choisir service puis médecin puis lien). Les autres services se réservent directement par téléphone/WhatsApp : 029 58 68 68 / 0799 60 56 13."},
      "هل يمكنني اختيار وقت الموعد؟": {q:"Puis-je choisir l'heure du rendez-vous ?", a:"Oui. Pour la consultation/suivi, le lien Zcal du médecin affiche les créneaux disponibles. Pour les autres services, l'heure est confirmée avec la clinique."},
      "ما هي أوقات عمل العيادة؟": {q:"Quels sont les horaires de la clinique ?", a:"La clinique est ouverte du samedi au jeudi, de 08h30 à 14h00. Fermée le vendredi."},
      "هل يمكن حجز العمليات والليزر عبر التطبيق؟": {q:"Peut-on réserver chirurgie/laser via l'application ?", a:"Ces services se demandent par contact direct (WhatsApp/téléphone). Les rendez-vous chirurgie/laser/esthétique sont confirmés par téléphone uniquement."},
      "ماذا أحضر معي إلى الموعد؟": {q:"Que dois-je apporter au rendez-vous ?", a:"Apportez votre pièce d'identité/carte médicale, la liste des médicaments et tout examen précédent. Arrivez 10 à 15 minutes à l'avance."},
      "كيف أعدّل موعدي أو ألغيه؟": {q:"Comment modifier ou annuler mon rendez-vous ?", a:"Vous pouvez gérer le RDV via le même lien Zcal, ou contacter la clinique au 029 58 68 68 / WhatsApp."},
      "هل بياناتي ومعلوماتي الطبية محفوظة؟": {q:"Mes données médicales sont-elles protégées ?", a:"Cette application ne stocke pas vos données de réservation sur votre appareil. Les données saisies sur Zcal sont gérées par la politique de confidentialité de Zcal."}
    };
    H.faqs.forEach(function (f) {
      var fr = frFaq[f._qAr];
      if (isFr() && fr) { f.q = fr.q; f.a = fr.a; } else { f.q = f._qAr; f.a = f._aAr; }
    });
    renderServices(); renderBookingLinks(); renderFaq(); renderBookingSteps(); renderBooking(); renderPromises(); renderAppointments();
    var status = $("#openStatus .status-pill__text"); if (status && isFr()) status.textContent = tr("status_checking");
  }
  function toggleLang() {
    currentLang = isFr() ? "ar" : "fr";
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
    applyStaticI18n();
  }

  function handleAction(event) {
    var trigger = event.target.closest ? event.target.closest("[data-action]") : null;
    if (!trigger) return;
    var action = trigger.dataset.action;

    switch (action) {
      case "toggle-lang":
        toggleLang();
        break;

      case "toggle-theme":
        toggleTheme();
        break;

      case "install":
        handleInstall();
        break;

      case "dismiss-install": {
        var banner = $("#installBanner");
        if (banner) banner.hidden = true;
        try { localStorage.setItem(INSTALL_KEY, "1"); } catch (err) { /* ignore */ }
        break;
      }

      case "share-app":
        shareApp(trigger);
        break;

      case "start-booking": {
        var serviceId = trigger.dataset.service || "";
        startBooking(serviceId);
        break;
      }

      case "select-service": {
        var nextService = getService(trigger.dataset.service);
        if (!nextService) break;
        if (booking.serviceId !== nextService.id) {
          booking.serviceId = nextService.id;
          booking.doctorId = "";
          booking.date = "";
          booking.time = "";
          booking.errors = {};
        }
        renderBooking();
        break;
      }

      case "select-doctor":
        if (booking.doctorId !== trigger.dataset.doctor) {
          booking.doctorId = trigger.dataset.doctor;
          booking.time = "";
        }
        renderBooking();
        break;

      case "date-prev":
        booking.windowOffset = Math.max(0, booking.windowOffset - 14);
        renderBooking();
        break;

      case "date-next":
        booking.windowOffset = Math.min(42, booking.windowOffset + 14);
        renderBooking();
        break;

      case "select-date": {
        var iso = trigger.dataset.date;
        var parsed = parseISO(iso);
        if (!parsed || isClosedDay(parsed)) break;
        if (booking.date !== iso) booking.time = "";
        booking.date = iso;
        booking.windowOffset = windowOffsetFor(iso);
        renderBooking(true);
        break;
      }

      case "select-slot":
        booking.time = trigger.dataset.time || "";
        renderBooking(true);
        break;

      case "wizard-next":
        handleWizardNext();
        break;

      case "wizard-back":
        booking.step = Math.max(1, booking.step - 1);
        renderBooking();
        focusWizard();
        break;

      case "submit-booking":
        persistBooking();
        break;

      case "book-another":
        booking = newBookingState();
        renderBooking();
        scrollToBooking();
        focusWizard();
        break;

      case "cancel-edit":
        booking = newBookingState();
        renderBooking();
        toast("info", "تم إلغاء التعديل", "عاد الحجز الأصلي كما هو. يمكنك حجز موعد جديد.");
        break;

      case "edit-step": {
        var step = Number(trigger.dataset.step);
        if (step >= 1 && step <= 3) {
          booking.step = step;
          renderBooking();
          focusWizard();
        }
        break;
      }

      case "filter-appointments":
        setAppointmentsFilter(trigger.dataset.filter);
        break;

      case "view-appointments":
        setAppointmentsFilter("upcoming");
        scrollToAppointments();
        break;

      case "view-details":
        openDetails(trigger.dataset.ref);
        break;

      case "add-calendar": {
        var calRecord = findBooking(trigger.dataset.ref);
        if (!calRecord) {
          toast("error", "الموعد غير موجود", "تعذّر العثور على الموعد على هذا الجهاز.");
          break;
        }
        downloadICS(calRecord);
        toast("success", "تم تنزيل ملف التقويم", "افتح الملف لإضافة الموعد إلى تقويم هاتفك.");
        break;
      }

      case "reschedule":
        closeDialog(trigger);
        startReschedule(trigger.dataset.ref);
        break;

      case "cancel-booking":
        closeDialog(trigger);
        cancelBooking(trigger.dataset.ref);
        break;

      case "delete-booking":
        closeDialog(trigger);
        deleteBooking(trigger.dataset.ref);
        break;

      case "rebook": {
        var old = findBooking(trigger.dataset.ref);
        if (!old) break;
        closeDialog(trigger);
        startBooking(old.serviceId, null);
        break;
      }

      case "open-gallery":
        openGallery(trigger.dataset.service, trigger.dataset.index);
        break;

      case "gallery-prev":
        stepGallery(-1);
        break;

      case "gallery-next":
        stepGallery(1);
        break;

      case "gallery-select":
        galleryState.index = Number(trigger.dataset.index) || 0;
        renderGallery();
        break;

      case "close-dialog":
        closeDialog(trigger);
        break;

      case "toggle-assistant":
        toggleAssistant();
        break;

      case "assistant-ask": {
        var q = trigger.dataset.question || trigger.textContent || "";
        var input = document.getElementById("assistantInput");
        if (input) input.value = q;
        askAssistant(q);
        break;
      }

      case "open-privacy": {
        var privacy = $("#privacyDialog");
        if (privacy && !privacy.open) privacy.showModal();
        break;
      }

      default:
        break;
    }
  }

  function handleBookingInput(event) {
    var target = event.target;
    if (!target || !target.dataset || !target.dataset.field) return;
    var field = target.dataset.field;
    if (field === "consent") booking.consent = target.checked;
    else booking.patient[field] = target.value;

    if (booking.errors[field]) {
      delete booking.errors[field];
      paintPatientErrors();
    }
    if (field === "consent" && target.checked && booking.errors.consent) {
      delete booking.errors.consent;
      paintPatientErrors();
    }
  }

  function initBooking() {
    booking = newBookingState();
    renderBooking();

    var assistantForm = document.getElementById("assistantForm");
  if (assistantForm) {
    assistantForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.getElementById("assistantInput");
      var question = input ? input.value : "";
      if (input) input.value = "";
      askAssistant(question);
    });
  }

  document.addEventListener("click", handleAction);

    var body = $("#bookingBody");
    if (body) {
      body.addEventListener("input", handleBookingInput);
      body.addEventListener("change", handleBookingInput);
      body.addEventListener("submit", function (event) {
        event.preventDefault();
        handleWizardNext();
      });
    }
  }

  init();
})();
