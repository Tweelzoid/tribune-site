// App Store buttons with campaign tracking.
// Every element with data-app-store gets the App Store link, tagged with the ad campaign that brought the visitor,
// so App Store Connect > App Analytics > Sources shows which ad or page each download came from.
//
// At launch: set LIVE to true. PROVIDER_TOKEN is the "pt" number from App Store Connect >
// App Analytics > Campaign Link Generator (it's the same for every link).
(function () {
  var LIVE = false;
  var APP_ID = "6838549478";
  var PROVIDER_TOKEN = "";

  // Campaign name: from the ad's link (?utm_campaign=frame-owners or ?ct=...), kept for the rest of the visit.
  var q = new URLSearchParams(location.search);
  var fromAd = q.get("ct") || q.get("utm_campaign") || q.get("utm_source");
  try {
    if (fromAd) sessionStorage.setItem("gz_ct", fromAd);
    fromAd = fromAd || sessionStorage.getItem("gz_ct");
  } catch (e) { /* storage blocked: use this page's name */ }
  var page = location.pathname.replace(/^\/|\.html$/g, "") || "home";
  var ct = (fromAd || "site-" + page).toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 40);

  if (!LIVE) return;
  document.documentElement.classList.add("gz-live"); // shows the badges, hides "coming soon" (home.css)
  var url = "https://apps.apple.com/app/apple-store/id" + APP_ID + "?mt=8&ct=" + encodeURIComponent(ct) +
            (PROVIDER_TOKEN ? "&pt=" + PROVIDER_TOKEN : "");
  document.querySelectorAll("[data-app-store]").forEach(function (a) { a.href = url; });
})();
