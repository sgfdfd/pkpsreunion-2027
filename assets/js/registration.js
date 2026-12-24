import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "./firebase-client.js";

const form = document.getElementById("registrationForm");
const typeStep = document.getElementById("registrationTypeStep");
const detailsStep = document.getElementById("registrationDetailsStep");
const fields = document.getElementById("registrationFields");
const continueButton = document.getElementById("continueRegistration");
const submitButton = document.getElementById("submitRegistration");
const status = document.getElementById("registrationStatus");
const consent = document.getElementById("publicConsent");
const typeCards = [...document.querySelectorAll("[data-registration-type]")];

const copy = {
  bn: {
    fullNameLabel: "পূর্ণ নাম", campusLabel: "ক্যাম্পাস", campusOne: "ক্যাম্পাস ১", campusTwo: "ক্যাম্পাস ২",
    batchLabel: "ব্যাচ", phoneLabel: "মোবাইল নম্বর", studentNameLabel: "শিক্ষার্থীর নাম",
    gradeLabel: "শ্রেণি/বর্ষ", studentGradeLabel: "শ্রেণি", classOne: "প্রথম শ্রেণি",
    classTwo: "দ্বিতীয় শ্রেণি", classThree: "তৃতীয় শ্রেণি", classFour: "চতুর্থ শ্রেণি",
    classFive: "পঞ্চম শ্রেণি", identityLabel: "আপনার পরিচয়", shirtSizeLabel: "টি-শার্টের সাইজ",
    guestCountLabel: "অতিথি সংখ্যা", guestShirtLabel: "অতিথি {number}-এর টি-শার্টের সাইজ",
    selectOption: "একটি বেছে নিন",     phonePlaceholder: "+8801XXXXXXXXX",
    studentNamePlaceholder: "শিক্ষার্থীর পূর্ণ নাম", gradePlaceholder: "যেমন: দশম শ্রেণি",
    identityPlaceholder: "আপনার পরিচয় লিখুন",
    fullNameRequired: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
    typeAlumni: "প্রাক্তন শিক্ষার্থী", typeStudent: "বর্তমান শিক্ষার্থী",
    typeGuardian: "অভিভাবক", typeOther: "অন্যান্য",
    shirtSizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    registrationSaving: "নিবন্ধন জমা হচ্ছে…", registrationSuccess: "নিবন্ধন সফলভাবে সংরক্ষিত হয়েছে। ধন্যবাদ!",
    registrationSuccessPrivate: "নিবন্ধন সফলভাবে সংরক্ষিত হয়েছে। তালিকায় নাম দেখাতে সম্মতি দেননি।",
    registrationError: "নিবন্ধন জমা দেওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
    registrationConfigError: "Firebase নিরাপত্তা সেটআপ সম্পূর্ণ নয়। সাইট পরিচালকের সঙ্গে যোগাযোগ করুন।"
  },
  en: {
    fullNameLabel: "Full name", campusLabel: "Campus", campusOne: "Campus 1", campusTwo: "Campus 2",
    batchLabel: "Batch", phoneLabel: "Mobile number", studentNameLabel: "Student name",
    gradeLabel: "Class / year", studentGradeLabel: "Class", classOne: "Class 1",
    classTwo: "Class 2", classThree: "Class 3", classFour: "Class 4", classFive: "Class 5",
    identityLabel: "Your affiliation", shirtSizeLabel: "T-shirt size",
    guestCountLabel: "Number of guests", guestShirtLabel: "Guest {number} T-shirt size",
    selectOption: "Choose one",     phonePlaceholder: "+8801XXXXXXXXX",
    studentNamePlaceholder: "Student's full name", gradePlaceholder: "e.g. Class 10",
    identityPlaceholder: "Enter your affiliation",
    fullNameRequired: "Please enter your full name.",
    typeAlumni: "Former student", typeStudent: "Current student",
    typeGuardian: "Parent / guardian", typeOther: "Other",
    shirtSizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    registrationSaving: "Submitting registration…", registrationSuccess: "Your registration was saved successfully. Thank you!",
    registrationSuccessPrivate: "Your registration was saved. You chose not to show your name on the public list.",
    registrationError: "Could not submit your registration. Please try again.",
    registrationConfigError: "Firebase security setup is incomplete. Please contact the site administrator."
  }
};

