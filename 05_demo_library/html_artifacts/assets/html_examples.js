(function () {
  function setActiveFilter(group, target) {
    var buttons = document.querySelectorAll("[data-filter]");
    buttons.forEach(function (button) {
      var selected = button.getAttribute("data-filter") === group;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    target.querySelectorAll("[data-kind]").forEach(function (item) {
      var kind = item.getAttribute("data-kind");
      item.classList.toggle("hidden", group !== "all" && kind !== group);
    });
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      var targetSelector = button.getAttribute("data-target") || "#filter-target";
      var target = document.querySelector(targetSelector);
      if (!target) return;
      setActiveFilter(button.getAttribute("data-filter"), target);
    });
  });

  document.querySelectorAll("[data-randomize]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".fill").forEach(function (bar, index) {
        var value = 42 + ((index * 17 + Date.now() / 97) % 52);
        bar.style.setProperty("--value", value.toFixed(0) + "%");
        var label = bar.closest(".bar");
        if (label && label.lastElementChild) {
          label.lastElementChild.textContent = value.toFixed(0) + "%";
        }
      });
    });
  });
})();
