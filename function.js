// Sticky Header
let header = document.querySelector("#mainNavigation");
document.addEventListener("scroll", () => {
  if (scrollY > 0) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// Restrict phone input to only numbers and max 10 digits
document.getElementById("phone").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, ""); // allow only numbers
  if (this.value.length > 10) {
    this.value = this.value.slice(0, 10); // cut off after 10 digits
  }
});

// Check on submit if phone has exactly 10 digits
document.getElementById("nakamaForm").addEventListener("submit", function (e) {
  let phone = document.getElementById("phone").value.trim();

  if (phone.length < 10) {
    e.preventDefault();
    alert("⚠️ Phone number must be exactly 10 digits.");
    return false;
  }

  // If all validations pass
  alert("🎉 Thank you for joining our Nakama!");

  // Optionally, you can also clear the form
  this.reset();
});