let language = document.documentElement.lang === "en" ? "en" : "bn";
let selectedType = "";
let isSubmitting = false;
const savedFieldsByType = {};

function text(key, values = {}) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replace(`{${name}}`, value),
    copy[language][key] || key
  );
}

function option(value, label) {
  return `<option value="${value}">${label}</option>`;
}

function selectField(name, label, options, required = true) {
  return `<label>${label}<select name="${name}"${required ? " required" : ""}>
    ${option("", text("selectOption"))}${options.map(([value, name]) => option(value, name)).join("")}
  </select></label>`;
}

function inputField(name, label, type = "text", placeholder = "", attributes = "") {
  return `<label>${label}<input name="${name}" type="${type}"${placeholder ? ` placeholder="${placeholder}"` : ""} required ${attributes}></label>`;
}

function campusOptions() {
  return [["1", text("campusOne")], ["2", text("campusTwo")]];
}

function shirtOptions() {
  return copy[language].shirtSizes.map((size) => [size, size]);
}

function studentClassOptions() {
  return ["One", "Two", "Three", "Four", "Five"].map((number, index) => [
    String(index + 1),
    text(`class${number}`)
  ]);
}

function fieldMarkup(type, guestCount = 0) {
  const campus = selectField("campus", text("campusLabel"), campusOptions());
  const name = inputField("name", text("fullNameLabel"));
  const phone = inputField("phone", text("phoneLabel"), "tel", text("phonePlaceholder"), 'inputmode="tel" pattern="\\+?[0-9]{8,15}"');
  const shirtSize = selectField("shirtSize", text("shirtSizeLabel"), shirtOptions());
  let markup = "";

  if (type === "alumni") {
    const years = Array.from({ length: 26 }, (_, index) => {
      const year = String(2001 + index);
      return [year, year];
    });
    markup = `${name}${campus}${selectField("batch", text("batchLabel"), years)}${phone}${shirtSize}`;
  } else if (type === "student") {
    markup = `${name}${campus}${selectField("grade", text("studentGradeLabel"), studentClassOptions())}${phone}${shirtSize}`;
  } else if (type === "guardian") {
    markup = `${name}${inputField("studentName", text("studentNameLabel"), "text", text("studentNamePlaceholder"), 'maxlength="120"')}${inputField("grade", text("gradeLabel"), "text", text("gradePlaceholder"), 'maxlength="80"')}${campus}${phone}${shirtSize}`;
  } else {
    markup = `${name}${inputField("identity", text("identityLabel"), "text", text("identityPlaceholder"), 'maxlength="80"')}${campus}${phone}${shirtSize}`;
  }

  const guestCountOptions = Array.from({ length: 11 }, (_, count) => [String(count), String(count)]);
  markup += selectField("guestCount", text("guestCountLabel"), guestCountOptions);
  for (let index = 0; index < guestCount; index += 1) {
    markup += selectField("guestShirtSizes", text("guestShirtLabel", { number: index + 1 }), shirtOptions());
  }
  return markup;
}

function readFieldValues() {
  const values = {};
  for (const [key, value] of new FormData(form)) {
    if (key === "guestShirtSizes") {
      values[key] = [...(values[key] || []), value];
    } else {
      values[key] = value;
    }
  }
  return values;
}

function renderFields(values = {}) {
  const guestCount = Number(values.guestCount || 0);
  fields.innerHTML = fieldMarkup(selectedType, guestCount);
  for (const control of fields.elements || fields.querySelectorAll("input, select")) {
    if (Object.prototype.hasOwnProperty.call(values, control.name) && control.name !== "guestShirtSizes") {
      control.value = values[control.name];
    }
  }
  const guestSizes = values.guestShirtSizes || [];
  fields.querySelectorAll('[name="guestShirtSizes"]').forEach((control, index) => {
    if (guestSizes[index]) control.value = guestSizes[index];
  });
  fields.querySelector('[name="guestCount"]').addEventListener("change", () => {
    const currentValues = readFieldValues();
    currentValues.guestShirtSizes = (currentValues.guestShirtSizes || []).slice(0, Number(currentValues.guestCount));
    renderFields(currentValues);
  });
  fields.querySelector('[name="name"]').addEventListener("input", (event) => {
    event.currentTarget.setCustomValidity("");
  });
}

