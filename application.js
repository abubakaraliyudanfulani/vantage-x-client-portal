
document.addEventListener("DOMContentLoaded", () => {
  const db = window.vxSupabase;
  const form = document.getElementById("applicationForm");

  if (!db || !form) {
    console.error("Application system could not initialise.");
    return;
  }

  const button = form.querySelector(".application-submit");

  const notice = document.createElement("div");
  notice.id = "applicationMessage";
  notice.setAttribute("role", "status");
  notice.style.cssText =
    "padding:14px;margin:18px 0;border-radius:8px;display:none;line-height:1.6;";
  form.insertBefore(notice, button);

  function showMessage(message, success = false) {
    notice.textContent = message;
    notice.style.display = "block";
    notice.style.background = success ? "#e8f5ed" : "#fff0ed";
    notice.style.color = success ? "#17643a" : "#a12c20";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    button.disabled = true;
    button.textContent = "Submitting securely...";

    try {
      const { data: authData, error: authError } =
        await db.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const user = authData.user;

      const application = {
        user_id: user.id,
        division: document.getElementById("division").value,
        application_type:
          document.getElementById("applicationType").value,
        subject: document.getElementById("subject").value.trim(),
        details: document.getElementById("details").value.trim()
      };

      const { data, error } = await db
        .from("vx_client_applications")
        .insert(application)
        .select("id, application_number, submitted_at")
        .single();

      if (error) throw error;

      const year = new Date(data.submitted_at).getFullYear();
      const reference =
        `VX-APP-${year}-${String(data.application_number).padStart(6, "0")}`;

      showMessage(
        `Your application has been submitted successfully. Your reference number is ${reference}. Please keep it for your records. Submission confirms receipt only, not approval.`,
        true
      );

      form.reset();
    } catch (error) {
      console.error("Application submission error:", error);
      showMessage(error.message || "Submission failed. Please try again.");
    } finally {
      button.disabled = false;
      button.textContent = "Submit Application Securely";
    }
  });
});
