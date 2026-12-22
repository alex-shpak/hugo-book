(function () {
  document.querySelectorAll("pre:has(code)").forEach(code => {
    code.addEventListener("click", code.focus);
    code.addEventListener("copy", function (event) {
      if (!event.clipboardData) {
        return;
      }

      const content = window.getSelection().toString() || code.textContent;
      event.clipboardData.setData("text/plain", content);
      event.preventDefault();
    });
  });
})();
