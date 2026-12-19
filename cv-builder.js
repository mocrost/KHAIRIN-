
(() => {
  "use strict";

  const start = () => {
    if (document.getElementById("khairin-cv-builder")) return;

    const lang = (document.documentElement.lang || "en").toLowerCase();
    const rtl = lang.startsWith("ar");

    const labels = {
      fr: ["Créer votre CV", "Nom complet", "Profession recherchée", "Email", "Téléphone", "Ville", "Profil professionnel", "Expériences", "Formation", "Compétences", "Langues", "Modèle", "Télécharger / Imprimer en PDF"],
      en: ["Create your CV", "Full name", "Desired job", "Email", "Phone", "City", "Professional profile", "Experience", "Education", "Skills", "Languages", "Template", "Download / Print PDF"],
      it: ["Crea il tuo CV", "Nome completo", "Professione desiderata", "Email", "Telefono", "Città", "Profilo professionale", "Esperienze", "Formazione", "Competenze", "Lingue", "Modello", "Scarica / Stampa PDF"],
      ar: ["أنشئ سيرتك الذاتية", "الاسم الكامل", "الوظيفة المطلوبة", "البريد الإلكتروني", "الهاتف", "المدينة", "الملف المهني", "الخبرات", "التعليم", "المهارات", "اللغات", "النموذج", "طباعة / حفظ PDF"]
    };

    const t = labels[rtl ? "ar" : lang.startsWith("fr") ? "fr" : lang.startsWith("it") ? "it" : "en"];

    const root = document.createElement("section");
    root.id = "khairin-cv-builder";
    root.innerHTML = `
      <div class="cv-builder-intro">
        <p>${t[0]}</p><span>KHAIRIN CV STUDIO</span>
      </div>
      <div class="cv-builder">
        <div class="cv-form-panel">
          <h3>${t[0]}</h3>
          <form id="cv-form">
            <label>${t[1]}<input name="name" placeholder="Your name"></label>
            <label>${t[2]}<input name="job" placeholder="Job title"></label>
            <label>${t[3]}<input name="email" type="email"></label>
            <label>${t[4]}<input name="phone" type="tel"></label>
            <label>${t[5]}<input name="city"></label>
            <label>${t[6]}<textarea name="profile" rows="3"></textarea></label>
            <label>${t[7]}<textarea name="experience" rows="5"></textarea></label>
            <label>${t[8]}<textarea name="education" rows="4"></textarea></label>
            <label>${t[9]}<textarea name="skills" rows="3"></textarea></label>
            <label>${t[10]}<textarea name="languages" rows="2"></textarea></label>
            <label>${t[11]}
              <select name="template">
                <option value="template-skills">Professional</option>
                <option value="template-executive">Executive</option>
                <option value="template-creative">Creative</option>
                <option value="template-firstjob">First Job</option>
              </select>
            </label>
            <button type="button" class="cv-download" id="cv-print">${t[12]}</button>
            <small>Your information stays in your browser. Review your CV before applying.</small>
          </form>
        </div>
        <div class="cv-preview-wrap">
          <article class="cv-preview template-skills" id="cv-preview" dir="${rtl ? "rtl" : "ltr"}">
            <header class="cv-preview-head">
              <div class="cv-heading-text">
                <h1 id="p-name">Your Name</h1>
                <h2 id="p-job">Professional title</h2>
                <p class="cv-contact" id="p-contact"></p>
              </div>
            </header>
            <h3>${t[6]}</h3><p class="cv-section-body" id="p-profile"></p>
            <h3>${t[7]}</h3><p class="cv-section-body" id="p-experience"></p>
            <h3>${t[8]}</h3><p class="cv-section-body" id="p-education"></p>
            <h3>${t[9]}</h3><p class="cv-section-body" id="p-skills"></p>
            <h3>${t[10]}</h3><p class="cv-section-body" id="p-languages"></p>
          </article>
        </div>
      </div>`;

    const target = document.getElementById("cv") || document.querySelector("main") || document.body;
    target.appendChild(root);

    const form = root.querySelector("#cv-form");
    const preview = root.querySelector("#cv-preview");

    const update = () => {
      const data = new FormData(form);

      ["name", "job", "profile", "experience", "education", "skills", "languages"].forEach(key => {
        const element = root.querySelector("#p-" + key);
        if (element) element.textContent = data.get(key) || "";
      });

      root.querySelector("#p-name").textContent = data.get("name") || "Your Name";
      root.querySelector("#p-job").textContent = data.get("job") || "Professional title";

      root.querySelector("#p-contact").textContent =
        [data.get("email"), data.get("phone"), data.get("city")]
          .filter(Boolean).join(" | ");

      preview.className = "cv-preview " + data.get("template");
    };

    form.addEventListener("input", update);
    form.addEventListener("change", update);

    root.querySelector("#cv-print").addEventListener("click", () => {
      update();
      window.print();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
