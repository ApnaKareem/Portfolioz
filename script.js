document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("msg").innerText = "Message sent successfully!";
      form.reset();
    });
  }
});