(function () {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");
  const config = { language: localStorage.getItem("reunion2027-language") || "bn" };

  const translations = {
    bn: {
      noticeLabel:"নোটিশ", notice1:"ওয়েবসাইট পরীক্ষামূলকভাবে চালু করা হয়েছে; রেজিস্ট্রেশন এখনো শুরু হয়নি।", notice2:"নিবন্ধন শুরু হলে আপডেট জানানো হবে।", notice3:"ফেসবুক পেজে সবাইকে যুক্ত থাকার অনুরোধ করা হলো।", notice4:"সম্ভাব্য তারিখ ২০শে মে ২০২৬; চূড়ান্ত তারিখ, ভেন্যু ও অন্যান্য তথ্য শীঘ্রই জানানো হবে।",
      heroEyebrow:"একসাথে আবার • ২০২৭", heroTitle:"ফিরে যাই<br><em>সেই চেনা আঙিনায়</em>", heroText:"ব্যস্ততার ভিড়ে হারিয়ে যাওয়া সেই সোনালি দিনগুলো আবারও ফিরে পাওয়ার পালা। পুরোনো হাসি আর নতুন গল্পের ডালি নিয়ে আমরা জড়ো হচ্ছি এক ছাদের নিচে। পুনর্মিলনী ২০২৭-এর এই প্রাণের মেলায় তোমার অপেক্ষায়।",
      viewEvents:"ইভেন্ট দেখুন", memories:"স্মৃতিচিহ্ন", heroSlideLabel:"চিরকালের বন্ধু",
      navHome:"হোম", navAbout:"আমাদের সম্পর্কে", navEvents:"ইভেন্টস", navGallery:"গ্যালারি", navParticipants:"অংশগ্রহণকারী", navRegistration:"নিবন্ধন", navNotice:"নোটিশ", navContact:"যোগাযোগ",
      countdownEyebrow:"এখনই প্রস্তুতি শুরু", countdownTitle:"Reunion শুরু হতে বাকি", days:"দিন", hours:"ঘণ্টা", minutes:"মিনিট", seconds:"সেকেন্ড", countdownDate:"২০ মে ২০২৭ • সকাল ১০:০০",
      storyEyebrow:"স্মৃতির পাতায়", storyTitle:"নতুন <em>আঁচড়</em>", storyText:"পুরোনো সেই বন্ধুত্ব আর নতুন দিনের গল্পগুলো একসাথে উদযাপনের সময় এসেছে। চলো, আবারও মেতে উঠি চেনা প্রাঙ্গণে, চেনা হাসিতে। পুনর্মিলনী ২০২৭-এ তোমার অপেক্ষায়।", storyLink:"আমাদের গল্প পড়ুন",
      footerText:"© ২০২৭ Rajatp KPS Reunion. সবার জন্য ভালোবাসা।",
      aboutEyebrow:"আমাদের পরিচয়", aboutTitle:"যেখানে শুরু হয়েছিল<br><em>বন্ধুত্বের গল্প</em>",
      eventsEyebrow:"দিনটি কীভাবে কাটবে", eventsTitle:"Reunion <em>সূচি</em>",
      galleryEyebrow:"স্মৃতির ঝাঁপি", galleryTitle:"কিছু পুরনো <em>ছবি</em>",
      contactEyebrow:"যোগাযোগ করুন", contactTitle:"কথা বলি,<br><em>পরে দেখা করি</em>", contactText:"অনুষ্ঠানের তথ্য, যোগ দিতে বা সাহায্য পেতে আমাদের লিখতে পারো।",
      registrationEyebrow:"Reunion 2027", registrationTitle:"অংশগ্রহণের জন্য <em>নিবন্ধন</em>",
      registrationTypeTitle:"আপনার নিবন্ধনের ধরন বেছে নিন", registrationTypeHelp:"পরের ধাপে প্রয়োজনীয় তথ্য পূরণ করুন।",
      typeAlumni:"প্রাক্তন শিক্ষার্থী", typeAlumniHelp:"ব্যাচ ২০০১–২০২৬", typeStudent:"বর্তমান শিক্ষার্থী", typeStudentHelp:"বর্তমানে অধ্যয়নরত",
      typeGuardian:"অভিভাবক", typeGuardianHelp:"শিক্ষার্থীর তথ্যসহ", typeOther:"অন্যান্য", typeOtherHelp:"অন্যান্য অতিথি",
      continueRegistration:"পরবর্তী ধাপ", registrationDetailsKicker:"ধাপ ০২", registrationDetailsTitle:"আপনার তথ্য",
      publicConsent:"অংশগ্রহণকারীদের তালিকায় আমার নাম, ধরন, ক্যাম্পাস ও ব্যাচ/শ্রেণি দেখাতে সম্মতি দিচ্ছি।",
      registrationPrivacy:"আপনার ফোন নম্বর, টি-শার্টের মাপ ও অতিথির তথ্য ব্যক্তিগত থাকবে।",
      submitRegistration:"নিবন্ধন জমা দিন", registrationSaving:"নিবন্ধন জমা হচ্ছে…",
      registrationSuccess:"নিবন্ধন সফলভাবে সংরক্ষিত হয়েছে। ধন্যবাদ!",
      registrationSuccessPrivate:"নিবন্ধন সফলভাবে সংরক্ষিত হয়েছে। তালিকায় নাম দেখাতে সম্মতি দেননি।",
      registrationError:"নিবন্ধন জমা দেওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
      registrationConfigError:"Firebase নিরাপত্তা সেটআপ সম্পূর্ণ নয়। সাইট পরিচালকের সঙ্গে যোগাযোগ করুন।",
      participantSearchLabel:"নাম খুঁজুন", participantSearchPlaceholder:"নাম বা ব্যাচ লিখুন",
      participantLoading:"নিবন্ধিতদের তালিকা লোড হচ্ছে…", participantEmpty:"এখনও প্রকাশ্যে দেখানোর মতো কোনো নিবন্ধন নেই।",
      participantLoadError:"তালিকা লোড করা যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
      campusLabel:"ক্যাম্পাস", campusOne:"ক্যাম্পাস ১", campusTwo:"ক্যাম্পাস ২", batchLabel:"ব্যাচ", selectOption:"একটি বেছে নিন",
      fullNameLabel:"পূর্ণ নাম", phoneLabel:"মোবাইল নম্বর", studentNameLabel:"শিক্ষার্থীর নাম", gradeLabel:"শ্রেণি/বর্ষ",
      identityLabel:"আপনার পরিচয়", shirtSizeLabel:"টি-শার্টের সাইজ", guestCountLabel:"অতিথি সংখ্যা",
      guestShirtLabel:"অতিথি {number}-এর টি-শার্টের সাইজ", guestLabel:"অতিথি",
      phonePlaceholder:"+8801XXXXXXXXX", studentNamePlaceholder:"শিক্ষার্থীর পূর্ণ নাম",
      gradePlaceholder:"যেমন: দশম শ্রেণি", identityPlaceholder:"আপনার পরিচয় লিখুন",
      shirtSizeS:"S", shirtSizeM:"M", shirtSizeL:"L", shirtSizeXL:"XL", shirtSizeXXL:"XXL", shirtSize3XL:"3XL",
      campusValueOne:"ক্যাম্পাস ১", campusValueTwo:"ক্যাম্পাস ২",
      typeValueAlumni:"প্রাক্তন শিক্ষার্থী", typeValueStudent:"বর্তমান শিক্ষার্থী", typeValueGuardian:"অভিভাবক", typeValueOther:"অন্যান্য",
      participantCampus:"ক্যাম্পাস {campus}", participantBatch:"ব্যাচ {value}", participantGrade:"শ্রেণি/বর্ষ: {value}",
      participantsEyebrow:"যারা আসছেন", participantsTitle:"অংশগ্রহণকারী <em>তালিকা</em>"
    },
    en: {
      noticeLabel:"NOTICE", notice1:"The website is currently running in test mode; registration has not started yet.", notice2:"Updates will be announced when registration begins.", notice3:"Please stay connected to the Facebook page.", notice4:"Tentative date: May 20, 2026; the final date, venue, and other details will be announced soon.",
      heroEyebrow:"TOGETHER AGAIN • 2027", heroTitle:"Let us return<br><em>to those familiar grounds</em>", heroText:"It is time to rediscover those golden days lost in the rush of life. With old smiles and new stories, we are gathering under one roof. We look forward to seeing you at Reunion 2027.",
      viewEvents:"View events", memories:"Memories", heroSlideLabel:"Friends forever",
      navHome:"Home", navAbout:"About Us", navEvents:"Events", navGallery:"Gallery", navParticipants:"Participants", navRegistration:"Registration", navNotice:"Notice", navContact:"Contact",
      countdownEyebrow:"PREPARATION STARTS NOW", countdownTitle:"Reunion starts in", days:"Days", hours:"Hours", minutes:"Minutes", seconds:"Seconds", countdownDate:"May 20, 2027 • 10:00 AM",
      storyEyebrow:"PAGES OF MEMORY", storyTitle:"A new <em>chapter</em>", storyText:"It is time to celebrate old friendships and new stories together. Let us gather once again in the familiar grounds and smiles. We look forward to seeing you at Reunion 2027.", storyLink:"Read our story",
      footerText:"© 2027 Rajatp KPS Reunion. Love for everyone.",
      aboutEyebrow:"ABOUT US", aboutTitle:"Where it all began:<br><em>the friendship story</em>",
      eventsEyebrow:"HOW THE DAY UNFOLDS", eventsTitle:"Reunion <em>schedule</em>",
      galleryEyebrow:"MEMORY ALBUM", galleryTitle:"Some old <em>photos</em>",
      contactEyebrow:"GET IN TOUCH", contactTitle:"Let's talk,<br><em>and meet again</em>", contactText:"Write to us for event details, registration or assistance.",
      registrationEyebrow:"REUNION 2027", registrationTitle:"Register to <em>participate</em>",
      registrationTypeTitle:"Choose your registration type", registrationTypeHelp:"Fill in the required details on the next step.",
      typeAlumni:"Former student", typeAlumniHelp:"Batch 2001–2026", typeStudent:"Current student", typeStudentHelp:"Currently studying",
      typeGuardian:"Parent / guardian", typeGuardianHelp:"Include student details", typeOther:"Other", typeOtherHelp:"Other guests",
      continueRegistration:"Continue", registrationDetailsKicker:"STEP 02", registrationDetailsTitle:"Your details",
      publicConsent:"I agree to show my name, type, campus and batch/class on the participants list.",
      registrationPrivacy:"Your phone number, T-shirt size and guest details remain private.",
      submitRegistration:"Submit registration", registrationSaving:"Submitting registration…",
      registrationSuccess:"Your registration was saved successfully. Thank you!",
      registrationSuccessPrivate:"Your registration was saved. You chose not to show your name on the public list.",
      registrationError:"Could not submit your registration. Please try again.",
      registrationConfigError:"Firebase security setup is incomplete. Please contact the site administrator.",
      participantSearchLabel:"Search names", participantSearchPlaceholder:"Search by name or batch",
      participantLoading:"Loading registered participants…", participantEmpty:"No registrations are available to display yet.",
      participantLoadError:"Could not load the list. Please try again later.",
      campusLabel:"Campus", campusOne:"Campus 1", campusTwo:"Campus 2", batchLabel:"Batch", selectOption:"Choose one",
      fullNameLabel:"Full name", phoneLabel:"Mobile number", studentNameLabel:"Student name", gradeLabel:"Class / year",
      identityLabel:"Your affiliation", shirtSizeLabel:"T-shirt size", guestCountLabel:"Number of guests",
      guestShirtLabel:"Guest {number} T-shirt size", guestLabel:"Guest",
      phonePlaceholder:"+8801XXXXXXXXX", studentNamePlaceholder:"Student's full name",
      gradePlaceholder:"e.g. Class 10", identityPlaceholder:"Enter your affiliation",
      shirtSizeS:"S", shirtSizeM:"M", shirtSizeL:"L", shirtSizeXL:"XL", shirtSizeXXL:"XXL", shirtSize3XL:"3XL",
      campusValueOne:"Campus 1", campusValueTwo:"Campus 2",
      typeValueAlumni:"Former student", typeValueStudent:"Current student", typeValueGuardian:"Parent / guardian", typeValueOther:"Other",
      participantCampus:"Campus {campus}", participantBatch:"Batch {value}", participantGrade:"Class / year: {value}",
      participantsEyebrow:"WHO IS ATTENDING", participantsTitle:"Participant <em>List</em>"
    }
  };

  function applyLanguage() {
    const language = config.language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (key.startsWith("notice") && key !== "noticeLabel" && config.notice?.length) {
        const noticeIndex = Number(key.replace("notice", "")) - 1;
        if (config.notice[noticeIndex]) {
          element.textContent = config.notice[noticeIndex];
          return;
        }
      }
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const key = element.dataset.i18nHtml;
      if (translations[language][key]) element.innerHTML = translations[language][key];
    });
    document.querySelectorAll("[data-i18n-nav]").forEach((element) => {
      const key = element.dataset.i18nNav;
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (translations[language][key]) element.placeholder = translations[language][key];
    });
  }

  if (config.favicon) {
    document.querySelectorAll('link[rel~="icon"]').forEach((link) => link.href = config.favicon);
  }

  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <nav class="nav-wrap" aria-label="প্রধান মেনু">
          <a class="brand" href="index.html" aria-label="Reunion home">
            <img class="header-logo" src="assets/images/header-logo.svg" alt="Rajatp KPS">
          </a>
          <div class="nav-links">
            <a href="index.html" data-page="index.html" data-i18n-nav="navHome">Home</a>
            <a href="about.html" data-page="about.html" data-i18n-nav="navAbout">About Us</a>
            <a href="events.html" data-page="events.html" data-i18n-nav="navEvents">Events</a>
            <a href="gallery.html" data-page="gallery.html" data-i18n-nav="navGallery">Gallery</a>
            <a href="participants.html" data-page="participants.html" data-i18n-nav="navParticipants">Participants</a>
            <a class="registration-link nav-cta" href="registration.html" data-page="registration.html" aria-label="নিবন্ধন">
              <svg class="registration-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-10"></path>
                <path d="M9 14l7-7 3 3-7 7H9v-3z"></path>
                <path d="M14 9l3 3"></path>
              </svg>
              <span data-i18n-nav="navRegistration">Registration</span>
            </a>
            <a href="index.html#notice" data-i18n-nav="navNotice">Notice</a>
            <a href="contact.html" data-page="contact.html" data-i18n-nav="navContact">যোগাযোগ</a>
          </div>
          <div class="header-tools">
            <div class="language-switch" aria-label="Language">
              <button type="button" data-language="bn">বাং</button>
              <button type="button" data-language="en">EN</button>
            </div>
          </div>
          <button class="menu-btn" type="button" aria-label="মেনু খুলুন" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>`;

    const activeLink = header.querySelector(`[data-page="${path}"]`);
    if (activeLink) activeLink.classList.add("active");
    if (path === "index.html" && window.location.hash === "#notice") {
      header.querySelector('a[href="index.html#notice"]')?.classList.add("active");
    }

    const menuButton = header.querySelector(".menu-btn");
    const navLinks = header.querySelector(".nav-links");
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "মেনু খুলুন");
      });
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.classList.toggle("active", button.dataset.language === config.language);
      button.addEventListener("click", () => {
        config.language = button.dataset.language;
        localStorage.setItem("reunion2027-language", config.language);
        document.querySelectorAll("[data-language]").forEach((item) => item.classList.toggle("active", item === button));
        applyLanguage();
        window.dispatchEvent(new CustomEvent("site-language-change", { detail: { language: config.language } }));
      });
    });
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-wrap">
          <a class="brand footer-brand" href="index.html">
            <span class="brand-mark">RK</span>
            <span class="brand-name">RAJATP KPS <small>REUNION 2027</small></span>
          </a>
          <div class="footer-links">
            <a href="index.html" data-i18n-nav="navHome">Home</a>
            <a href="about.html" data-i18n-nav="navAbout">About Us</a>
            <a href="events.html" data-i18n-nav="navEvents">Events</a>
            <a href="gallery.html" data-i18n-nav="navGallery">Gallery</a>
            <a href="participants.html" data-i18n-nav="navParticipants">Participants</a>
            <a href="registration.html" data-i18n-nav="navRegistration">Registration</a>
            <a href="index.html#notice" data-i18n-nav="navNotice">Notice</a>
            <a href="contact.html" data-i18n-nav="navContact">Contact</a>
          </div>
        </div>
        <div class="footer-copy" data-i18n="footerText">© ২০২৭ Rajatp KPS Reunion. সবার জন্য ভালোবাসা।</div>
      </footer>`;
  }

  const slider = document.getElementById("heroSlider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".hero-slide")];
    const dots = [...slider.querySelectorAll(".slider-dots button")];
    let currentSlide = 0;
    let sliderTimer;
    const showSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === currentSlide));
      dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === currentSlide));
    };
    const restartSlider = () => {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(() => showSlide(currentSlide + 1), 3000);
    };
    slider.querySelector(".slider-prev").addEventListener("click", () => { showSlide(currentSlide - 1); restartSlider(); });
    slider.querySelector(".slider-next").addEventListener("click", () => { showSlide(currentSlide + 1); restartSlider(); });
    dots.forEach((dot) => dot.addEventListener("click", () => { showSlide(Number(dot.dataset.go)); restartSlider(); }));
    slider.addEventListener("mouseenter", () => clearInterval(sliderTimer));
    slider.addEventListener("mouseleave", restartSlider);
    restartSlider();
  }

  applyLanguage();

  const countdown = document.getElementById("countdown");
  if (countdown) {
    const target = new Date(countdown.dataset.date).getTime();
    function updateCountdown() {
      let distance = target - Date.now();
      if (distance < 0) distance = 0;
      const day = 86400000;
      const hour = 3600000;
      const minute = 60000;
      document.getElementById("days").textContent = String(Math.floor(distance / day)).padStart(3, "0");
      document.getElementById("hours").textContent = String(Math.floor((distance % day) / hour)).padStart(2, "0");
      document.getElementById("minutes").textContent = String(Math.floor((distance % hour) / minute)).padStart(2, "0");
      document.getElementById("seconds").textContent = String(Math.floor((distance % minute) / 1000)).padStart(2, "0");
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("formStatus").textContent = "ধন্যবাদ! তোমার বার্তা সংরক্ষিত হয়েছে।";
      form.reset();
    });
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    const cursorDot = document.createElement("span");
    const cursorRing = document.createElement("span");
    cursorDot.className = "cursor-dot";
    cursorRing.className = "cursor-ring";
    document.body.append(cursorDot, cursorRing);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const magneticTargets = document.querySelectorAll(
      "a, button, .participant-card, .gallery-item, .info-card, input, textarea, select"
    );

    magneticTargets.forEach((target) => {
      target.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-active");
        cursorRing.classList.add("cursor-hover");
      });
      target.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-active");
        cursorRing.classList.remove("cursor-hover");
        target.style.transform = "";
      });
      target.addEventListener("mousemove", (event) => {
        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        const strength = target.matches(".participant-card, .gallery-item, .info-card") ? 0.08 : 0.12;
        target.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
    });
  }
})();
