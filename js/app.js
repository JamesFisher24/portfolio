(function () {
  "use strict";

  const state = {
    activeTag: "All"
  };

  const els = {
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTbd(text) {
    const safe = escapeHtml(text);
    return safe.replace(/\[TBD:[^\]]+\]/g, function (match) {
      return '<span class="tbd-inline">' + match + "</span>";
    });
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

  function renderLinks(linksMedia) {
    return linksMedia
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
        return '<span class="tbd-pill">' + escapeHtml(item.label) + "</span>";
      })
      .join("");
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
        (state.activeTag === "All" ? " entries" : " entries for " + state.activeTag);
    }

    els.projectsGrid.innerHTML = filtered
      .map(function (project) {
        const skillsHtml = project.toolsSkills
          .map(function (skill) {
            return '<span class="skill-chip">' + formatTbd(skill) + "</span>";
          })
          .join("");

        const tagsHtml = project.tags
          .map(function (tag) {
            return '<span class="tag-mini">' + escapeHtml(tag) + "</span>";
          })
          .join("");

        const coverHtml = project.coverImage
          ? '<button type="button" class="card-media-btn" data-open-project="' +
            escapeHtml(project.id) +
            '" aria-label="View full details and photos for ' +
            escapeHtml(project.title) +
            '">' +
            '<img class="card-media-img" src="' +
            escapeHtml(encodeURI(project.coverImage)) +
            '" alt="' +
            escapeHtml(project.coverAlt || project.title) +
            '" loading="lazy" />' +
            (project.gallery && project.gallery.length > 1
              ? '<span class="card-media-badge">' +
                project.gallery.length +
                " photos</span>"
              : "") +
            "</button>"
          : "";

        return (
          '<article class="project-card" data-project-id="' +
          escapeHtml(project.id) +
          '">' +
          coverHtml +
          '<div class="card-top">' +
          '<span class="' +
          statusClass(project.statusType) +
          '">' +
          escapeHtml(project.status) +
          "</span>" +
          '<span class="card-date">' +
          formatTbd(project.date) +
          "</span>" +
          "</div>" +
          '<h3 class="card-title">' +
          escapeHtml(project.title) +
          "</h3>" +
          '<p class="card-subtitle">' +
          escapeHtml(project.subtitle) +
          "</p>" +
          '<div class="card-schema">' +
          '<div class="schema-row">' +
          '<span class="schema-label">Problem</span>' +
          '<div class="schema-value">' +
          formatTbd(project.problem) +
          "</div>" +
          "</div>" +
          '<div class="schema-row">' +
          '<span class="schema-label">What I Built</span>' +
          '<div class="schema-value">' +
          formatTbd(project.whatIBuilt) +
          "</div>" +
          "</div>" +
          '<div class="schema-row">' +
          '<span class="schema-label">Tools / Skills</span>' +
          '<div class="schema-value"><div class="skill-chips">' +
          skillsHtml +
          "</div></div>" +
          "</div>" +
          '<div class="schema-row">' +
          '<span class="schema-label">Result / Metrics</span>' +
          '<div class="schema-value">' +
          formatTbd(project.resultMetrics) +
          "</div>" +
          "</div>" +
          '<div class="schema-row">' +
          '<span class="schema-label">Links / Media</span>' +
          '<div class="schema-value"><div class="card-links">' +
          renderLinks(project.linksMedia) +
          "</div></div>" +
          "</div>" +
          "</div>" +
          '<div class="card-footer">' +
          '<div class="tag-row">' +
          tagsHtml +
          "</div>" +
          '<button type="button" class="card-detail-btn" data-open-project="' +
          escapeHtml(project.id) +
          '">Full Details &rarr;</button>' +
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
          "<td><strong>" +
          escapeHtml(c.grade) +
          "</strong></td>" +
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
      '<span class="coursework-term">3.69 GPA &middot; Dean\'s List (3/3)</span>' +
      "</div>" +
      "<h3>Core Math, Physics &amp; Mechanical Engineering</h3>" +
      '<table class="data-table">' +
      "<thead><tr><th>Course</th><th>Title</th><th>Grade</th></tr></thead>" +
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
            return "<li>" + formatTbd(item) + "</li>";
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

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project || !els.modal) return;

    els.modalStatus.innerHTML =
      '<span class="' +
      statusClass(project.statusType) +
      '">' +
      escapeHtml(project.status) +
      '</span> <span class="card-date" style="margin-left:8px;">' +
      formatTbd(project.date) +
      "</span>";
    els.modalTitle.textContent = project.title;
    els.modalSubtitle.textContent = project.subtitle;

    const sections = [];
    const d = project.details || {};

    if (d.disclaimer) {
      sections.push(
        '<div class="disclaimer-callout">' + escapeHtml(d.disclaimer) + "</div>"
      );
    }

    if (project.gallery && project.gallery.length) {
      const galleryHtml = project.gallery
        .map(function (img) {
          return (
            '<figure class="modal-figure">' +
            '<a href="' +
            escapeHtml(encodeURI(img.src)) +
            '" target="_blank" rel="noopener noreferrer" title="Open full image in new tab">' +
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

      sections.push(
        '<div class="modal-section">' +
          "<h3>Photos &amp; CAD Visuals</h3>" +
          '<div class="modal-gallery' +
          (project.gallery.length === 1 ? " is-single" : "") +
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
        formatTbd(project.problem) +
        "</p>" +
        "</div>"
    );

    if (d.mentorship) {
      sections.push(
        '<div class="modal-section">' +
          "<h3>Mentorship</h3>" +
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
        '<div class="modal-section"><h3>Engineering Projects</h3>' +
          subHtml +
          "</div>"
      );
    } else {
      sections.push(
        '<div class="modal-section">' +
          "<h3>What I Built</h3>" +
          "<p>" +
          formatTbd(project.whatIBuilt) +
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
        '<div class="modal-section"><h3>Design &amp; Construction</h3><ul>' +
          notes +
          "</ul></div>"
      );
    }

    if (d.failureAnalysis && d.failureAnalysis.length) {
      const items = d.failureAnalysis
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");
      sections.push(
        '<div class="modal-section">' +
          "<h3>Failure Analysis &amp; Takeaways</h3>" +
          '<div class="failure-callout"><ul>' +
          items +
          "</ul></div></div>"
      );
    }

    if (d.technicalCoverage && d.technicalCoverage.length) {
      const items = d.technicalCoverage
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");
      sections.push(
        '<div class="modal-section"><h3>Key Technical Coverage</h3><ul>' +
          items +
          "</ul></div>"
      );
    }

    if (d.roadmapTable && d.roadmapTable.length) {
      const rows = d.roadmapTable
        .map(function (row) {
          return (
            "<tr>" +
            "<td><strong>" +
            escapeHtml(row.phase) +
            "</strong></td>" +
            "<td>" +
            escapeHtml(row.stage) +
            "</td>" +
            "<td>" +
            escapeHtml(row.output) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
      sections.push(
        '<div class="modal-section">' +
          "<h3>Planned 5-Phase Toolchain</h3>" +
          '<table class="data-table">' +
          "<thead><tr><th>Phase</th><th>Stage</th><th>Planned Toolchain &amp; Output</th></tr></thead>" +
          "<tbody>" +
          rows +
          "</tbody></table></div>"
      );
    }

    if (d.tbdChecklist && d.tbdChecklist.length) {
      const items = d.tbdChecklist
        .map(function (item) {
          return "<li>" + formatTbd(item) + "</li>";
        })
        .join("");
      sections.push(
        '<div class="modal-section"><h3>Open Specifications to Add</h3><ul>' +
          items +
          "</ul></div>"
      );
    }

    sections.push(
      '<div class="modal-section">' +
        "<h3>Links &amp; Media</h3>" +
        '<div class="card-links" style="margin-bottom:12px;">' +
        renderLinks(project.linksMedia) +
        "</div>" +
        (d.mediaPlaceholder
          ? '<div class="media-placeholder">' +
            escapeHtml(d.mediaPlaceholder) +
            "</div>"
          : "") +
        "</div>"
    );

    els.modalBody.innerHTML = sections.join("");

    if (typeof els.modal.showModal === "function") {
      els.modal.showModal();
    } else {
      els.modal.setAttribute("open", "");
    }
  }

  function closeModal() {
    if (!els.modal) return;
    if (typeof els.modal.close === "function") {
      els.modal.close();
    } else {
      els.modal.removeAttribute("open");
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

    if (els.projectsGrid) {
      els.projectsGrid.addEventListener("click", function (e) {
        const btn = e.target.closest("[data-open-project]");
        if (!btn) return;
        openProjectModal(btn.getAttribute("data-open-project"));
      });
    }

    if (els.modalClose) {
      els.modalClose.addEventListener("click", closeModal);
    }

    if (els.modal) {
      els.modal.addEventListener("click", function (e) {
        if (e.target === els.modal) {
          closeModal();
        }
      });
    }
  }

  renderFilters();
  renderProjects();
  renderCoursework();
  renderSkills();
  bindEvents();
})();
