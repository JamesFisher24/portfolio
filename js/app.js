(function () {
  "use strict";

  const state = {
    activeTag: "All"
  };

  const els = {
    experienceList: document.getElementById("experience-list"),
    filterButtons: document.getElementById("filter-buttons"),
    projectCount: document.getElementById("project-count"),
    projectsGrid: document.getElementById("projects-grid"),
    courseworkList: document.getElementById("coursework-list"),
    skillsGrid: document.getElementById("skills-grid"),
    modal: document.getElementById("project-modal"),
    modalStatus: document.getElementById("modal-status"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close")
  };

  function allEntries() {
    return (PORTFOLIO_DATA.experience || []).concat(PORTFOLIO_DATA.projects || []);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClass(statusType) {
    switch (statusType) {
      case "highlight":
        return "status-badge status-highlight";
      case "in-progress":
        return "status-badge status-in-progress";
      case "concept":
        return "status-badge status-concept";
      default:
        return "status-badge status-completed";
    }
  }

  function renderLinks(linksMedia, onlyRealLinks) {
    return (linksMedia || [])
      .filter(function (item) {
        return !onlyRealLinks || (item.type === "link" && item.url);
      })
      .map(function (item) {
        if (item.type === "link" && item.url) {
          return (
            '<a href="' +
            escapeHtml(encodeURI(item.url)) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.label) +
            " &rarr;</a>"
          );
        }
        if (item.type === "note") {
          return '<span class="note-pill">' + escapeHtml(item.label) + "</span>";
        }
        return "";
      })
      .join("");
  }

  function renderCover(entry) {
    if (!entry.coverImage) return "";
    const fitClass = entry.coverFit === "contain" ? " fit-contain" : "";
    const badge =
      entry.gallery && entry.gallery.length > 1
        ? '<span class="card-media-badge">' + entry.gallery.length + " photos</span>"
        : "";
    return (
      '<button type="button" class="card-media-btn" data-open-project="' +
      escapeHtml(entry.id) +
      '" aria-label="View full details and photos for ' +
      escapeHtml(entry.title) +
      '">' +
      '<img class="card-media-img' +
      fitClass +
      '" src="' +
      escapeHtml(encodeURI(entry.coverImage)) +
      '" alt="' +
      escapeHtml(entry.coverAlt || entry.title) +
      '" loading="lazy" />' +
      badge +
      "</button>"
    );
  }

  function renderExperience() {
    if (!els.experienceList || !PORTFOLIO_DATA.experience) return;

    els.experienceList.innerHTML = PORTFOLIO_DATA.experience
      .map(function (item) {
        const hasMedia = Boolean(item.coverImage);
        const chipsHtml = (item.toolsSkills || [])
          .slice(0, 5)
          .map(function (skill) {
            return '<span class="skill-chip">' + escapeHtml(skill) + "</span>";
          })
          .join("");

        const headerBlock =
          '<div class="card-top">' +
          '<span class="' +
          statusClass(item.statusType) +
          '">' +
          escapeHtml(item.status) +
          "</span>" +
          '<span class="card-date">' +
          escapeHtml(item.date) +
          "</span>" +
          "</div>" +
          '<h3 class="card-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="card-subtitle" style="margin-bottom:0;">' +
          escapeHtml(item.subtitle) +
          "</p>";

        if (hasMedia) {
          return (
            '<article class="experience-card has-media" data-project-id="' +
            escapeHtml(item.id) +
            '">' +
            renderCover(item) +
            '<div class="experience-body">' +
            "<div>" +
            headerBlock +
            "</div>" +
            '<p class="card-summary" style="margin-bottom:0;">' +
            escapeHtml(item.summary) +
            "</p>" +
            '<p class="card-highlight" style="margin-bottom:0;">' +
            escapeHtml(item.highlightMetric) +
            "</p>" +
            '<div class="skill-chips">' +
            chipsHtml +
            "</div>" +
            '<div class="card-footer">' +
            '<div class="card-links">' +
            renderLinks(item.linksMedia, false) +
            "</div>" +
            '<button type="button" class="card-detail-btn" data-open-project="' +
            escapeHtml(item.id) +
            '">Full Details &rarr;</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        }

        return (
          '<article class="experience-card no-media" data-project-id="' +
          escapeHtml(item.id) +
          '">' +
          "<div>" +
          headerBlock +
          "</div>" +
          '<div class="experience-body">' +
          '<p class="card-summary" style="margin-bottom:0;">' +
          escapeHtml(item.summary) +
          "</p>" +
          '<p class="card-highlight" style="margin-bottom:0;">' +
          escapeHtml(item.highlightMetric) +
          "</p>" +
          '<div class="card-footer">' +
          '<div class="skill-chips">' +
          chipsHtml +
          "</div>" +
          '<button type="button" class="card-detail-btn" data-open-project="' +
          escapeHtml(item.id) +
          '">Full Details &rarr;</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderFilters() {
    if (!els.filterButtons) return;

    els.filterButtons.innerHTML = PORTFOLIO_DATA.filterTags
      .map(function (tag) {
        const active = tag === state.activeTag;
        return (
          '<button type="button" class="filter-btn' +
          (active ? " is-active" : "") +
          '" data-tag="' +
          escapeHtml(tag) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          escapeHtml(tag) +
          "</button>"
        );
      })
      .join("");
  }

  function getFilteredProjects() {
    if (state.activeTag === "All") {
      return PORTFOLIO_DATA.projects;
    }
    return PORTFOLIO_DATA.projects.filter(function (project) {
      return (
        project.filterCategories.includes(state.activeTag) ||
        project.tags.includes(state.activeTag)
      );
    });
  }

  function renderProjects() {
    if (!els.projectsGrid) return;

    const filtered = getFilteredProjects();
    const total = PORTFOLIO_DATA.projects.length;

    if (els.projectCount) {
      els.projectCount.textContent =
        "Showing " +
        filtered.length +
        " of " +
        total +
        (state.activeTag === "All" ? " projects" : " projects for " + state.activeTag);
    }

    els.projectsGrid.innerHTML = filtered
      .map(function (project) {
        const isSpotlight = Boolean(project.featured && state.activeTag === "All");
        const chipsHtml = (project.toolsSkills || [])
          .slice(0, isSpotlight ? 5 : 4)
          .map(function (skill) {
            return '<span class="skill-chip">' + escapeHtml(skill) + "</span>";
          })
          .join("");

        const realLinks = renderLinks(project.linksMedia, true);

        return (
          '<article class="project-card' +
          (isSpotlight ? " is-featured" : "") +
          '" data-project-id="' +
          escapeHtml(project.id) +
          '">' +
          renderCover(project) +
          '<div class="card-content">' +
          '<div class="card-top">' +
          '<span class="' +
          statusClass(project.statusType) +
          '">' +
          escapeHtml(project.status) +
          "</span>" +
          '<span class="card-date">' +
          escapeHtml(project.date) +
          "</span>" +
          "</div>" +
          '<h3 class="card-title">' +
          escapeHtml(project.title) +
          "</h3>" +
          '<p class="card-subtitle">' +
          escapeHtml(project.subtitle) +
          "</p>" +
          '<p class="card-summary">' +
          escapeHtml(project.summary) +
          "</p>" +
          '<p class="card-highlight">' +
          escapeHtml(project.highlightMetric) +
          "</p>" +
          '<div class="card-chips-wrap"><div class="skill-chips">' +
          chipsHtml +
          "</div></div>" +
          '<div class="card-footer">' +
          '<div class="card-links">' +
          (realLinks || renderLinks(project.linksMedia, false)) +
          "</div>" +
          '<button type="button" class="card-detail-btn" data-open-project="' +
          escapeHtml(project.id) +
          '">Full Details &rarr;</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCoursework() {
    if (!els.courseworkList || !PORTFOLIO_DATA.coursework) return;

    const completedRows = PORTFOLIO_DATA.coursework.completed
      .map(function (c) {
        return (
          "<tr>" +
          '<td><span class="coursework-code">' +
          escapeHtml(c.code) +
          "</span></td>" +
          "<td>" +
          escapeHtml(c.title) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    const inProgressRows = PORTFOLIO_DATA.coursework.inProgress
      .map(function (c) {
        return (
          "<tr>" +
          '<td><span class="coursework-code">' +
          escapeHtml(c.code) +
          "</span></td>" +
          "<td>" +
          escapeHtml(c.title) +
          "</td>" +
          '<td><span class="coursework-term">' +
          escapeHtml(c.term) +
          "</span></td>" +
          "</tr>"
        );
      })
      .join("");

    els.courseworkList.innerHTML =
      '<article class="coursework-card">' +
      '<div class="coursework-head">' +
      '<span class="coursework-code">Completed (Through Fall 2026)</span>' +
      '<span class="coursework-term">3.7 GPA &middot; Dean\'s List (3/3)</span>' +
      "</div>" +
      "<h3>Core Math, Physics &amp; Mechanical Engineering</h3>" +
      '<table class="data-table">' +
      "<thead><tr><th>Course</th><th>Title</th></tr></thead>" +
      "<tbody>" +
      completedRows +
      "</tbody></table>" +
      "</article>" +
      '<article class="coursework-card">' +
      '<div class="coursework-head">' +
      '<span class="coursework-code">Enrolled</span>' +
      '<span class="coursework-term">Spring 2027</span>' +
      "</div>" +
      "<h3>Upcoming Core Mechanical Coursework</h3>" +
      '<table class="data-table">' +
      "<thead><tr><th>Course</th><th>Title</th><th>Term</th></tr></thead>" +
      "<tbody>" +
      inProgressRows +
      "</tbody></table>" +
      "</article>";
  }

  function renderSkills() {
    if (!els.skillsGrid) return;

    els.skillsGrid.innerHTML = PORTFOLIO_DATA.skillsMatrix
      .map(function (group) {
        const itemsHtml = group.items
          .map(function (item) {
            return "<li>" + escapeHtml(item) + "</li>";
          })
          .join("");
        return (
          '<div class="skill-group">' +
          "<h4>" +
          escapeHtml(group.category) +
          "</h4>" +
          "<ul>" +
          itemsHtml +
          "</ul>" +
          "</div>"
        );
      })
      .join("");
  }

  function openProjectModal(projectId, syncHash) {
    const entry = allEntries().find(function (p) {
      return p.id === projectId;
    });
    if (!entry || !els.modal) return;

    if (syncHash !== false && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#" + encodeURIComponent(entry.id));
    }

    els.modalStatus.innerHTML =
      '<span class="' +
      statusClass(entry.statusType) +
      '">' +
      escapeHtml(entry.status) +
      '</span> <span class="card-date" style="margin-left:8px;">' +
      escapeHtml(entry.date) +
      "</span>";
    els.modalTitle.textContent = entry.title;
    els.modalSubtitle.textContent = entry.subtitle;

    const sections = [];
    const d = entry.details || {};

    if (entry.gallery && entry.gallery.length) {
      const galleryHtml = entry.gallery
        .map(function (img) {
          return (
            '<figure class="modal-figure">' +
            '<a href="' +
            escapeHtml(encodeURI(img.src)) +
            '" target="_blank" rel="noopener noreferrer" title="Open full resolution image in new tab">' +
            '<img src="' +
            escapeHtml(encodeURI(img.src)) +
            '" alt="' +
            escapeHtml(img.caption) +
            '" loading="lazy" />' +
            "</a>" +
            "<figcaption>" +
            escapeHtml(img.caption) +
            "</figcaption>" +
            "</figure>"
          );
        })
        .join("");

      const galleryClass =
        entry.gallery.length === 1
          ? "modal-gallery is-single"
          : entry.gallery.length % 2 === 1
            ? "modal-gallery is-odd"
            : "modal-gallery";

      sections.push(
        '<div class="modal-section">' +
          "<h3>Photos &amp; CAD Visuals (Click any image for full size)</h3>" +
          '<div class="' +
          galleryClass +
          '">' +
          galleryHtml +
          "</div>" +
          "</div>"
      );
    }

    sections.push(
      '<div class="modal-section">' +
        "<h3>Problem &amp; Objective</h3>" +
        "<p>" +
        escapeHtml(entry.problem) +
        "</p>" +
        "</div>"
    );

    if (d.mentorship) {
      sections.push(
        '<div class="modal-section">' +
          "<h3>Context &amp; Mentorship</h3>" +
          "<p>" +
          escapeHtml(d.mentorship) +
          "</p>" +
          "</div>"
      );
    }

    if (d.subProjects && d.subProjects.length) {
      const subHtml = d.subProjects
        .map(function (sp) {
          const pts = sp.points
            .map(function (pt) {
              return "<li>" + escapeHtml(pt) + "</li>";
            })
            .join("");
          return (
            '<div class="modal-subproject">' +
            "<h4>" +
            escapeHtml(sp.name) +
            "</h4>" +
            "<ul>" +
            pts +
            "</ul>" +
            "</div>"
          );
        })
        .join("");

      sections.push(
        '<div class="modal-section"><h3>Key Engineering Work</h3>' +
          subHtml +
          "</div>"
      );
    } else {
      sections.push(
        '<div class="modal-section">' +
          "<h3>What I Built</h3>" +
          "<p>" +
          escapeHtml(entry.whatIBuilt) +
          "</p>" +
          "</div>"
      );
    }

    if (d.metricsTable && d.metricsTable.length) {
      const rows = d.metricsTable
        .map(function (row) {
          return (
            "<tr>" +
            "<td>" +
            escapeHtml(row.metric) +
            "</td>" +
            "<td><strong>" +
            escapeHtml(row.result) +
            "</strong></td>" +
            "<td>" +
            escapeHtml(row.context) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");

      sections.push(
        '<div class="modal-section">' +
          "<h3>Verified Performance Metrics</h3>" +
          '<table class="data-table">' +
          "<thead><tr><th>Metric</th><th>Result</th><th>Benchmark Context</th></tr></thead>" +
          "<tbody>" +
          rows +
          "</tbody></table></div>"
      );
    }

    if (d.designNotes && d.designNotes.length) {
      const notes = d.designNotes
        .map(function (note) {
          return "<li>" + escapeHtml(note) + "</li>";
        })
        .join("");
      sections.push(
        '<div class="modal-section"><h3>Engineering Notes &amp; Highlights</h3><ul>' +
          notes +
          "</ul></div>"
      );
    }

    sections.push(
      '<div class="modal-section">' +
        "<h3>Result &amp; Impact</h3>" +
        "<p>" +
        escapeHtml(entry.resultMetrics) +
        "</p>" +
        "</div>"
    );

    const chipsHtml = (entry.toolsSkills || [])
      .map(function (s) {
        return '<span class="skill-chip">' + escapeHtml(s) + "</span>";
      })
      .join("");
    sections.push(
      '<div class="modal-section">' +
        "<h3>Tools &amp; Skills</h3>" +
        '<div class="skill-chips">' +
        chipsHtml +
        "</div>" +
        "</div>"
    );

    const realLinksHtml = renderLinks(entry.linksMedia, true);
    if (realLinksHtml) {
      sections.push(
        '<div class="modal-section">' +
          "<h3>Links &amp; Reports</h3>" +
          '<div class="card-links">' +
          realLinksHtml +
          "</div>" +
          "</div>"
      );
    }

    els.modalBody.innerHTML = sections.join("");

    if (typeof els.modal.showModal === "function") {
      if (!els.modal.open) els.modal.showModal();
    } else {
      els.modal.setAttribute("open", "");
    }
  }

  function clearProjectHash() {
    if (!window.history || !window.history.replaceState) return;
    const currentHash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    const isProjectHash = allEntries().some(function (p) {
      return p.id === currentHash;
    });
    if (isProjectHash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function closeModal() {
    if (!els.modal) return;
    if (typeof els.modal.close === "function") {
      if (els.modal.open) els.modal.close();
    } else {
      els.modal.removeAttribute("open");
    }
    clearProjectHash();
  }

  function checkHashOpen() {
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!hashId) return;
    const match = allEntries().find(function (p) {
      return p.id === hashId;
    });
    if (match) {
      openProjectModal(match.id, false);
    }
  }

  function bindEvents() {
    if (els.filterButtons) {
      els.filterButtons.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-tag]");
        if (!btn) return;
        state.activeTag = btn.getAttribute("data-tag");
        renderFilters();
        renderProjects();
      });
    }

    document.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-open-project]");
      if (!btn) return;
      openProjectModal(btn.getAttribute("data-open-project"), true);
    });

    if (els.modalClose) {
      els.modalClose.addEventListener("click", closeModal);
    }

    if (els.modal) {
      els.modal.addEventListener("click", function (e) {
        if (e.target === els.modal) {
          closeModal();
        }
      });
      els.modal.addEventListener("cancel", function () {
        clearProjectHash();
      });
    }

    window.addEventListener("hashchange", checkHashOpen);
  }

  renderExperience();
  renderFilters();
  renderProjects();
  renderCoursework();
  renderSkills();
  bindEvents();
  checkHashOpen();
})();
