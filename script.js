// Global scope variable
let isAnimated = false;

// Function with parameters and return value
function toggleAnimation(element, className) {
  // Local scope variable
  let message;

  if (!isAnimated) {
    element.classList.add(className);
    message = "Animation started.";
  } else {
    element.classList.remove(className);
    message = "Animation stopped.";
  }

  // Toggle global variable
  isAnimated = !isAnimated;

  return message;
}

// Event Listener to trigger animation
document.getElementById("animateBtn").addEventListener("click", function () {
  const box = document.getElementById("box");
  const result = toggleAnimation(box, "animate"); // Call function with parameters
  console.log(result); // Log return value
});
