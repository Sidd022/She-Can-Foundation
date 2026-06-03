const volunteerForm = document.getElementById("volunteerForm");

if (volunteerForm) {
  volunteerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    volunteerForm.style.display = "none";

    document.getElementById("successMessage").style.display = "block";
  });
}
const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Thank you for your feedback!");

  feedbackForm.reset();
});
