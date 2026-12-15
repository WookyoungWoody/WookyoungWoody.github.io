// Publications reading index: year running heads with counts, a filter, a type switch and per-year bars.
// Works on the jekyll-scholar output (h2.bibliography + ol.bibliography) inside .pubx-main.
(function () {
  var main = document.querySelector(".pubx-main");
  if (!main) return;
  var q = document.getElementById("pubx-q");
  var hist = document.getElementById("pubx-hist");
  var shown = document.getElementById("pubx-shown");
  var empty = document.getElementById("pubx-empty");
  var type = "all";

  var years = [].slice.call(main.querySelectorAll("h2.bibliography")).map(function (h) {
    var year = h.textContent.trim();
    var list = h.nextElementSibling;
    h.id = "y" + year;
    h.textContent = "";
    var n = document.createElement("span");
    n.className = "pubx-year";
    n.textContent = year;
    var rule = document.createElement("span");
    rule.className = "pubx-rule";
    rule.setAttribute("aria-hidden", "true");
    var c = document.createElement("span");
    c.className = "pubx-count";
    h.appendChild(n);
    h.appendChild(rule);
    h.appendChild(c);
    var items = [].slice.call(list.children).map(function (li) {
      var row = li.querySelector(".row");
      var text = [".title", ".author", ".periodical", ".abbr"]
        .map(function (s) {
          var el = li.querySelector(s);
          return el ? el.textContent : "";
        })
        .join(" ");
      return {
        li: li,
        type: row && row.classList.contains("bib-article") ? "article" : "inproceedings",
        text: (text + " " + year).replace(/\s+/g, " ").toLowerCase(),
      };
    });
    return { year: year, head: h, list: list, items: items, count: c, bar: null, num: null, link: null };
  });

  var max = 1;
  years.forEach(function (y) {
    max = Math.max(max, y.items.length);
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#y" + y.year;
    a.innerHTML = '<span class="pubx-hy"></span><span class="pubx-track"><span class="pubx-bar"></span></span><span class="pubx-hc"></span>';
    a.querySelector(".pubx-hy").textContent = y.year;
    y.bar = a.querySelector(".pubx-bar");
    y.num = a.querySelector(".pubx-hc");
    y.link = a;
    li.appendChild(a);
    hist.appendChild(li);
  });

  function apply() {
    var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var total = 0;
    years.forEach(function (y) {
      var n = 0;
      y.items.forEach(function (it) {
        var ok =
          (type === "all" || it.type === type) &&
          words.every(function (w) {
            return it.text.indexOf(w) > -1;
          });
        it.li.hidden = !ok;
        if (ok) n++;
      });
      y.head.hidden = n === 0;
      y.list.hidden = n === 0;
      y.count.textContent = n + (n === 1 ? " paper" : " papers");
      y.bar.style.width = (100 * n) / max + "%";
      y.num.textContent = n;
      y.link.style.opacity = n === 0 ? "0.45" : "";
      total += n;
    });
    shown.textContent = total;
    empty.hidden = total > 0;
  }

  q.addEventListener("input", apply);
  [].slice.call(document.querySelectorAll(".pubx-types button")).forEach(function (b, i, all) {
    b.addEventListener("click", function () {
      type = b.getAttribute("data-type");
      all.forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      apply();
    });
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          years.forEach(function (y) {
            var on = y.head === e.target;
            y.link.style.color = on ? "var(--global-text-color)" : "";
            y.link.style.fontWeight = on ? "600" : "";
          });
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    years.forEach(function (y) {
      io.observe(y.head);
    });
  }

  apply();
})();
