const answer = document.querySelector("#reply");
for (const name of ["Pip", "Fig", "Rill", "Kiko"]) {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => {
    answer.textContent = name === "Rill"
      ? "Yes! Rill the otter uses webbed feet like paddles."
      : "Try again. Look for a swimmer with goggles.";
  };
  document.querySelector("#choices").append(button);
}