function showDetails() {
  if (!selectedType) return;
  typeStep.hidden = true;
  detailsStep.hidden = false;
  document.getElementById("selectedRegistrationType").textContent =
    text(`type${selectedType[0].toUpperCase()}${selectedType.slice(1)}`);
  renderFields(savedFieldsByType[selectedType] || {});
  status.textContent = "";
}

function showTypeSelection() {
  if (selectedType) savedFieldsByType[selectedType] = readFieldValues();
  detailsStep.hidden = true;
  typeStep.hidden = false;
}

typeCards.forEach((card) => {
  card.addEventListener("click", () => {
    selectedType = card.dataset.registrationType;
    typeCards.forEach((item) => {
      const selected = item === card;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    continueButton.disabled = false;
  });
});

continueButton.addEventListener("click", showDetails);
document.getElementById("backToRegistrationType").addEventListener("click", showTypeSelection);

window.addEventListener("site-language-change", (event) => {
  language = event.detail.language === "en" ? "en" : "bn";
  if (!detailsStep.hidden) {
    const values = readFieldValues();
    renderFields(values);
    document.getElementById("selectedRegistrationType").textContent =
      text(`type${selectedType[0].toUpperCase()}${selectedType.slice(1)}`);
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting || !form.reportValidity()) return;

  const values = readFieldValues();
  const nameInput = fields.querySelector('[name="name"]');
  if (!String(values.name).trim()) {
    nameInput.setCustomValidity(text("fullNameRequired"));
    nameInput.reportValidity();
    return;
  }
  nameInput.setCustomValidity("");
  const registration = {
    registrationType: selectedType,
    name: String(values.name).trim(),
    campus: values.campus,
    phone: String(values.phone).trim(),
    shirtSize: values.shirtSize,
    guestCount: Number(values.guestCount),
    guestShirtSizes: values.guestShirtSizes || [],
    publicConsent: consent.checked,
    createdAt: serverTimestamp()
  };

  if (selectedType === "alumni") registration.batch = values.batch;
  if (selectedType === "student") registration.grade = String(values.grade).trim();
  if (selectedType === "guardian") {
    registration.studentName = String(values.studentName).trim();
    registration.grade = String(values.grade).trim();
  }
  if (selectedType === "other") registration.identity = String(values.identity).trim();

  isSubmitting = true;
  submitButton.disabled = true;
  status.textContent = text("registrationSaving");

  try {
    const registrationRef = doc(collection(db, "registrations"));
    const batch = writeBatch(db);
    batch.set(registrationRef, registration);

    if (registration.publicConsent) {
      const academicYear = registration.batch || registration.grade || "";
      batch.set(doc(db, "participants", registrationRef.id), {
        name: registration.name,
        registrationType: registration.registrationType,
        campus: registration.campus,
        academicYear,
        createdAt: serverTimestamp()
      });
    }

    let timeoutId;
    await Promise.race([
      batch.commit(),
      new Promise((_, reject) => {
        timeoutId = window.setTimeout(() => {
          reject(new Error("Firebase write timed out"));
        }, 20000);
      })
    ]);
    window.clearTimeout(timeoutId);
    status.textContent = text(registration.publicConsent ? "registrationSuccess" : "registrationSuccessPrivate");
    savedFieldsByType[selectedType] = {};
    renderFields();
    consent.checked = false;
    status.classList.remove("is-error");
  } catch (error) {
    console.error("Registration submission failed:", error);
    status.classList.add("is-error");
    status.textContent = error.code === "permission-denied"
      ? text("registrationConfigError")
      : text("registrationError");
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
  }
});
