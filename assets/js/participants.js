import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "./firebase-client.js";

const grid = document.getElementById("participantGrid");
const status = document.getElementById("participantStatus");
const search = document.getElementById("participantSearch");
let language = document.documentElement.lang === "en" ? "en" : "bn";
let participants = [];

const copy = {
  bn: {
    loading: "নিবন্ধিতদের তালিকা লোড হচ্ছে…",
    empty: "এখনও প্রকাশ্যে দেখানোর মতো কোনো নিবন্ধন নেই।",
    loadError: "তালিকা লোড করা যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
    noResults: "এই নামে কোনো নিবন্ধিত ব্যক্তি পাওয়া যায়নি।",
    type: { alumni: "প্রাক্তন শিক্ষার্থী", student: "বর্তমান শিক্ষার্থী", guardian: "অভিভাবক", other: "অন্যান্য" },
    campus: "ক্যাম্পাস {campus}",
    batch: "ব্যাচ {value}",
    grade: "শ্রেণি/বর্ষ: {value}"
  },
  en: {
    loading: "Loading registered participants…",
    empty: "No registrations are available to display yet.",
    loadError: "Could not load the list. Please try again later.",
    noResults: "No registered participants match your search.",
    type: { alumni: "Former student", student: "Current student", guardian: "Parent / guardian", other: "Other" },
    campus: "Campus {campus}",
    batch: "Batch {value}",
    grade: "Class / year: {value}"
  }
};

function text(key, values = {}) {
  return Object.entries(values).reduce(
    (result, [name, value]) => result.replace(`{${name}}`, value),
    copy[language][key]
  );
}

function renderParticipants() {
  grid.replaceChildren();
  const queryText = search.value.trim().toLocaleLowerCase();
  const filtered = participants.filter((participant) => {
    const searchable = [
      participant.name,
      participant.registrationType,
      participant.campus,
      participant.academicYear
    ].join(" ").toLocaleLowerCase();
    return searchable.includes(queryText);
  });

  filtered.forEach((participant) => {
    const card = document.createElement("article");
    card.className = "participant-card";
    const avatar = document.createElement("div");
    avatar.className = "participant-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = [...participant.name.trim()][0] || "?";

    const details = document.createElement("div");
    const name = document.createElement("h2");
    name.textContent = participant.name;
    const meta = document.createElement("p");
    const typeLabel = copy[language].type[participant.registrationType];
    const campusLabel = text("campus", { campus: participant.campus });
    const yearLabel = participant.academicYear
      ? text(participant.registrationType === "alumni" ? "batch" : "grade", { value: participant.academicYear })
      : "";
    meta.textContent = [typeLabel, campusLabel, yearLabel].filter(Boolean).join(" · ");

    details.append(name, meta);
    card.append(avatar, details);
    grid.append(card);
  });

  if (participants.length === 0) {
    status.textContent = text("empty");
    status.hidden = false;
  } else if (filtered.length === 0) {
    status.textContent = text("noResults");
    status.hidden = false;
  } else {
    status.hidden = true;
  }
}

search.addEventListener("input", renderParticipants);
window.addEventListener("site-language-change", (event) => {
  language = event.detail.language === "en" ? "en" : "bn";
  renderParticipants();
});

status.textContent = text("loading");
onSnapshot(
  query(collection(db, "participants"), orderBy("createdAt", "desc")),
  (snapshot) => {
    participants = snapshot.docs.map((participant) => participant.data());
    renderParticipants();
  },
  (error) => {
    console.error("Could not load public participant list:", error);
    status.textContent = text("loadError");
    status.hidden = false;
  }
);
