// Puts the support address together when the page opens. The page's HTML never has the whole address in one
// piece, so simple address-harvesting robots that read the HTML don't find it. People see and tap it as usual.
// Without JavaScript the link shows "support at strategymvp dot com".
document.querySelectorAll('a.mail').forEach(function (a) {
  var address = a.dataset.u + '@' + a.dataset.d;
  a.href = 'mailto:' + address;
  a.textContent = address;
});
