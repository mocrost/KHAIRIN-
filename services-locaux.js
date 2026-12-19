
(() => {
  "use strict";

  const form = document.getElementById("serviceForm");
  const message = document.getElementById("serviceMessage");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    const request = {
      id: Date.now(),
      ...data,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    try {
      const requests = JSON.parse(
        localStorage.getItem("khairin_service_requests") || "[]"
      );

      requests.push(request);

      localStorage.setItem(
        "khairin_service_requests",
        JSON.stringify(requests)
      );

      message.textContent =
        "Merci ! Votre demande est enregistrée en attente de validation par KHAIRIN.";

      message.style.color = "#168052";
      form.reset();

    } catch (error) {
      message.textContent =
        "Erreur lors de l'enregistrement. Veuillez réessayer.";
      message.style.color = "#c0392b";
    }
  });
})();
