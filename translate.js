(function () {
  const googleTranslateScript = document.createElement("script");
  googleTranslateScript.type = "text/javascript";
  googleTranslateScript.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(googleTranslateScript);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({
      pageLanguage: "auto",
      includedLanguages: "en",
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    });
  };
})();