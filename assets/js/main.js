(function () {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");
  const config = { language: localStorage.getItem("reunion2027-language") || "bn" };

  const translations = {
    bn: {
      noticeLabel:"নোটিশ", notice1:"Reunion 2027-এর ওয়েবসাইট লাইভ হয়েছে; নিবন্ধন এখন শুরু।", notice2:'সকল ব্যাচের জন্য নিবন্ধন করতে <a href="registration.html">এখানে ক্লিক করুন</a>।', notice3:"চূড়ান্ত তারিখ, ভেন্যু ও আপডেট শীঘ্রই জানানো হবে।",
      heroEyebrow:"একসাথে আবার • ২০২৭", heroTitle:"ফিরে যাই<br><em>সেই চেনা আঙিনায়</em>", heroText:"ব্যস্ততার ভিড়ে হারিয়ে যাওয়া সেই সোনালি দিনগুলো আবারও ফিরে পাওয়ার পালা। পুরোনো হাসি আর নতুন গল্পের ডালি নিয়ে আমরা জড়ো হচ্ছি এক ছাদের নিচে। পুনর্মিলনী ২০২৭-এর এই প্রাণের মেলায় তোমার অপেক্ষায়।",
      viewEvents:"ইভেন্ট দেখুন", memories:"স্মৃতিচিহ্ন", heroSlideLabel:"চিরকালের বন্ধু",
      navHome:"হোম", navAbout:"আমাদের সম্পর্কে", navEvents:"ইভেন্টস", navGallery:"গ্যালারি", navParticipants:"অংশগ্রহণকারী", navRegistration:"নিবন্ধন", navNotice:"নোটিশ", navContact:"যোগাযোগ",
      countdownEyebrow:"এখনই প্রস্তুতি শুরু", countdownTitle:"Reunion শুরু হতে বাকি", days:"দিন", hours:"ঘণ্টা", minutes:"মিনিট", seconds:"সেকেন্ড",
      storyEyebrow:"স্মৃতির পাতায়", storyTitle:"নতুন <em>আঁচড়</em>", storyText:"পুরোনো সেই বন্ধুত্ব আর নতুন দিনের গল্পগুলো একসাথে উদযাপনের সময় এসেছে। চলো, আবারও মেতে উঠি চেনা প্রাঙ্গণে, চেনা হাসিতে। পুনর্মিলনী ২০২৭-এ তোমার অপেক্ষায়।", storyLink:"আমাদের গল্প পড়ুন",
      footerText:"© ২০২৭ Rajatp KPS Reunion. সবার জন্য ভালোবাসা।",
      aboutEyebrow:"আমাদের পরিচয়", aboutTitle:"যেখানে শুরু হয়েছিল<br><em>বন্ধুত্বের গল্প</em>",
      eventsEyebrow:"দিনটি কীভাবে কাটবে", eventsTitle:"Reunion <em>সূচি</em>",
      galleryEyebrow:"স্মৃতির ঝাঁপি", galleryTitle:"কিছু পুরনো <em>ছবি</em>",
      contactEyebrow:"যোগাযোগ করুন", contactTitle:"কথা বলি,<br><em>পরে দেখা করি</em>", contactText:"অনুষ্ঠানের তথ্য, যোগ দিতে বা সাহায্য পেতে আমাদের লিখতে পারো।",
      registrationEyebrow:"Reunion 2027", registrationTitle:"অংশগ্রহণের জন্য <em>নিবন্ধন</em>",
      participantsEyebrow:"যারা আসছেন", participantsTitle:"অংশগ্রহণকারী <em>তালিকা</em>"
    },
    en: {
      noticeLabel:"NOTICE", notice1:"The Reunion 2027 website is live; registration has started.", notice2:'Registration is open for all batches. <a href="registration.html">Click here</a> to register.', notice3:"The final date, venue, and updates will be announced soon.",
      heroEyebrow:"TOGETHER AGAIN • 2027", heroTitle:"Let us return<br><em>to those familiar grounds</em>", heroText:"It is time to rediscover those golden days lost in the rush of life. With old smiles and new stories, we are gathering under one roof. We look forward to seeing you at Reunion 2027.",
      viewEvents:"View events", memories:"Memories", heroSlideLabel:"Friends forever",
      navHome:"Home", navAbout:"About Us", navEvents:"Events", navGallery:"Gallery", navParticipants:"Participants", navRegistration:"Registration", navNotice:"Notice", navContact:"Contact",
      countdownEyebrow:"PREPARATION STARTS NOW", countdownTitle:"Reunion starts in", days:"Days", hours:"Hours", minutes:"Minutes", seconds:"Seconds",
      storyEyebrow:"PAGES OF MEMORY", storyTitle:"A new <em>chapter</em>", storyText:"It is time to celebrate old friendships and new stories together. Let us gather once again in the familiar grounds and smiles. We look forward to seeing you at Reunion 2027.", storyLink:"Read our story",
      footerText:"© 2027 Rajatp KPS Reunion. Love for everyone.",
      aboutEyebrow:"ABOUT US", aboutTitle:"Where it all began:<br><em>the friendship story</em>",
      eventsEyebrow:"HOW THE DAY UNFOLDS", eventsTitle:"Reunion <em>schedule</em>",
      galleryEyebrow:"MEMORY ALBUM", galleryTitle:"Some old <em>photos</em>",
      contactEyebrow:"GET IN TOUCH", contactTitle:"Let's talk,<br><em>and meet again</em>", contactText:"Write to us for event details, registration or assistance.",
      registrationEyebrow:"REUNION 2027", registrationTitle:"Register to <em>participate</em>",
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

  const registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("registrationStatus").textContent =
        config.language === "bn" ? "নিবন্ধন সফল হয়েছে। ধন্যবাদ!" : "Registration submitted successfully. Thank you!";
      registrationForm.reset();
    });
  }

  const participantSearch = document.getElementById("participantSearch");
  if (participantSearch) {
    participantSearch.addEventListener("input", () => {
      const query = participantSearch.value.toLowerCase().trim();
      document.querySelectorAll(".participant-card").forEach((card) => {
        card.hidden = !card.textContent.toLowerCase().includes(query);
      });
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
