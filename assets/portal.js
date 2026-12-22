(function () {
  'use strict';

  var DATA = window.PORTAL_DATA;
  var SCHEDULE = window.PORTAL_SCHEDULE || null;
  if (!DATA || !Array.isArray(DATA.days)) {
    var root = document.getElementById('mainContent');
    if (root) {
      root.textContent = 'Portal data could not be loaded. Please run python3 scripts/build_student_portal.py.';
    }
    return;
  }

  var STORAGE_KEY = 'vibe_portal_completed_days_v1';
  var state = {
    phase: 'all',
    query: '',
    currentSlug: null,
    lockedSlug: null,
    activeDoc: 'startHere',
    completed: loadCompleted(),
    previewText: '',
    lastUnlockSig: '',
  };

  // Element references
  var el = {
    homeView: document.getElementById('homeView'),
    dayView: document.getElementById('dayView'),
    lockedView: document.getElementById('lockedView'),
    lockedHeroImg: document.getElementById('lockedHeroImg'),
    lockedRibbon: document.getElementById('lockedRibbon'),
    lockedNumBadge: document.getElementById('lockedNumBadge'),
    lockedPhaseBadge: document.getElementById('lockedPhaseBadge'),
    lockedTitle: document.getElementById('lockedTitle'),
    lockedSubtitle: document.getElementById('lockedSubtitle'),
    lockedUnlockAt: document.getElementById('lockedUnlockAt'),
    lockedCountdown: document.getElementById('lockedCountdown'),
    lockedLatestOpenBtn: document.getElementById('lockedLatestOpenBtn'),
    phaseTabs: document.getElementById('phaseTabs'),
    searchInput: document.getElementById('searchInput'),
    resultCount: document.getElementById('resultCount'),
    daysGrid: document.getElementById('daysGrid'),
    emptyState: document.getElementById('emptyState'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    progressPill: document.getElementById('progressPill'),
    progressText: document.getElementById('progressText'),
    heroProgressCount: document.getElementById('heroProgressCount'),
    heroProgressBarWrap: document.getElementById('heroProgressBarWrap'),
    heroProgressFill: document.getElementById('heroProgressFill'),
    heroProgressNote: document.getElementById('heroProgressNote'),
    printBtn: document.getElementById('printBtn'),
    prevDayBtn: document.getElementById('prevDayBtn'),
    nextDayBtn: document.getElementById('nextDayBtn'),
    dayCompleteToggle: document.getElementById('dayCompleteToggle'),
    dayHeroImg: document.getElementById('dayHeroImg'),
    dayNumBadge: document.getElementById('dayNumBadge'),
    dayPhaseBadge: document.getElementById('dayPhaseBadge'),
    dayTitle: document.getElementById('dayTitle'),
    daySubtitle: document.getElementById('daySubtitle'),
    dayAnalogy: document.getElementById('dayAnalogy'),
    downloadZipBtn: document.getElementById('downloadZipBtn'),
    openFullHubHeroBtn: document.getElementById('openFullHubHeroBtn'),
    launcherGrid: document.getElementById('launcherGrid'),
    docTabs: Array.prototype.slice.call(document.querySelectorAll('.doc-tab')),
    docPanel: document.getElementById('docPanel'),
    docContent: document.getElementById('docContent'),
    filesGrid: document.getElementById('filesGrid'),
    filesEmpty: document.getElementById('filesEmpty'),
    dayTakeHomePrep: document.getElementById('dayTakeHomePrep'),
    footerMeta: document.getElementById('footerMeta'),
    dialog: document.getElementById('filePreviewDialog'),
    previewDialogTitle: document.getElementById('previewDialogTitle'),
    previewDialogMeta: document.getElementById('previewDialogMeta'),
    previewDialogCode: document.getElementById('previewDialogCode'),
    previewCopyBtn: document.getElementById('previewCopyBtn'),
    previewDownloadBtn: document.getElementById('previewDownloadBtn'),
    previewCloseBtn: document.getElementById('previewCloseBtn'),
    toast: document.getElementById('toast'),
  };

  var toastTimer = null;

  function loadCompleted() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveCompleted() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
    } catch (_err) {
      // Ignore storage quota or private-mode failures cleanly.
    }
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.hidden = true;
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg || 'Copied to clipboard');
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
      return;
    }
    fallbackCopy(text, successMsg);
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard');
    } catch (_err) {
      showToast('Select text manually to copy');
    }
    document.body.removeChild(ta);
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function isSafeHref(url) {
    if (!url) return false;
    var trimmed = url.trim();
    return (
      trimmed.indexOf('https://') === 0 ||
      trimmed.indexOf('http://') === 0 ||
      trimmed.indexOf('./') === 0 ||
      trimmed.indexOf('#') === 0
    );
  }

  function parseScheduleDate(val) {
    if (typeof val !== 'string') return NaN;
    var trimmed = val.trim();
    if (!trimmed) return NaN;
    return Date.parse(trimmed);
  }

  function getLockInfo(day, nowMs) {
    if (day && day.lockedInBuild === true) {
      return { locked: true, unlockAtMs: null, reason: 'build' };
    }
    if (!SCHEDULE || !SCHEDULE.enabled) {
      return { locked: false, unlockAtMs: null, reason: null };
    }
    var daysMap = SCHEDULE.days && typeof SCHEDULE.days === 'object' ? SCHEDULE.days : {};
    var mode = SCHEDULE.mode === 'past_and_next' ? 'past_and_next' : 'unlock_at';

    if (mode === 'past_and_next') {
      var nextIdx = -1;
      var targetIdx = -1;
      for (var i = 0; i < DATA.days.length; i++) {
        var d = DATA.days[i];
        if (d.slug === day.slug) targetIdx = i;
        var entry = Object.prototype.hasOwnProperty.call(daysMap, d.slug) ? daysMap[d.slug] : null;
        if (entry === null || entry === undefined || entry === 'locked') {
          continue;
        }
        var parsedMs = parseScheduleDate(entry);
        if (!Number.isNaN(parsedMs) && parsedMs > nowMs && nextIdx === -1) {
          nextIdx = i;
        }
      }

      var targetVal = Object.prototype.hasOwnProperty.call(daysMap, day.slug) ? daysMap[day.slug] : null;
      if (targetVal === 'locked') {
        return { locked: true, unlockAtMs: null, reason: 'schedule' };
      }
      if (targetVal !== null && targetVal !== undefined && Number.isNaN(parseScheduleDate(targetVal))) {
        return { locked: true, unlockAtMs: null, reason: 'invalid' };
      }
      if (nextIdx !== -1 && targetIdx > nextIdx) {
        var prevDay = DATA.days[targetIdx - 1];
        var prevVal = prevDay && Object.prototype.hasOwnProperty.call(daysMap, prevDay.slug) ? daysMap[prevDay.slug] : null;
        var prevMs = parseScheduleDate(prevVal);
        return {
          locked: true,
          unlockAtMs: Number.isNaN(prevMs) ? null : prevMs,
          reason: 'schedule',
        };
      }
      return { locked: false, unlockAtMs: null, reason: null };
    }

    // Default: "unlock_at"
    var val = Object.prototype.hasOwnProperty.call(daysMap, day.slug) ? daysMap[day.slug] : null;
    if (val === null || val === undefined) {
      return { locked: false, unlockAtMs: null, reason: null };
    }
    if (val === 'locked') {
      return { locked: true, unlockAtMs: null, reason: 'schedule' };
    }
    var ms = parseScheduleDate(val);
    if (Number.isNaN(ms)) {
      return { locked: true, unlockAtMs: null, reason: 'invalid' };
    }
    if (nowMs < ms) {
      return { locked: true, unlockAtMs: ms, reason: 'schedule' };
    }
    return { locked: false, unlockAtMs: null, reason: null };
  }

  function getUnlockSignature(nowMs) {
    var parts = [];
    for (var i = 0; i < DATA.days.length; i++) {
      var info = getLockInfo(DATA.days[i], nowMs);
      parts.push(info.locked ? '0' : '1');
    }
    return parts.join('');
  }

  function countUnlocked(nowMs) {
    var n = 0;
    for (var i = 0; i < DATA.days.length; i++) {
      if (!getLockInfo(DATA.days[i], nowMs).locked) n += 1;
    }
    return n;
  }

  function findLatestUnlockedDay(nowMs) {
    var latest = null;
    for (var i = 0; i < DATA.days.length; i++) {
      if (!getLockInfo(DATA.days[i], nowMs).locked) {
        latest = DATA.days[i];
      }
    }
    return latest;
  }

  function formatUnlockDate(ms) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return '';
    try {
      return new Intl.DateTimeFormat(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(ms));
    } catch (_err) {
      return new Date(ms).toLocaleString();
    }
  }

  function formatUnlockShort(ms) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return '🔒 Locked';
    try {
      return '🔒 Opens ' + new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
      }).format(new Date(ms));
    } catch (_err) {
      return '🔒 Locked';
    }
  }

  function formatCountdown(ms, nowMs) {
    if (typeof ms !== 'number' || Number.isNaN(ms)) return '';
    var diff = ms - nowMs;
    if (diff <= 0) return 'Unlocking now…';
    var totalMin = Math.ceil(diff / 60000);
    var days = Math.floor(totalMin / 1440);
    var hours = Math.floor((totalMin % 1440) / 60);
    var mins = totalMin % 60;
    var parts = [];
    if (days > 0) parts.push(days + (days === 1 ? ' day' : ' days'));
    if (hours > 0) parts.push(hours + (hours === 1 ? ' hr' : ' hrs'));
    if (days === 0 && mins > 0) parts.push(mins + ' min');
    return 'Unlocks in ' + (parts.length ? parts.join(', ') : 'less than 1 min');
  }

  function countCompleted() {
    var n = 0;
    for (var i = 0; i < DATA.days.length; i++) {
      if (state.completed[DATA.days[i].slug]) n += 1;
    }
    return n;
  }

  function updateProgressUI() {
    var nowMs = Date.now();
    var total = DATA.days.length;
    var unlockedCount = countUnlocked(nowMs);
    var done = countCompleted();
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;

    el.progressText.textContent = done + ' / ' + total + ' Completed';
    el.heroProgressCount.textContent = done + ' / ' + total;
    el.heroProgressFill.style.width = pct + '%';
    el.heroProgressBarWrap.setAttribute('aria-valuenow', String(done));
    el.heroProgressBarWrap.setAttribute('aria-valuemax', String(total));

    var lockSuffix = unlockedCount < total ? ' (' + unlockedCount + ' of ' + total + ' days currently open)' : '';
    if (done === 0) {
      el.heroProgressNote.textContent =
        'Tick off each day as you finish class. Saved automatically in this browser.' + lockSuffix;
    } else if (done < total) {
      el.heroProgressNote.textContent =
        pct + '% complete! ' + (total - done) + ' lesson(s) left' + lockSuffix + '.';
    } else {
      el.heroProgressNote.textContent = 'All 15 sessions completed! Congratulations on finishing the course.';
    }

    if (state.currentSlug) {
      var isDone = !!state.completed[state.currentSlug];
      el.dayCompleteToggle.setAttribute('aria-pressed', String(isDone));
      el.dayCompleteToggle.textContent = isDone ? '✓ Completed' : 'Mark Completed';
    }
  }

  function toggleDayCompleted(slug) {
    var day = findDay(slug);
    if (!day || getLockInfo(day, Date.now()).locked) {
      showToast('This lesson is locked until its release time.');
      return;
    }
    if (state.completed[slug]) {
      delete state.completed[slug];
      showToast('Marked as not completed');
    } else {
      state.completed[slug] = true;
      showToast('Nice work! Marked completed');
    }
    saveCompleted();
    updateProgressUI();
    renderGrid();
  }

  function renderPhaseTabs() {
    clearNode(el.phaseTabs);
    var options = [{ id: 'all', label: 'All ' + DATA.days.length + ' Days' }];
    for (var i = 0; i < DATA.phases.length; i++) {
      var p = DATA.phases[i];
      var shortName = p.label.replace(' · ', ': ') + ' (' + p.range.replace('Days ', '') + ')';
      options.push({ id: String(p.id), label: shortName });
    }

    options.forEach(function (opt) {
      var btn = makeEl('button', 'phase-tab', opt.label);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.phase === opt.id));
      btn.addEventListener('click', function () {
        state.phase = opt.id;
        renderPhaseTabs();
        renderGrid();
      });
      el.phaseTabs.appendChild(btn);
    });
  }

  function getFilteredDays() {
    var q = state.query.trim().toLowerCase();
    return DATA.days.filter(function (day) {
      if (state.phase !== 'all' && String(day.phase) !== state.phase) {
        return false;
      }
      if (!q) return true;
      var haystack = [
        'day ' + day.num,
        day.slug,
        day.phaseName,
        day.title,
        day.subtitle,
        day.analogy,
        (day.keywords || []).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function renderGrid() {
    var nowMs = Date.now();
    var items = getFilteredDays();
    clearNode(el.daysGrid);

    el.resultCount.textContent = items.length === 1 ? '1 lesson' : items.length + ' lessons';
    el.emptyState.hidden = items.length > 0;
    el.daysGrid.hidden = items.length === 0;

    items.forEach(function (day) {
      var lockInfo = getLockInfo(day, nowMs);
      var isLocked = lockInfo.locked;
      var isDone = !isLocked && !!state.completed[day.slug];
      var cardClass = 'day-tile' + (isDone ? ' is-done' : '') + (isLocked ? ' is-locked' : '');
      var card = makeEl('article', cardClass);

      // Thumbnail (link when unlocked, plain container when locked)
      var thumbWrap;
      if (isLocked) {
        thumbWrap = makeEl('div', 'tile-thumb-link is-locked-media');
        thumbWrap.setAttribute('aria-label', 'Locked preview for Day ' + day.num + ': ' + day.title);
      } else {
        thumbWrap = makeEl('a', 'tile-thumb-link');
        thumbWrap.href = '#' + day.slug;
        thumbWrap.setAttribute('aria-label', 'Open Day ' + day.num + ': ' + day.title);
      }

      var img = makeEl('img', 'tile-thumb');
      img.src = day.thumb;
      img.alt = 'Illustration for Day ' + day.num + ': ' + day.title;
      img.loading = 'lazy';
      img.width = 640;
      img.height = 360;
      thumbWrap.appendChild(img);

      if (isLocked) {
        thumbWrap.appendChild(makeEl('span', 'tile-lock-ribbon', formatUnlockShort(lockInfo.unlockAtMs)));
      } else if (isDone) {
        thumbWrap.appendChild(makeEl('span', 'tile-done-ribbon', '✓ Done'));
      }
      card.appendChild(thumbWrap);

      // Card body
      var body = makeEl('div', 'tile-body');
      var badges = makeEl('div', 'badge-row');
      badges.appendChild(makeEl('span', 'badge badge-' + day.badgeColor, 'Day ' + day.num));
      badges.appendChild(makeEl('span', 'badge badge-phase', day.phaseName));
      body.appendChild(badges);

      var h2 = makeEl('h2', 'tile-title');
      if (isLocked) {
        h2.textContent = day.title;
      } else {
        var titleLink = makeEl('a', '', day.title);
        titleLink.href = '#' + day.slug;
        h2.appendChild(titleLink);
      }
      body.appendChild(h2);

      body.appendChild(makeEl('p', 'tile-subtitle', day.subtitle));

      if (isLocked) {
        var unlockNoteText =
          lockInfo.unlockAtMs !== null
            ? 'Unlocks automatically: ' + formatUnlockDate(lockInfo.unlockAtMs)
            : 'Coming soon — instructor will open before class';
        body.appendChild(makeEl('p', 'tile-unlock-note', unlockNoteText));
      }

      var footer = makeEl('div', 'tile-footer');
      if (isLocked) {
        var lockedDoneBtn = makeEl('button', 'tile-done-btn', 'Mark Done');
        lockedDoneBtn.type = 'button';
        lockedDoneBtn.disabled = true;
        lockedDoneBtn.setAttribute('aria-disabled', 'true');
        footer.appendChild(lockedDoneBtn);

        var lockedOpenBtn = makeEl('button', 'btn btn-primary btn-sm', '🔒 Locked');
        lockedOpenBtn.type = 'button';
        lockedOpenBtn.disabled = true;
        lockedOpenBtn.setAttribute('aria-disabled', 'true');
        footer.appendChild(lockedOpenBtn);
      } else {
        var doneBtn = makeEl('button', 'tile-done-btn', isDone ? '✓ Done' : 'Mark Done');
        doneBtn.type = 'button';
        doneBtn.setAttribute('aria-pressed', String(isDone));
        doneBtn.setAttribute('aria-label', (isDone ? 'Unmark' : 'Mark') + ' Day ' + day.num + ' as completed');
        doneBtn.addEventListener('click', function () {
          toggleDayCompleted(day.slug);
        });
        footer.appendChild(doneBtn);

        var openBtn = makeEl('a', 'btn btn-primary btn-sm', 'Open Day →');
        openBtn.href = '#' + day.slug;
        footer.appendChild(openBtn);
      }

      body.appendChild(footer);
      card.appendChild(body);
      el.daysGrid.appendChild(card);
    });
  }

  /* Safe pure-DOM Markdown renderer (strict createElement + textContent) */
  function appendInlineMarkdown(parent, text) {
    var pattern = /(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\*[^*\n]+\*|\[[^\]]+\]\([^)\s]+\))/g;
    var lastIndex = 0;
    var match;

    while ((match = pattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      var token = match[0];
      if (token.charAt(0) === '`') {
        parent.appendChild(makeEl('code', '', token.slice(1, -1)));
      } else if (token.indexOf('**') === 0 || token.indexOf('__') === 0) {
        var strong = makeEl('strong');
        appendInlineMarkdown(strong, token.slice(2, -2));
        parent.appendChild(strong);
      } else if (token.charAt(0) === '*') {
        var em = makeEl('em');
        appendInlineMarkdown(em, token.slice(1, -1));
        parent.appendChild(em);
      } else if (token.charAt(0) === '[') {
        var closeBracket = token.indexOf('](');
        var label = token.slice(1, closeBracket);
        var href = token.slice(closeBracket + 2, -1);
        if (isSafeHref(href)) {
          var link = makeEl('a', '', label);
          link.href = href;
          if (href.indexOf('http://') === 0 || href.indexOf('https://') === 0) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          parent.appendChild(link);
        } else {
          parent.appendChild(document.createTextNode(label));
        }
      }
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function splitTableRow(line) {
    var trimmed = line.trim();
    if (trimmed.charAt(0) === '|') trimmed = trimmed.slice(1);
    if (trimmed.charAt(trimmed.length - 1) === '|') trimmed = trimmed.slice(0, -1);
    return trimmed.split('|').map(function (cell) {
      return cell.trim();
    });
  }

  function isTableSeparator(line) {
    return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim());
  }

  function renderMarkdown(container, markdown) {
    clearNode(container);
    var lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];

      // Skip blank lines
      if (!line.trim()) {
        i += 1;
        continue;
      }

      // Fenced code block
      var fenceMatch = line.match(/^```(\S*)/);
      if (fenceMatch) {
        var lang = fenceMatch[1] || 'text';
        var codeLines = [];
        i += 1;
        while (i < lines.length && !/^```/.test(lines[i])) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1; // skip closing fence
        var codeText = codeLines.join('\n');

        var block = makeEl('div', 'code-block');
        var toolbar = makeEl('div', 'code-toolbar');
        toolbar.appendChild(makeEl('span', '', lang));
        var copyBtn = makeEl('button', 'code-copy-btn', 'Copy');
        copyBtn.type = 'button';
        (function (txt, btn) {
          btn.addEventListener('click', function () {
            copyText(txt, 'Snippet copied!');
            btn.textContent = 'Copied ✓';
            window.setTimeout(function () {
              btn.textContent = 'Copy';
            }, 1400);
          });
        })(codeText, copyBtn);
        toolbar.appendChild(copyBtn);
        block.appendChild(toolbar);

        var pre = makeEl('pre');
        var code = makeEl('code', '', codeText);
        pre.appendChild(code);
        block.appendChild(pre);
        container.appendChild(block);
        continue;
      }

      // Horizontal rule
      if (/^(\s*[-*_]\s*){3,}$/.test(line.trim())) {
        container.appendChild(document.createElement('hr'));
        i += 1;
        continue;
      }

      // Heading (# to ####)
      var hMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        var level = hMatch[1].length;
        var hNode = makeEl('h' + level);
        appendInlineMarkdown(hNode, hMatch[2].trim());
        container.appendChild(hNode);
        i += 1;
        continue;
      }

      // Pipe table
      if (line.indexOf('|') !== -1 && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        var headers = splitTableRow(line);
        i += 2;
        var wrap = makeEl('div', 'table-wrap');
        var table = document.createElement('table');
        var thead = document.createElement('thead');
        var hr = document.createElement('tr');
        headers.forEach(function (hCell) {
          var th = document.createElement('th');
          appendInlineMarkdown(th, hCell);
          hr.appendChild(th);
        });
        thead.appendChild(hr);
        table.appendChild(thead);

        var tbody = document.createElement('tbody');
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') !== -1) {
          var cells = splitTableRow(lines[i]);
          var tr = document.createElement('tr');
          for (var c = 0; c < headers.length; c++) {
            var td = document.createElement('td');
            appendInlineMarkdown(td, cells[c] || '');
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
          i += 1;
        }
        table.appendChild(tbody);
        wrap.appendChild(table);
        container.appendChild(wrap);
        continue;
      }

      // Blockquote
      if (/^\s*>\s?/.test(line)) {
        var bqLines = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          bqLines.push(lines[i].replace(/^\s*>\s?/, ''));
          i += 1;
        }
        var bq = document.createElement('blockquote');
        renderMarkdown(bq, bqLines.join('\n'));
        container.appendChild(bq);
        continue;
      }

      // Unordered / Task list
      if (/^\s*[-*+]\s+/.test(line)) {
        var ul = document.createElement('ul');
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          var itemRaw = lines[i].replace(/^\s*[-*+]\s+/, '');
          var taskMatch = itemRaw.match(/^\[( |x|X)\]\s+(.*)$/);
          var li = document.createElement('li');
          if (taskMatch) {
            li.className = 'task-item';
            var cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.className = 'md-task-box';
            cb.checked = taskMatch[1].toLowerCase() === 'x';
            cb.disabled = true;
            li.appendChild(cb);
            var span = document.createElement('span');
            appendInlineMarkdown(span, taskMatch[2]);
            li.appendChild(span);
          } else {
            appendInlineMarkdown(li, itemRaw);
          }
          ul.appendChild(li);
          i += 1;
        }
        container.appendChild(ul);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        var ol = document.createElement('ol');
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          var oRaw = lines[i].replace(/^\s*\d+\.\s+/, '');
          var oLi = document.createElement('li');
          appendInlineMarkdown(oLi, oRaw);
          ol.appendChild(oLi);
          i += 1;
        }
        container.appendChild(ol);
        continue;
      }

      // Paragraph (join consecutive plain lines)
      var paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^```/.test(lines[i]) &&
        !/^(#{1,4})\s+/.test(lines[i]) &&
        !/^\s*>\s?/.test(lines[i]) &&
        !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^(\s*[-*_]\s*){3,}$/.test(lines[i].trim()) &&
        !(lines[i].indexOf('|') !== -1 && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      var p = document.createElement('p');
      appendInlineMarkdown(p, paraLines.join(' '));
      container.appendChild(p);
    }
  }

  function setActiveDoc(docKey) {
    var day = findDay(state.currentSlug);
    if (!day) return;
    state.activeDoc = docKey;

    el.docTabs.forEach(function (tab) {
      var selected = tab.getAttribute('data-doc') === docKey;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected) {
        el.docPanel.setAttribute('aria-labelledby', tab.id);
      }
    });

    renderMarkdown(el.docContent, (day.docs && day.docs[docKey]) || '');
  }

  function findDay(slug) {
    for (var i = 0; i < DATA.days.length; i++) {
      if (DATA.days[i].slug === slug) return DATA.days[i];
    }
    return null;
  }

  function openFilePreview(file) {
    state.previewText = file.previewText || '';
    el.previewDialogTitle.textContent = file.name;
    el.previewDialogMeta.textContent = file.relPath + ' · ' + file.sizeKb + ' KB';
    el.previewDialogCode.textContent = state.previewText;
    el.previewDownloadBtn.href = file.downloadUrl;
    el.previewDownloadBtn.setAttribute('download', file.name);
    if (typeof el.dialog.showModal === 'function') {
      el.dialog.showModal();
    } else {
      el.dialog.setAttribute('open', '');
    }
  }

  function closeFilePreview() {
    if (typeof el.dialog.close === 'function' && el.dialog.open) {
      el.dialog.close();
    } else {
      el.dialog.removeAttribute('open');
    }
  }

  function clearDayViewDom() {
    clearNode(el.docContent);
    clearNode(el.launcherGrid);
    clearNode(el.filesGrid);
    el.downloadZipBtn.href = '#home';
    el.openFullHubHeroBtn.href = '#home';
    el.dayHeroImg.removeAttribute('src');
    el.dayTitle.textContent = '';
    el.daySubtitle.textContent = '';
    el.dayAnalogy.textContent = '';
    el.dayTakeHomePrep.textContent = '';
  }

  function renderLockedView(day, lockInfo) {
    var nowMs = Date.now();
    clearDayViewDom();
    state.currentSlug = null;
    state.lockedSlug = day.slug;

    el.homeView.hidden = true;
    el.dayView.hidden = true;
    el.lockedView.hidden = false;
    document.title = 'Locked · Day ' + day.num + ': ' + day.title + ' · Student Portal';

    el.lockedHeroImg.src = day.thumb;
    el.lockedHeroImg.alt = 'Preview illustration for Day ' + day.num + ': ' + day.title;
    el.lockedRibbon.textContent = formatUnlockShort(lockInfo.unlockAtMs);
    el.lockedNumBadge.className = 'badge badge-' + day.badgeColor;
    el.lockedNumBadge.textContent = 'Day ' + day.num;
    el.lockedPhaseBadge.textContent = day.phaseName;
    el.lockedTitle.textContent = day.title;
    el.lockedSubtitle.textContent = day.subtitle;

    if (lockInfo.unlockAtMs !== null) {
      el.lockedUnlockAt.textContent = 'Unlocks automatically on ' + formatUnlockDate(lockInfo.unlockAtMs);
      el.lockedCountdown.textContent = formatCountdown(lockInfo.unlockAtMs, nowMs);
      el.lockedCountdown.hidden = false;
    } else if (lockInfo.reason === 'build') {
      el.lockedUnlockAt.textContent = 'This lesson is not published yet.';
      el.lockedCountdown.textContent = 'Your instructor will open it before class.';
      el.lockedCountdown.hidden = false;
    } else {
      el.lockedUnlockAt.textContent = 'Coming soon — instructor will open before class.';
      el.lockedCountdown.textContent = '';
      el.lockedCountdown.hidden = true;
    }

    var latest = findLatestUnlockedDay(nowMs);
    if (latest) {
      el.lockedLatestOpenBtn.href = '#' + latest.slug;
      el.lockedLatestOpenBtn.textContent = 'Open Day ' + latest.num + ' →';
      el.lockedLatestOpenBtn.hidden = false;
    } else {
      el.lockedLatestOpenBtn.hidden = true;
    }

    updateProgressUI();
    window.scrollTo(0, 0);
  }

  function renderDayView(slug) {
    var idx = -1;
    for (var i = 0; i < DATA.days.length; i++) {
      if (DATA.days[i].slug === slug) {
        idx = i;
        break;
      }
    }
    if (idx === -1) {
      showHomeView();
      return;
    }

    var nowMs = Date.now();
    var day = DATA.days[idx];
    var lockInfo = getLockInfo(day, nowMs);
    if (lockInfo.locked) {
      renderLockedView(day, lockInfo);
      return;
    }

    state.currentSlug = day.slug;
    state.lockedSlug = null;

    el.homeView.hidden = true;
    el.lockedView.hidden = true;
    el.dayView.hidden = false;
    document.title = 'Day ' + day.num + ': ' + day.title + ' · Student Portal';

    // Prev / Next links (respect locking!)
    if (idx > 0) {
      var prev = DATA.days[idx - 1];
      var prevLocked = getLockInfo(prev, nowMs).locked;
      if (prevLocked) {
        el.prevDayBtn.href = '#home';
        el.prevDayBtn.textContent = '← Day ' + prev.num + ' 🔒';
        el.prevDayBtn.setAttribute('aria-disabled', 'true');
        el.prevDayBtn.setAttribute('tabindex', '-1');
      } else {
        el.prevDayBtn.href = '#' + prev.slug;
        el.prevDayBtn.textContent = '← Day ' + prev.num;
        el.prevDayBtn.removeAttribute('aria-disabled');
        el.prevDayBtn.removeAttribute('tabindex');
      }
    } else {
      el.prevDayBtn.href = '#home';
      el.prevDayBtn.textContent = '← Prev Day';
      el.prevDayBtn.setAttribute('aria-disabled', 'true');
      el.prevDayBtn.setAttribute('tabindex', '-1');
    }

    if (idx < DATA.days.length - 1) {
      var next = DATA.days[idx + 1];
      var nextLocked = getLockInfo(next, nowMs).locked;
      if (nextLocked) {
        el.nextDayBtn.href = '#home';
        el.nextDayBtn.textContent = 'Day ' + next.num + ' 🔒';
        el.nextDayBtn.setAttribute('aria-disabled', 'true');
        el.nextDayBtn.setAttribute('tabindex', '-1');
      } else {
        el.nextDayBtn.href = '#' + next.slug;
        el.nextDayBtn.textContent = 'Day ' + next.num + ' →';
        el.nextDayBtn.removeAttribute('aria-disabled');
        el.nextDayBtn.removeAttribute('tabindex');
      }
    } else {
      el.nextDayBtn.href = '#home';
      el.nextDayBtn.textContent = 'Next Day →';
      el.nextDayBtn.setAttribute('aria-disabled', 'true');
      el.nextDayBtn.setAttribute('tabindex', '-1');
    }

    // Hero card
    el.dayHeroImg.src = day.thumb;
    el.dayHeroImg.alt = 'Illustration for Day ' + day.num + ': ' + day.title;
    el.dayNumBadge.className = 'badge badge-' + day.badgeColor;
    el.dayNumBadge.textContent = 'Day ' + day.num;
    el.dayPhaseBadge.textContent = day.phaseName;
    el.dayTitle.textContent = day.title;
    el.daySubtitle.textContent = day.subtitle;
    el.dayAnalogy.textContent = day.analogy;

    el.downloadZipBtn.href = day.zipUrl;
    el.downloadZipBtn.textContent = 'Download Full Day Pack (.zip · ' + day.zipSizeKb + ' KB)';
    el.downloadZipBtn.setAttribute('download', day.slug + '-upload-materials.zip');
    el.openFullHubHeroBtn.href = day.hubUrl;

    // Section 1: 4-card interactive launcher
    clearNode(el.launcherGrid);
    var launchers = [
      {
        tag: 'All-in-One',
        title: 'Learning Hub',
        desc: 'Open the full offline-ready bundle (' + day.hubSizeKb + ' KB) with all 4 views.',
        href: day.hubUrl,
        cta: 'Launch Hub ↗',
      },
      {
        tag: 'Visual Deck',
        title: 'Presentation Slides',
        desc: 'Walk through the class slides with plain-English speaker notes.',
        href: day.hubUrl + '#slides',
        cta: 'Open Slides ↗',
      },
      {
        tag: 'Interactive',
        title: 'Student Handbook',
        desc: 'Read illustrated diagrams and try the built-in interactive helpers.',
        href: day.hubUrl + '#handbook',
        cta: 'Open Handbook ↗',
      },
      {
        tag: '1-Page Cheat Sheet',
        title: 'Quick Reference Card',
        desc: 'Printable summary of the key rules, commands, and prompts.',
        href: day.hubUrl + '#cheatsheet',
        cta: 'Open Card ↗',
      },
    ];
    launchers.forEach(function (item) {
      var a = makeEl('a', 'launcher-card');
      a.href = item.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.appendChild(makeEl('span', 'launcher-tag', item.tag));
      a.appendChild(makeEl('h3', '', item.title));
      a.appendChild(makeEl('p', '', item.desc));
      a.appendChild(makeEl('span', 'launcher-open', item.cta));
      el.launcherGrid.appendChild(a);
    });

    // Section 2: Doc tabs (default to Start Here Guide)
    setActiveDoc('startHere');

    // Section 3: Starter files & worksheets
    clearNode(el.filesGrid);
    var files = Array.isArray(day.files) ? day.files : [];
    el.filesEmpty.hidden = files.length > 0;
    el.filesGrid.hidden = files.length === 0;

    files.forEach(function (file) {
      var fCard = makeEl('div', 'file-card');
      var top = makeEl('div', 'file-card-top');
      var info = makeEl('div', 'file-info');
      info.appendChild(makeEl('h3', 'file-name', file.name));
      info.appendChild(makeEl('p', 'file-path', file.relPath + ' · ' + file.sizeKb + ' KB'));
      top.appendChild(info);
      top.appendChild(makeEl('span', 'file-ext-pill', file.ext || 'FILE'));
      fCard.appendChild(top);

      var actions = makeEl('div', 'file-actions');
      if (typeof file.previewText === 'string') {
        var previewBtn = makeEl('button', 'btn btn-outline btn-sm', 'Preview & Copy');
        previewBtn.type = 'button';
        previewBtn.addEventListener('click', function () {
          openFilePreview(file);
        });
        actions.appendChild(previewBtn);
      }

      var dl = makeEl('a', 'btn btn-primary btn-sm', 'Download');
      dl.href = file.downloadUrl;
      dl.setAttribute('download', file.name);
      actions.appendChild(dl);

      fCard.appendChild(actions);
      el.filesGrid.appendChild(fCard);
    });

    // Section 4: Next-class prep
    el.dayTakeHomePrep.textContent = day.takeHomePrep;

    updateProgressUI();
    window.scrollTo(0, 0);
  }

  function showHomeView() {
    state.currentSlug = null;
    state.lockedSlug = null;
    el.dayView.hidden = true;
    el.lockedView.hidden = true;
    el.homeView.hidden = false;
    document.title = 'Vibe Coding to Production · Student Portal (Days 7–21)';
    updateProgressUI();
    renderGrid();
  }

  function routeFromHash() {
    var raw = window.location.hash.replace(/^#/, '').trim();
    if (!raw || raw === 'home') {
      showHomeView();
      return;
    }
    var target = findDay(raw);
    if (target) {
      renderDayView(raw);
      return;
    }
    showHomeView();
  }

  function checkAutoUnlock() {
    var nowMs = Date.now();
    var sig = getUnlockSignature(nowMs);
    if (sig !== state.lastUnlockSig) {
      state.lastUnlockSig = sig;
      if (state.lockedSlug) {
        var lockedDay = findDay(state.lockedSlug);
        if (lockedDay && !getLockInfo(lockedDay, nowMs).locked) {
          showToast('Day ' + lockedDay.num + ' is now open!');
          renderDayView(lockedDay.slug);
          return;
        }
      }
      if (state.currentSlug) {
        renderDayView(state.currentSlug);
      } else {
        updateProgressUI();
        renderGrid();
      }
      return;
    }

    if (state.lockedSlug) {
      var currentLocked = findDay(state.lockedSlug);
      if (currentLocked) {
        var info = getLockInfo(currentLocked, nowMs);
        if (info.locked && info.unlockAtMs !== null) {
          el.lockedCountdown.textContent = formatCountdown(info.unlockAtMs, nowMs);
        }
      }
    }
  }

  // Event bindings
  el.searchInput.addEventListener('input', function () {
    state.query = el.searchInput.value;
    renderGrid();
  });

  el.clearSearchBtn.addEventListener('click', function () {
    state.query = '';
    state.phase = 'all';
    el.searchInput.value = '';
    renderPhaseTabs();
    renderGrid();
    el.searchInput.focus();
  });

  el.resetProgressBtn.addEventListener('click', function () {
    if (countCompleted() === 0) {
      showToast('No progress saved yet');
      return;
    }
    state.completed = {};
    saveCompleted();
    updateProgressUI();
    renderGrid();
    showToast('Progress cleared');
  });

  el.progressPill.addEventListener('click', function () {
    var nowMs = Date.now();
    for (var i = 0; i < DATA.days.length; i++) {
      var d = DATA.days[i];
      if (!getLockInfo(d, nowMs).locked && !state.completed[d.slug]) {
        window.location.hash = '#' + d.slug;
        return;
      }
    }
    window.location.hash = '#home';
  });

  el.prevDayBtn.addEventListener('click', function (ev) {
    if (el.prevDayBtn.getAttribute('aria-disabled') === 'true') {
      ev.preventDefault();
    }
  });

  el.nextDayBtn.addEventListener('click', function (ev) {
    if (el.nextDayBtn.getAttribute('aria-disabled') === 'true') {
      ev.preventDefault();
    }
  });

  el.printBtn.addEventListener('click', function () {
    window.print();
  });

  el.dayCompleteToggle.addEventListener('click', function () {
    if (state.currentSlug) {
      toggleDayCompleted(state.currentSlug);
    }
  });

  el.docTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      setActiveDoc(tab.getAttribute('data-doc'));
    });
    tab.addEventListener('keydown', function (ev) {
      var nextIndex = -1;
      if (ev.key === 'ArrowRight') nextIndex = (index + 1) % el.docTabs.length;
      if (ev.key === 'ArrowLeft') nextIndex = (index - 1 + el.docTabs.length) % el.docTabs.length;
      if (ev.key === 'Home') nextIndex = 0;
      if (ev.key === 'End') nextIndex = el.docTabs.length - 1;
      if (nextIndex !== -1) {
        ev.preventDefault();
        var target = el.docTabs[nextIndex];
        target.focus();
        setActiveDoc(target.getAttribute('data-doc'));
      }
    });
  });

  el.previewCloseBtn.addEventListener('click', closeFilePreview);
  el.previewCopyBtn.addEventListener('click', function () {
    copyText(state.previewText, 'File copied to clipboard!');
  });
  // Backdrop click fallback for browsers that do not yet honor closedby="any"
  el.dialog.addEventListener('click', function (ev) {
    if (ev.target === el.dialog) {
      closeFilePreview();
    }
  });

  window.addEventListener('hashchange', routeFromHash);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      checkAutoUnlock();
    }
  });
  window.setInterval(checkAutoUnlock, 30000);

  // Initialize
  if (DATA.generatedAt && el.footerMeta) {
    el.footerMeta.textContent = 'Updated ' + DATA.generatedAt + ' · Progress saves only in this browser.';
  }
  state.lastUnlockSig = getUnlockSignature(Date.now());
  renderPhaseTabs();
  updateProgressUI();
  routeFromHash();
})();
