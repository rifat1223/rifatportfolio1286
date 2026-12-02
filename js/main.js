/* ==========================================================
   Md Rifat Munshi - Developer Portfolio scripts (jQuery 3.7.1)
   One file for every page; each block checks that its
   elements exist before it runs.
   ========================================================== */

$(function () {

  /* ---------- 1. Highlight the current page in the menu ---------- */
  var page = window.location.pathname.split("/").pop() || "index.html";
  if (page.indexOf(".") === -1) page += ".html";          // "/about" -> "about.html"
  $(".main-nav a").each(function () {
    if ($(this).attr("href") === page) {
      $(this).addClass("active").attr("aria-current", "page");
    }
  });

  /* ---------- 2. Mobile menu ---------- */
  $(".menu-toggle").on("click", function () {
    var $nav = $(".main-nav").toggleClass("open");
    var open = $nav.hasClass("open");
    $(this).attr("aria-expanded", open).text(open ? "✕" : "☰");
  });

  /* ---------- 3. Light / dark theme (dark is the default) ---------- */
  function applyTheme(theme) {
    $("body").toggleClass("light", theme === "light");
    $("#themeToggle").text(theme === "light" ? "Dark" : "Light");
  }
  var theme = "dark";
  try { theme = localStorage.getItem("rifat-theme") || "dark"; } catch (e) {}
  applyTheme(theme);

  $("#themeToggle").on("click", function () {
    var next = $("body").hasClass("light") ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("rifat-theme", next); } catch (e) {}
  });

  /* ---------- 4. Typing effect in the hero ---------- */
  var $role = $("#role");
  if ($role.length) {
    var roles = ["Backend Developer", "Web Developer", "API Builder", "Problem Solver"];
    var w = 0, ch = 0, back = false;

    (function tick() {
      var word = roles[w];
      $role.text(word.slice(0, ch));
      if (!back && ch < word.length)      { ch++; setTimeout(tick, 85); }
      else if (!back)                     { back = true; setTimeout(tick, 1500); }
      else if (ch > 0)                    { ch--; setTimeout(tick, 40); }
      else { back = false; w = (w + 1) % roles.length; setTimeout(tick, 250); }
    })();
  }

  /* ---------- 5. Load projects with Ajax ---------- */
  var $grid = $("#projectGrid");
  if ($grid.length) {
    var limit = parseInt($grid.data("limit"), 10) || 0;     // Home shows 3

    $.getJSON("data/projects.json")
      .done(function (projects) {
        if (limit) {
          projects = $.grep(projects, function (p) { return p.featured; }).slice(0, limit);
        }
        $.each(projects, function (i, p) {
          var stack = $.map(p.stack, function (s) { return "<li>" + s + "</li>"; }).join("");
          var html =
            '<article class="project" data-type="' + p.type + '">' +
              '<img src="' + p.image + '" alt="Preview of ' + p.title + '" loading="lazy">' +
              '<div class="project-body">' +
                '<p class="type">' + p.typeLabel + " · " + p.year + "</p>" +
                "<h3>" + p.title + "</h3>" +
                '<ul class="stack">' + stack + "</ul>" +
                "<p>" + p.summary + "</p>" +
                '<div class="project-links">' +
                  '<a href="' + p.repo + '" target="_blank" rel="noopener">View on GitHub →</a>' +
                "</div>" +
              "</div>" +
            "</article>";
          $grid.append(html);
        });
        $("#projectStatus").text("Showing " + projects.length + " projects");
      })
      .fail(function () {
        $("#projectStatus").addClass("error")
          .text("Projects could not be loaded. Please refresh the page.");
      });
  }

  /* ---------- 6. Filter projects by type ---------- */
  $(".filter-btn").on("click", function () {
    var type = $(this).data("filter");
    $(".filter-btn").removeClass("active").attr("aria-pressed", "false");
    $(this).addClass("active").attr("aria-pressed", "true");

    var shown = 0;
    $("#projectGrid .project").each(function () {
      var match = type === "all" || $(this).data("type") === type;
      $(this).stop(true, true)[match ? "fadeIn" : "fadeOut"](200);
      if (match) shown++;
    });
    $("#projectStatus").removeClass("error").text("Showing " + shown + " project" + (shown === 1 ? "" : "s"));
  });

  /* ---------- 7. Copy email to clipboard ---------- */
  $("#copyEmail").on("click", function () {
    var email = $(this).data("email");
    function done() { $(".copy-msg").stop(true, true).fadeIn(150).delay(1500).fadeOut(300); }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(done);
    } else {                                      // fallback for http:// pages
      var $tmp = $("<textarea>").val(email).appendTo("body").select();
      document.execCommand("copy");
      $tmp.remove();
      done();
    }
  });

  /* ---------- 8. Message character counter ---------- */
  $("#message").on("input", function () {
    $("#charCount").text($(this).val().length + " / 500");
  });

  /* ---------- 9. Contact form validation ---------- */
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var valid = true;
    var emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function mark($field, ok) {
      $field.toggleClass("invalid", !ok);
      if (!ok) valid = false;
    }

    mark($("#name").closest(".field"),    $.trim($("#name").val()).length >= 3);
    mark($("#email").closest(".field"),   emailRule.test($.trim($("#email").val())));
    mark($("#service").closest(".field"), $("#service").val() !== "");
    mark($("#workTypeField"),             $("input[name='workType']:checked").length === 1);
    mark($("#message").closest(".field"), $.trim($("#message").val()).length >= 20);

    if (valid) {
      var name = $.trim($("#name").val()).split(" ")[0];
      var stack = $("input[name='stack[]']:checked").map(function () { return this.value; }).get();
      var extra = stack.length ? " I see you prefer " + stack.join(", ") + "." : "";
      $("#formOk")
        .html("<strong>Thanks, " + $("<span>").text(name).html() + "!</strong> Your message is in." +
              $("<span>").text(extra).html() + " I reply within 24 hours.")
        .slideDown();
      this.reset();
      $("#charCount").text("0 / 500");
    } else {
      $("#formOk").hide();
      $(".field.invalid").first().find("input, select, textarea").first().focus();
    }
  });

  $("#contactForm").on("input change", "input, select, textarea", function () {
    $(this).closest(".field").removeClass("invalid");
  });

  /* ---------- 10. Back to top + footer year ---------- */
  $(window).on("scroll", function () { $("#toTop").toggle($(this).scrollTop() > 400); });
  $("#toTop").on("click", function () { $("html, body").animate({ scrollTop: 0 }, 350); });
  $("#year").text(new Date().getFullYear());
});
