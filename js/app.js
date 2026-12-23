(function () {
  "use strict";

  const state = {
    activeTag: "All",
    activeSeasonId:
      (PORTFOLIO_DATA.roboticsShowcase && PORTFOLIO_DATA.roboticsShowcase.defaultSeasonId) ||
      "ftc-2024-25"
  };

  const els = {
    aboutStats: document.getElementById("about-stats"),
    roboticsShowcase: document.getElementById("robotics-showcase"),
    experienceList: document.getElementById("experience-list"),
    filterButtons: document.getElementById("filter-buttons"),
    projectCount: document.getElementById("project-count"),
    projectsGrid: document.getElementById("projects-grid"),
    courseworkProjects: document.getElementById("coursework-projects"),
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
    const entries = [];
    if (PORTFOLIO_DATA.roboticsShowcase) {
      entries.push(PORTFOLIO_DATA.roboticsShowcase);
    }
    return entries.concat(PORTFOLIO_DATA.experience || [], PORTFOLIO_DATA.projects || []);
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

  function renderAboutStats() {
    if (!els.aboutStats || !PORTFOLIO_DATA.aboutStats) return;

    els.aboutStats.innerHTML = PORTFOLIO_DATA.aboutStats
      .map(function (stat) {
        return (
          '<article class="about-stat-card">' +
          '<p class="about-stat-value">' +
          escapeHtml(stat.value) +
          "</p>" +
          '<p class="about-stat-label">' +
          escapeHtml(stat.label) +
          "</p>" +
          '<p class="about-stat-detail">' +
          escapeHtml(stat.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderRoboticsShowcase() {
    const showcase = PORTFOLIO_DATA.roboticsShowcase;
    if (!els.roboticsShowcase || !showcase) return;

    const seasons = showcase.seasons || [];
    const activeSeason =
      seasons.find(function (s) {
        return s.id === state.activeSeasonId;
      }) || seasons[seasons.length - 1];

    const quickLinks = (showcase.linksMedia || [])
      .filter(function (item) {
        return item.type === "link" && item.url;
      })
      .slice(0, 2);

    const heroBadge =
      showcase.gallery && showcase.gallery.length > 1
        ? '<span class="card-media-badge">' + showcase.gallery.length + " photos</span>"
        : "";

    const heroHtml =
      '<article class="robotics-hero-card" data-project-id="' +
      escapeHtml(showcase.id) +
      '">' +
      '<button type="button" class="card-media-btn robotics-hero-media" data-open-project="' +
      escapeHtml(showcase.id) +
      '" aria-label="Open full photo gallery and 6-year breakdown for FIRST Robotics">' +
      '<img class="card-media-img" src="' +
      escapeHtml(encodeURI(showcase.heroImage)) +
      '" alt="' +
      escapeHtml(showcase.heroAlt || showcase.title) +
      '" loading="lazy" />' +
      heroBadge +
      "</button>" +
      '<div class="robotics-hero-body">' +
      '<div class="card-top">' +
      '<span class="' +
      statusClass(showcase.statusType) +
      '">' +
      escapeHtml(showcase.status) +
      "</span>" +
      '<span class="card-date">' +
      escapeHtml(showcase.date) +
      "</span>" +
      "</div>" +
      '<h3 class="card-title">' +
      escapeHtml(showcase.title) +
      "</h3>" +
      '<p class="card-subtitle">' +
      escapeHtml(showcase.subtitle) +
      "</p>" +
      '<p class="card-summary">' +
      escapeHtml(showcase.summary) +
      "</p>" +
      '<p class="card-highlight">' +
      escapeHtml(showcase.highlightMetric) +
      "</p>" +
      '<p class="fll-note">' +
      escapeHtml(showcase.fllNote) +
      "</p>" +
      '<div class="card-footer">' +
      '<div class="card-links">' +
      renderLinks(quickLinks, true) +
      "</div>" +
      '<button type="button" class="card-detail-btn" data-open-project="' +
      escapeHtml(showcase.id) +
      '">Full 6-Year Breakdown &amp; Gallery &rarr;</button>' +
      "</div>" +
      "</div>" +
      "</article>";

    const tabsHtml = seasons
      .map(function (season) {
        const isActive = activeSeason && season.id === activeSeason.id;
        return (
          '<button type="button" class="season-tab' +
          (isActive ? " is-active" : "") +
          '" role="tab" id="tab-' +
          escapeHtml(season.id) +
          '" aria-selected="' +
          (isActive ? "true" : "false") +
          '" aria-controls="season-detail-panel" data-season-id="' +
          escapeHtml(season.id) +
          '">' +
          '<span class="season-tab-year">' +
          escapeHtml(season.year) +
          "</span>" +
          '<span class="season-tab-game">' +
          escapeHtml(season.game) +
          "</span>" +
          '<span class="season-tab-role">' +
          escapeHtml(season.role) +
          "</span>" +
          '<span class="season-tab-metric">' +
          escapeHtml(season.shortMetric) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    let detailHtml = "";
    if (activeSeason) {
      const highlightsHtml = (activeSeason.highlights || [])
        .map(function (point) {
          return "<li>" + escapeHtml(point) + "</li>";
        })
        .join("");

      const chipsHtml = (activeSeason.skills || [])
        .map(function (skill) {
          return '<span class="skill-chip">' + escapeHtml(skill) + "</span>";
        })
        .join("");

      const hasCad = Boolean(activeSeason.cadImage);
      const primaryBadge = hasCad
        ? "Competition Robot &middot; Full size &nearr;"
        : "Full size &nearr;";

      const cadLinkHtml = hasCad
        ? '<a class="season-photo-link is-cad" href="' +
          escapeHtml(encodeURI(activeSeason.cadImage)) +
          '" target="_blank" rel="noopener noreferrer" title="Open full-resolution Onshape CAD assembly in new tab">' +
          '<img class="season-photo-img fit-contain" src="' +
          escapeHtml(encodeURI(activeSeason.cadImage)) +
          '" alt="' +
          escapeHtml(activeSeason.cadAlt || activeSeason.game + " Onshape CAD assembly") +
          '" loading="lazy" />' +
          '<span class="card-media-badge">Onshape CAD &middot; Full size &nearr;</span>' +
          "</a>"
        : "";

      detailHtml =
        '<div id="season-detail-panel" class="season-detail-panel" role="tabpanel" aria-labelledby="tab-' +
        escapeHtml(activeSeason.id) +
        '">' +
        '<div class="season-detail-media' +
        (hasCad ? " has-secondary" : "") +
        '">' +
        '<a class="season-photo-link" href="' +
        escapeHtml(encodeURI(activeSeason.image)) +
        '" target="_blank" rel="noopener noreferrer" title="Open full-resolution photo in new tab">' +
        '<img class="season-photo-img' +
        (activeSeason.imageFit === "contain" ? " fit-contain" : "") +
        '" src="' +
        escapeHtml(encodeURI(activeSeason.image)) +
        '" alt="' +
        escapeHtml(activeSeason.imageAlt || activeSeason.game) +
        '" loading="lazy" />' +
        '<span class="card-media-badge">' +
        primaryBadge +
        "</span>" +
        "</a>" +
        cadLinkHtml +
        "</div>" +
        '<div class="season-detail-body">' +
        '<div class="card-top">' +
        '<span class="status-badge status-completed">' +
        escapeHtml(activeSeason.badge) +
        "</span>" +
        '<span class="card-date">' +
        escapeHtml(activeSeason.year) +
        "</span>" +
        "</div>" +
        '<h4 class="season-detail-title">' +
        escapeHtml(activeSeason.year + " · " + activeSeason.game) +
        "</h4>" +
        '<p class="season-detail-role">Role: ' +
        escapeHtml(activeSeason.role) +
        "</p>" +
        '<p class="card-summary">' +
        escapeHtml(activeSeason.summary) +
        "</p>" +
        '<ul class="season-highlights">' +
        highlightsHtml +
        "</ul>" +
        '<div class="card-chips-wrap"><div class="skill-chips">' +
        chipsHtml +
        "</div></div>" +
        '<div class="card-footer">' +
        '<div class="card-links">' +
        '<a href="' +
        escapeHtml(encodeURI(activeSeason.pdfUrl)) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(activeSeason.pdfLabel) +
        " &rarr;</a>" +
        "</div>" +
        '<button type="button" class="card-detail-btn" data-open-project="' +
        escapeHtml(showcase.id) +
        '">All 4 Seasons &amp; Photos &rarr;</button>' +
        "</div>" +
        "</div>" +
        "</div>";
    }

    els.roboticsShowcase.innerHTML =
      heroHtml +
      '<div class="season-timeline-wrap">' +
      '<p class="timeline-label">FTC Team 19168 Season Evolution &mdash; Click any season to inspect</p>' +
      '<div class="season-timeline" role="tablist" aria-label="FTC Team 19168 seasons">' +
      tabsHtml +
      "</div>" +
      detailHtml +
      "</div>";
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

  function renderProjectCard(project, isSpotlight) {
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
  }

  function renderCompactCard(project) {
    const chipsHtml = (project.toolsSkills || [])
      .slice(0, 3)
      .map(function (skill) {
        return '<span class="skill-chip">' + escapeHtml(skill) + "</span>";
      })
      .join("");

    const realLinks = renderLinks(project.linksMedia, true);

    return (
      '<article class="compact-card" data-project-id="' +
      escapeHtml(project.id) +
      '">' +
      renderCover(project) +
      '<div class="compact-card-body">' +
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
      '<h3 class="compact-card-title">' +
      escapeHtml(project.title) +
      "</h3>" +
      '<p class="compact-card-highlight">' +
      escapeHtml(project.highlightMetric) +
      "</p>" +
      '<div class="compact-chips-wrap"><div class="skill-chips">' +
      chipsHtml +
      "</div></div>" +
      '<div class="card-footer">' +
      '<div class="card-links">' +
      realLinks +
      "</div>" +
      '<button type="button" class="card-detail-btn" data-open-project="' +
      escapeHtml(project.id) +
      '">Full Details &rarr;</button>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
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

    if (state.activeTag === "All") {
      const primary = filtered.filter(function (project) {
        return project.tier !== "compact";
      });
      const compact = filtered.filter(function (project) {
        return project.tier === "compact";
      });

      els.projectsGrid.innerHTML = primary
        .map(function (project) {
          return renderProjectCard(project, project.tier === "spotlight" || Boolean(project.featured));
        })
        .join("");

      if (els.courseworkProjects) {
        if (compact.length) {
          els.courseworkProjects.hidden = false;
          els.courseworkProjects.innerHTML =
            '<div class="tier-header">' +
            '<p class="tier-kicker">Coursework &amp; Competition Wins</p>' +
            '<span class="tier-rule" aria-hidden="true"></span>' +
            "</div>" +
            '<div class="compact-projects-grid">' +
            compact.map(renderCompactCard).join("") +
            "</div>";
        } else {
          els.courseworkProjects.hidden = true;
          els.courseworkProjects.innerHTML = "";
        }
      }
      return;
    }

    els.projectsGrid.innerHTML = filtered
      .map(function (project) {
        return renderProjectCard(project, false);
      })
      .join("");

    if (els.courseworkProjects) {
      els.courseworkProjects.hidden = true;
      els.courseworkProjects.innerHTML = "";
    }
  }

  function renderCoursework() {
    if (!els.courseworkList || !PORTFOLIO_DATA.coursework) return;

    const completedPills = PORTFOLIO_DATA.coursework.completed
      .map(function (c) {
        return (
          '<span class="course-pill">' +
          '<span class="course-pill-code">' +
          escapeHtml(c.code) +
          "</span> " +
          escapeHtml(c.title) +
          "</span>"
        );
      })
      .join("");

    const inProgressPills = PORTFOLIO_DATA.coursework.inProgress
      .map(function (c) {
        return (
          '<span class="course-pill is-upcoming">' +
          '<span class="course-pill-code">' +
          escapeHtml(c.code) +
          "</span> " +
          escapeHtml(c.title) +
          "</span>"
        );
      })
      .join("");

    els.courseworkList.innerHTML =
      '<article class="education-card">' +
      '<div class="edu-header">' +
      "<div>" +
      '<p class="edu-school">Benedictine College &middot; Atchison, KS</p>' +
      '<h3 class="edu-degree">B.S. Mechanical Engineering</h3>' +
      '<p class="edu-grad">Expected Graduation: May 2029</p>' +
      "</div>" +
      '<div class="edu-stat-badge">' +
      '<span class="edu-gpa">3.7</span>' +
      '<span class="edu-gpa-label">GPA &middot; Dean\'s List</span>' +
      "</div>" +
      "</div>" +
      '<div class="edu-groups-grid">' +
      '<div class="edu-group">' +
      "<h4>Completed Core Coursework</h4>" +
      '<div class="course-pills">' +
      completedPills +
      "</div>" +
      "</div>" +
      '<div class="edu-group">' +
      "<h4>Spring 2027 Enrolled</h4>" +
      '<div class="course-pills">' +
      inProgressPills +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>";
  }

  function renderSkills() {
    if (!els.skillsGrid) return;

    els.skillsGrid.innerHTML = PORTFOLIO_DATA.skillsMatrix
      .map(function (card, idx) {
        const groupsHtml = (card.groups || [])
          .map(function (grp) {
            const pills = grp.chips
              .map(function (chip) {
                return '<span class="cap-chip">' + escapeHtml(chip) + "</span>";
              })
              .join("");
            return (
              '<div class="cap-subgroup">' +
              '<span class="cap-sublabel">' +
              escapeHtml(grp.label) +
              "</span>" +
              '<div class="cap-chips">' +
              pills +
              "</div>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<article class="cap-card">' +
          '<div class="cap-card-head">' +
          '<span class="cap-index">0' +
          (idx + 1) +
          "</span>" +
          "<div>" +
          "<h3>" +
          escapeHtml(card.category) +
          "</h3>" +
          '<p class="cap-lead">' +
          escapeHtml(card.lead) +
          "</p>" +
          "</div>" +
          "</div>" +
          '<div class="cap-groups">' +
          groupsHtml +
          "</div>" +
          "</article>"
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
    } else if (d.designNotes && d.designNotes.length) {
      const notes = d.designNotes
        .map(function (note) {
          return "<li>" + escapeHtml(note) + "</li>";
        })
        .join("");
      sections.push(
        '<div class="modal-section"><h3>What I Built &amp; Engineering Highlights</h3><ul>' +
          notes +
          "</ul></div>"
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
    if (els.roboticsShowcase) {
      els.roboticsShowcase.addEventListener("click", function (e) {
        const tab = e.target.closest("[data-season-id]");
        if (!tab) return;
        const seasonId = tab.getAttribute("data-season-id");
        if (seasonId === state.activeSeasonId) return;
        state.activeSeasonId = seasonId;
        renderRoboticsShowcase();
        const nextTab = els.roboticsShowcase.querySelector(
          '[data-season-id="' + seasonId + '"]'
        );
        if (nextTab) nextTab.focus();
      });
    }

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

  renderAboutStats();
  renderRoboticsShowcase();
  renderExperience();
  renderFilters();
  renderProjects();
  renderCoursework();
  renderSkills();
  bindEvents();
  checkHashOpen();
})();
