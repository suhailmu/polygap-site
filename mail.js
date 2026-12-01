// Makes the "Email us" links work when the page opens. The address is never shown on the page, and the page's
// HTML never has it in one piece, so simple address-harvesting robots that read the HTML don't find it. Tapping
// the link opens the mail app with the address filled in. Without JavaScript the page shows
// "support at strategymvp dot com" instead.
document.querySelectorAll('a.mail').forEach(function (a) {
  a.href = 'mailto:' + a.dataset.u + '@' + a.dataset.d;
});
