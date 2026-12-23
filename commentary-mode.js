(function () {
  "use strict";

  const STATE = {
    active: false,
    currentKey: localStorage.getItem("qa-commentary-current-reading") || "",
    lastEditorKey: "",
  };

  let DATA = window.LATIN_COMMENTARY || {};

  function normalize(value) {
    return (value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  }

  function normalizeWord(value) {
    return normalize(value.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſ]+|[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſ]+$/g, ""));
  }

  function captureSelectedReading() {
    document.addEventListener(
      "change",
      (event) => {
        const select = event.target.closest("select");
        if (!select || !select.value.includes("||")) return;
        const readingKey = select.value.split("||")[1];
        STATE.currentKey = readingKey;
        localStorage.setItem("qa-commentary-current-reading", readingKey);
      },
      true
    );
    document.addEventListener(
      "submit",
      (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;
        const select = form.querySelector("select");
        if (select && !select.value) {
          STATE.currentKey = "";
          localStorage.removeItem("qa-commentary-current-reading");
        }
      },
      true
    );
  }

  function getEditor() {
    return document.getElementById("editor-container");
  }

  function getWordSpans() {
    const editor = getEditor();
    if (!editor) return [];
    return Array.from(editor.querySelectorAll("div[draggable='true'] > span")).filter((span) => normalizeWord(span.textContent));
  }

  // Check the actual passage after every load, including older memory slots
  // and snapshots that have no reading key. A prior selection is only a hint.
  const readingSignatures = new Map();
  function signatureForReading(key, entry) {
    if (entry.signature) return entry.signature;
    if (!readingSignatures.has(key)) {
      const text = Object.values(window.LATIN_READINGS || {})
        .map((readings) => readings[key]).find((value) => typeof value === "string");
      readingSignatures.set(key, normalize(text || ""));
    }
    return readingSignatures.get(key);
  }

  function inferCurrentReading() {
    const words = getWordSpans();
    if (!words.length) return "";
    // Printed line numbers in a reading ("10", "15") are not words on screen,
    // so digits are left out on both sides of the comparison.
    const letters = (value) => value.replace(/[0-9]+/g, "");
    const passage = letters(normalize(words.map((span) => span.textContent).join(" ")));
    const matches = (key) => DATA[key] && letters(signatureForReading(key, DATA[key])) === passage;
    const key = matches(STATE.currentKey) ? STATE.currentKey
      : Object.keys(DATA).find(matches) || "";
    if (key !== STATE.currentKey) {
      STATE.currentKey = key;
      if (key) localStorage.setItem("qa-commentary-current-reading", key);
      else localStorage.removeItem("qa-commentary-current-reading");
    }
    return key;
  }

  function commentaryForCurrentReading() {
    const key = inferCurrentReading();
    return key ? DATA[key] : null;
  }

  function lessonLabel(entry) {
    const lessons = new Set();
    for (const section of entry?.sections || []) {
      for (const match of section.matchAll(/Lessons?\s+([0-9,\-\s]+)/g)) {
        for (const part of match[1].split(",")) {
          const trimmed = part.trim();
          if (!trimmed) continue;
          if (trimmed.includes("-")) {
            const [start, end] = trimmed.split("-").map((value) => Number(value.trim()));
            if (Number.isFinite(start) && Number.isFinite(end)) {
              for (let lesson = start; lesson <= end; lesson += 1) lessons.add(lesson);
            }
          } else {
            const lesson = Number(trimmed);
            if (Number.isFinite(lesson)) lessons.add(lesson);
          }
        }
      }
    }
    const ordered = Array.from(lessons).sort((a, b) => a - b);
    if (ordered.length === 0) return "";
    const ranges = [];
    let start = ordered[0];
    let previous = ordered[0];
    for (const lesson of ordered.slice(1)) {
      if (lesson === previous + 1) {
        previous = lesson;
        continue;
      }
      ranges.push(start === previous ? String(start) : `${start}-${previous}`);
      start = previous = lesson;
    }
    ranges.push(start === previous ? String(start) : `${start}-${previous}`);
    return `${ordered.length === 1 ? "Lesson" : "Lessons"} ${ranges.join(", ")}`;
  }

  function updateDropdownLessonLabels() {
    for (const option of document.querySelectorAll("select option[value*='||']")) {
      const readingKey = option.value.split("||")[1];
      if (/^Lesson \d+ \(/.test(readingKey)) continue;
      const entry = DATA[readingKey];
      if (!entry) continue;
      if (!option.dataset.commentaryBaseLabel) option.dataset.commentaryBaseLabel = option.textContent || "";
      const label = lessonLabel(entry);
      option.textContent = label ? `${option.dataset.commentaryBaseLabel} (${label})` : option.dataset.commentaryBaseLabel;
    }
  }

  function getReadingSelect() {
    return Array.from(document.querySelectorAll("select")).find((select) =>
      Array.from(select.options).some((option) => option.value.includes("||"))
    );
  }

  function setSelectValue(select, value) {
    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set;
    if (setter) setter.call(select, value);
    else select.value = value;
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function closeReadingPickers(except) {
    document.querySelectorAll(".qa-reading-picker").forEach((picker) => {
      if (picker === except) return;
      picker.classList.remove("qa-reading-picker-open");
      picker.querySelector(".qa-reading-picker-panel")?.setAttribute("hidden", "");
      picker.querySelector(".qa-reading-picker-button")?.setAttribute("aria-expanded", "false");
    });
  }

  // The coursepack has its own submenu so its lessons stay out of the main list.
  const COURSEPACK = "Latin 2/3";
  const isCoursepack = (value) => (value || "").startsWith(`${COURSEPACK}||`);

  function coursepackEntries(group, filter) {
    const entries = [];
    const lessons = window.LATIN_COURSEPACK || [];
    let part = "";
    for (const option of group.children) {
      const lesson = lessons.find((item) => `${COURSEPACK}||${item.label}` === option.value);
      const label = option.textContent || "";
      if (filter && !normalize(`${lesson?.part || ""} ${label}`).includes(filter)) continue;
      if (lesson && lesson.part !== part) {
        part = lesson.part;
        entries.push({ type: "group", label: part });
      }
      entries.push({ type: "option", label, value: option.value });
    }
    return entries;
  }

  function pickerEntries(select, filterText, view) {
    const filter = normalize(filterText || "");
    const coursepack = Array.from(select.children).find((child) => child.tagName === "OPTGROUP" && child.label === COURSEPACK);
    if (coursepack && view === "coursepack") {
      return [{ type: "back", label: "‹ All readings" }, ...coursepackEntries(coursepack, filter)];
    }
    const entries = [];
    for (const child of select.children) {
      if (child === coursepack) continue;
      if (child.tagName === "OPTGROUP") {
        const groupOptions = Array.from(child.children).filter((option) => !filter || normalize(option.textContent).includes(filter));
        if (!groupOptions.length) continue;
        entries.push({ type: "group", label: child.label });
        groupOptions.forEach((option) => entries.push({ type: "option", label: option.textContent || "", value: option.value }));
      } else if (child.tagName === "OPTION" && (!filter || normalize(child.textContent).includes(filter))) {
        entries.push({ type: "option", label: child.textContent || "", value: child.value });
      }
    }
    if (coursepack) {
      // Folder first, under "Choose a reading…"; a search also lists matching coursepack lessons last.
      if (!filter) entries.splice(1, 0, { type: "folder", label: `${COURSEPACK} ›` });
      else if (normalize(COURSEPACK).startsWith(filter)) entries.unshift({ type: "folder", label: `${COURSEPACK} ›` });
      if (filter) {
        entries.push(...coursepackEntries(coursepack, filter).map((entry) =>
          entry.type === "group" ? { ...entry, label: `${COURSEPACK} · ${entry.label}` } : entry));
      }
    }
    return entries;
  }

  function pickerSignature(select) {
    return `${select.value}::${Array.from(select.options)
      .map((option) => `${option.value}=${option.textContent}`)
      .join("|")}`;
  }

  function setPickerView(picker, view) {
    picker.dataset.view = view;
    picker.querySelector(".qa-reading-picker-search").placeholder =
      view === "coursepack" ? `Search ${COURSEPACK} lessons...` : "Search readings...";
  }

  function renderReadingPicker(select, picker) {
    const list = picker.querySelector(".qa-reading-picker-list");
    const buttonLabel = picker.querySelector(".qa-reading-picker-label");
    const search = picker.querySelector(".qa-reading-picker-search");
    if (!list || !buttonLabel || !search) return;

    const selectedOption = select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
    buttonLabel.textContent = selectedOption
      ? `${isCoursepack(selectedOption.value) ? `${COURSEPACK} · ` : ""}${selectedOption.textContent}`
      : "-- Select a Pre-loaded Text --";
    list.innerHTML = "";
    picker.dataset.renderSignature = pickerSignature(select);

    const entries = pickerEntries(select, search.value, picker.dataset.view);
    if (!entries.some((entry) => entry.type !== "back")) {
      const empty = document.createElement("div");
      empty.className = "qa-reading-picker-empty";
      empty.textContent = "No readings match.";
      list.appendChild(empty);
    }

    for (const entry of entries) {
      if (entry.type === "group") {
        const heading = document.createElement("div");
        heading.className = "qa-reading-picker-group";
        heading.textContent = entry.label;
        list.appendChild(heading);
        continue;
      }

      const item = document.createElement("button");
      item.type = "button";
      item.className = "qa-reading-picker-option";
      if (entry.type === "folder" || entry.type === "back") {
        item.classList.add(`qa-reading-picker-${entry.type}`);
        item.textContent = entry.label;
        item.addEventListener("click", () => {
          setPickerView(picker, entry.type === "folder" ? "coursepack" : "");
          search.value = "";
          renderReadingPicker(select, picker);
          list.scrollTop = 0;
          list.querySelector(".qa-reading-picker-option")?.focus();
        });
        list.appendChild(item);
        continue;
      }
      item.textContent = entry.label;
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(entry.value === select.value));
      item.addEventListener("click", () => {
        setSelectValue(select, entry.value);
        renderReadingPicker(select, picker);
        closeReadingPickers();
      });
      list.appendChild(item);
    }
  }

  function enhanceReadingPicker() {
    const select = getReadingSelect();
    document.querySelectorAll(".qa-reading-picker").forEach((picker) => {
      if (!select || picker.dataset.selectId !== select.dataset.qaReadingSelectId) picker.remove();
    });
    if (!select) return;

    if (!select.dataset.qaReadingSelectId) select.dataset.qaReadingSelectId = `qa-reading-select-${Date.now()}`;
    select.classList.add("qa-native-reading-select");
    select.setAttribute("aria-hidden", "true");
    select.tabIndex = -1;

    let picker = document.querySelector(`.qa-reading-picker[data-select-id="${select.dataset.qaReadingSelectId}"]`);
    if (!picker) {
      picker = document.createElement("div");
      picker.className = "qa-reading-picker";
      picker.dataset.selectId = select.dataset.qaReadingSelectId;
      picker.innerHTML = `
        <button type="button" class="qa-reading-picker-button" aria-haspopup="listbox" aria-expanded="false">
          <span class="qa-reading-picker-label"></span>
          <span class="qa-reading-picker-icon">v</span>
        </button>
        <div class="qa-reading-picker-panel" hidden>
          <input class="qa-reading-picker-search" type="search" placeholder="Search readings..." autocomplete="off" />
          <div class="qa-reading-picker-list" role="listbox"></div>
        </div>
      `;
      select.insertAdjacentElement("afterend", picker);

      const button = picker.querySelector(".qa-reading-picker-button");
      const panel = picker.querySelector(".qa-reading-picker-panel");
      const search = picker.querySelector(".qa-reading-picker-search");
      button.addEventListener("click", () => {
        const isOpen = picker.classList.toggle("qa-reading-picker-open");
        closeReadingPickers(picker);
        panel.hidden = !isOpen;
        button.setAttribute("aria-expanded", String(isOpen));
        if (isOpen) {
          setPickerView(picker, isCoursepack(select.value) ? "coursepack" : "");
          search.value = "";
          renderReadingPicker(select, picker);
          search.focus();
        }
      });
      search.addEventListener("input", () => renderReadingPicker(select, picker));
      select.addEventListener("change", () => renderReadingPicker(select, picker));
      picker.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeReadingPickers();
      });
    }

    if (picker.dataset.renderSignature !== pickerSignature(select)) renderReadingPicker(select, picker);
  }

  function installReadingPickerDismiss() {
    document.addEventListener(
      "click",
      (event) => {
        if (!event.target.closest(".qa-reading-picker")) closeReadingPickers();
      },
      true
    );
  }

  function ensureButton() {
    const entry = commentaryForCurrentReading();
    const toolbar = Array.from(document.querySelectorAll("button"))
      .find((button) => button.textContent && button.textContent.trim() === "Export PDF")
      ?.parentElement;
    let button = document.getElementById("qa-commentary-toggle");

    if (!toolbar || !entry) {
      if (button) button.remove();
      return;
    }

    if (!button) {
      button = document.createElement("button");
      button.id = "qa-commentary-toggle";
      button.type = "button";
      button.className =
        "flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-700 text-white font-bold text-sm hover:bg-indigo-800 transition-all shadow-md";
      button.addEventListener("click", () => {
        STATE.active = !STATE.active;
        updateMode();
      });
      toolbar.insertBefore(button, toolbar.firstChild);
    }

    button.hidden = false;
    if(button.textContent!=="Commentary")button.textContent = "Commentary";
    button.setAttribute("aria-pressed", String(STATE.active));
    button.title = `${entry.title || STATE.currentKey} commentary`;
  }

  function ensureNotesButton() {
    const entry = commentaryForCurrentReading();
    const toolbar = Array.from(document.querySelectorAll("button"))
      .find((button) => button.textContent && button.textContent.trim() === "Export PDF")
      ?.parentElement;
    let button = document.getElementById("qa-reading-notes-button");

    if (!toolbar || !entry?.readingNotesHtml) {
      if (button) button.remove();
      closeReadingNotesPopup();
      return;
    }

    if (!button) {
      button = document.createElement("button");
      button.id = "qa-reading-notes-button";
      button.type = "button";
      button.className =
        "flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-600 text-white font-bold text-sm hover:bg-amber-700 transition-all shadow-md";
      button.textContent = "Notes";
      button.addEventListener("click", () => showReadingNotesPopup());
      const commentaryButton = document.getElementById("qa-commentary-toggle");
      if (commentaryButton?.parentElement === toolbar) commentaryButton.insertAdjacentElement("afterend", button);
      else toolbar.insertBefore(button, toolbar.firstChild);
    }

    button.hidden = false;
    button.title = `${entry.title || STATE.currentKey} notes`;
  }

  function inferredStartLine(entry) {
    const match = String(entry?.key || "").match(/\b[A-Za-z]+,\s*\d+\.(\d+)-(\d+)/);
    if (!match) return null;
    const start = Number(match[1]);
    const end = Number(match[2]);
    return Number.isFinite(start) && Number.isFinite(end) ? { start, end } : null;
  }

  function lineNumberForIndex(entry, lineIndex) {
    if (Array.isArray(entry?.lineNumbers)) {
      const value = Number(entry.lineNumbers[lineIndex]);
      return Number.isFinite(value) ? value : null;
    }
    const inferred = inferredStartLine(entry);
    if (!inferred) return lineIndex + 1;
    const value = inferred.start + lineIndex;
    return value <= inferred.end ? value : null;
  }

  function hasReliableLineMap(entry) {
    return Boolean(entry?.bookLatin) || Array.isArray(entry?.lineNumbers) || Boolean(inferredStartLine(entry));
  }

  function wordEntries(entry) {
    const editor = getEditor();
    const lineIndexes = new Map();
    let nextLineIndex = 0;
    const words = getWordSpans().map((span, order) => {
      const lineElement = span.parentElement?.parentElement?.parentElement;
      if (lineElement && editor?.contains(lineElement) && !lineIndexes.has(lineElement)) {
        lineIndexes.set(lineElement, nextLineIndex);
        nextLineIndex += 1;
      }
      const lineIndex = lineElement && lineIndexes.has(lineElement) ? lineIndexes.get(lineElement) : order;
      return {
        span,
        order,
        lineIndex,
        lineNumber: lineNumberForIndex(entry, lineIndex),
        key: window.LatinCommentaryMatching.normalize(span.textContent || ""),
      };
    });
    if (entry?.bookLatin && words.length) {
      window.LatinCommentaryMatching.bookLines(words, entry.bookLatin).forEach((line, i) => { words[i].lineNumber = line; });
    }
    return words;
  }

  function clearHighlights() {
    document.querySelectorAll(".qa-commentary-word").forEach((span) => {
      span.classList.remove("qa-commentary-word");
      span.removeAttribute("data-commentary-notes");span.removeAttribute("data-commentary-marker");
      span.removeAttribute("tabindex");span.removeAttribute("role");span.removeAttribute("aria-label");
    });
  }

  function applyHighlights() {
    clearHighlights();
    if (!STATE.active) return;
    const entry = commentaryForCurrentReading();
    if (!entry) return;
    const words = wordEntries(entry);
    const result = window.LatinCommentaryMatching.attach(entry.notes || [], words, hasReliableLineMap(entry));
    STATE.audit = result.audit;
    STATE.words = words;
    STATE.assignments = result.assignments;
    words.forEach((word, i) => {
      const ids = [...result.assignments[i]];
      if (!ids.length) return;
      word.span.classList.add("qa-commentary-word");
      word.span.dataset.commentaryNotes = JSON.stringify(ids);
      word.span.tabIndex = 0;
      word.span.setAttribute("role", "button");
      word.span.setAttribute("aria-label", `${word.span.textContent}: show commentary`);
    });
    STATE.entry = entry;
  }

  function updateMode() {
    if (!commentaryForCurrentReading()) STATE.active = false;
    document.body.classList.toggle("qa-commentary-active", STATE.active);
    ensureButton();
    ensureNotesButton();
    updateCreditNotice();
    applyHighlights();
    if (!STATE.active) closePopover();
  }

  function updateCreditNotice() {
    let notice = document.getElementById("qa-commentary-credit");
    const entry = commentaryForCurrentReading();
    const header = document.querySelector(".compact-header");
    if (!entry || !header || !document.getElementById("qa-commentary-toggle")) {
      notice?.remove();
      return;
    }
    const credit = entry?.credit || "Thanks to Geoffrey Steadman for creating the commentary";
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "qa-commentary-credit";
      header.insertAdjacentElement("afterend", notice);
    }
    if(notice.textContent!==credit)notice.textContent = credit;
  }

  function notesById(entry) {
    const map = new Map();
    for (const note of entry?.notes || []) map.set(note.id, note);
    return map;
  }

  // ---------- Commentary card: one note at a time, opened at the word ----------

  function wordsForNote(noteId) {
    return (STATE.words || []).filter((word, i) => STATE.assignments?.[i]?.has(noteId));
  }

  function markSelected(noteId) {
    document.querySelectorAll(".qa-commentary-selected").forEach((span) => span.classList.remove("qa-commentary-selected"));
    for (const word of wordsForNote(noteId)) word.span.classList.add("qa-commentary-selected");
  }

  // The notes a student can step through from a word: every note printed for the
  // word's line, plus any other note linked to the word, in the book's order.
  function cardNotes(entry, span) {
    const index = (STATE.words || []).findIndex((word) => word.span === span);
    const linked = new Set(index >= 0 ? STATE.assignments[index] : []);
    const line = index >= 0 ? STATE.words[index].lineNumber : null;
    const notes = (entry.notes || []).filter((note) => linked.has(note.id)
      || (line != null && note.lineStart != null && note.lineStart <= line && line <= note.lineEnd));
    // Open on the most specific linked note (the one tied to the fewest words).
    const size = (note) => wordsForNote(note.id).length || Infinity;
    const first = notes.filter((note) => linked.has(note.id)).sort((a, b) => size(a) - size(b))[0];
    return { notes, start: Math.max(0, notes.indexOf(first)), line };
  }

  function renderCard() {
    const card = document.getElementById("qa-commentary-popover");
    const { notes, index, line } = STATE.card || {};
    if (!card || !notes?.length) return;
    const note = notes[index];
    const label = note.line ? `Line ${note.line}` : (line != null ? `Line ${line}` : "Commentary");
    card.querySelector(".qa-card-label").textContent = notes.length > 1 ? `${label} · ${index + 1} of ${notes.length}` : label;
    card.querySelector(".qa-card-body").innerHTML = note.commentHtml;
    card.querySelector(".qa-card-prev").disabled = index === 0;
    card.querySelector(".qa-card-next").disabled = index === notes.length - 1;
    card.querySelector(".qa-card-nav").hidden = notes.length < 2;
    const anchored = wordsForNote(note.id);
    card.querySelector(".qa-card-missing").hidden = anchored.length > 0;
    markSelected(note.id);
    if (anchored.length) STATE.card.anchor = anchored[0].span;
    positionCard();
  }

  function positionCard() {
    const card = document.getElementById("qa-commentary-popover");
    const anchor = STATE.card?.anchor;
    if (!card || !anchor?.isConnected) return;
    const rect = anchor.getBoundingClientRect();
    const margin = 12;
    const width = card.offsetWidth, height = card.offsetHeight;
    let left = Math.min(Math.max(margin, rect.left), window.innerWidth - width - margin);
    let top = rect.bottom + 10;
    if (top + height > window.innerHeight - margin && rect.top - height - 10 > margin) top = rect.top - height - 10;
    top = Math.min(Math.max(margin, top), window.innerHeight - height - margin);
    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function stepCard(delta) {
    if (!STATE.card) return;
    const next = STATE.card.index + delta;
    if (next < 0 || next >= STATE.card.notes.length) return;
    STATE.card.index = next;
    renderCard();
  }

  function showPopover(target) {
    const entry = commentaryForCurrentReading();
    if (!entry) return;
    const { notes, start, line } = cardNotes(entry, target);
    if (!notes.length) return;
    let card = document.getElementById("qa-commentary-popover");
    if (!card) {
      card = document.createElement("aside");
      card.id = "qa-commentary-popover";
      card.setAttribute("role", "dialog");
      card.setAttribute("aria-label", "Commentary note");
      card.innerHTML = `
        <div class="qa-card-head">
          <span class="qa-card-label"></span>
          <span class="qa-card-nav">
            <button type="button" class="qa-card-prev" aria-label="Previous note on this line">‹</button>
            <button type="button" class="qa-card-next" aria-label="Next note on this line">›</button>
          </span>
          <button type="button" class="qa-card-close" aria-label="Close note">×</button>
        </div>
        <div class="qa-card-body"></div>
        <p class="qa-card-missing" hidden>This note's words are not in the Latin shown here.</p>`;
      card.querySelector(".qa-card-prev").addEventListener("click", () => stepCard(-1));
      card.querySelector(".qa-card-next").addEventListener("click", () => stepCard(1));
      card.querySelector(".qa-card-close").addEventListener("click", closePopover);
      document.body.append(card);
    }
    STATE.card = { notes, index: start, line, anchor: target, opener: target };
    renderCard();
  }

  function closePopover() {
    const card = document.getElementById("qa-commentary-popover");
    const opener = STATE.card?.opener;
    card?.remove();
    STATE.card = null;
    document.getElementById("qa-commentary-panel")?.remove();
    document.querySelectorAll(".qa-commentary-selected").forEach(word=>word.classList.remove("qa-commentary-selected"));
    if (card && opener?.isConnected && card.contains(document.activeElement)) opener.focus();
  }

  function showReadingNotesPopup() {
    const entry = commentaryForCurrentReading();
    if (!entry?.readingNotesHtml) return;

    closeReadingNotesPopup();
    const backdrop = document.createElement("div");
    backdrop.id = "qa-reading-notes-backdrop";
    const popover = document.createElement("aside");
    popover.id = "qa-reading-notes-popover";
    popover.innerHTML = `
      <div class="qa-reading-notes-header">
        <div>
          <div class="qa-commentary-popover-kicker">Notes</div>
          <h3>${escapeHtml(entry.title || STATE.currentKey || "Reading Notes")}</h3>
        </div>
        <button type="button" aria-label="Close notes">×</button>
      </div>
      <div class="qa-reading-notes-body">${entry.readingNotesHtml}</div>
    `;
    document.body.append(backdrop, popover);
    backdrop.addEventListener("click", closeReadingNotesPopup);
    popover.querySelector("button").addEventListener("click", closeReadingNotesPopup);
  }

  function closeReadingNotesPopup() {
    document.getElementById("qa-reading-notes-popover")?.remove();
    document.getElementById("qa-reading-notes-backdrop")?.remove();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function installCardDismiss() {
    document.addEventListener("keydown", (event) => {
      if (!STATE.card) return;
      if (event.key === "Escape") { event.preventDefault(); closePopover(); }
      else if (event.key === "ArrowLeft" && !event.target.closest?.("input,textarea,select,[contenteditable=true]")) { event.preventDefault(); stepCard(-1); }
      else if (event.key === "ArrowRight" && !event.target.closest?.("input,textarea,select,[contenteditable=true]")) { event.preventDefault(); stepCard(1); }
    }, true);
    document.addEventListener("pointerdown", (event) => {
      if (!STATE.card) return;
      if (event.target.closest?.("#qa-commentary-popover, .qa-commentary-word")) return;
      closePopover();
    }, true);
    const follow = () => { if (STATE.card) requestAnimationFrame(positionCard); };
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
  }

  function installClickHandler() {
    document.addEventListener("keydown",event=>{if(STATE.active && (event.key==="Enter"||event.key===" ") && event.target.matches(".qa-commentary-word")){event.preventDefault();event.stopImmediatePropagation();showPopover(event.target);}},true);
    document.addEventListener(
      "click",
      (event) => {
        if (!STATE.active) return;
        const target = event.target.closest(".qa-commentary-word");
        if (!target) {

          return;
        }
        event.preventDefault();
        event.stopPropagation();
        showPopover(target);
      },
      true
    );
  }

  function installStyles() {
    if (document.getElementById("qa-commentary-styles")) return;
    const style = document.createElement("style");
    style.id = "qa-commentary-styles";
    style.textContent = `
      .qa-commentary-word {
        color: rgb(67 56 202);
        text-shadow: 0 0 7px rgba(99, 102, 241, 0.5), 0 0 16px rgba(245, 158, 11, 0.28);
        border-radius: 0.2rem;
        box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.12);
      }
      .dark .qa-commentary-word {
        color: rgb(199 210 254);
        text-shadow: 0 0 8px rgba(129, 140, 248, 0.75), 0 0 18px rgba(251, 191, 36, 0.35);
      }
      .qa-commentary-active .qa-commentary-word {
        cursor: help;
      }
      #qa-commentary-credit {
        position: sticky;
        top: 0;
        z-index: 100001;
        padding: 0.55rem 1rem;
        background: rgb(238 242 255);
        color: rgb(49 46 129);
        border-bottom: 1px solid rgba(99, 102, 241, 0.22);
        box-shadow: 0 8px 22px rgba(28, 25, 23, 0.08);
        font-family: Inter, system-ui, sans-serif;
        font-size: 0.88rem;
        font-weight: 800;
        line-height: 1.25;
        text-align: center;
      }
      .dark #qa-commentary-credit {
        background: rgb(30 27 75);
        color: rgb(224 231 255);
        border-bottom-color: rgba(129, 140, 248, 0.25);
      }
      #qa-commentary-popover {
        position: fixed;
        z-index: 100000;
        width: min(520px, calc(100vw - 32px));
        max-height: min(70vh, 560px);
        overflow: hidden;
        border: 1px solid rgba(120, 113, 108, 0.25);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.98);
        color: rgb(41, 37, 36);
        box-shadow: 0 24px 70px rgba(28, 25, 23, 0.28);
        font-family: Inter, system-ui, sans-serif;
      }
      .dark #qa-commentary-popover {
        background: rgba(28, 25, 23, 0.98);
        color: rgb(245, 245, 244);
        border-color: rgba(214, 211, 209, 0.15);
      }
      #qa-reading-notes-backdrop {
        position: fixed;
        inset: 0;
        z-index: 100000;
        background: rgba(28, 25, 23, 0.38);
        backdrop-filter: blur(2px);
      }
      #qa-reading-notes-popover {
        position: fixed;
        z-index: 100001;
        top: 50%;
        left: 50%;
        display: flex;
        flex-direction: column;
        width: min(760px, calc(100vw - 32px));
        max-height: min(82vh, 720px);
        transform: translate(-50%, -50%);
        overflow: hidden;
        border: 1px solid rgba(120, 113, 108, 0.25);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.99);
        color: rgb(41, 37, 36);
        box-shadow: 0 28px 80px rgba(28, 25, 23, 0.35);
        font-family: Inter, system-ui, sans-serif;
      }
      .dark #qa-reading-notes-popover {
        background: rgba(28, 25, 23, 0.99);
        color: rgb(245, 245, 244);
        border-color: rgba(214, 211, 209, 0.15);
      }
      .qa-reading-notes-header {
        flex: 0 0 auto;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem 1.15rem;
        border-bottom: 1px solid rgba(120, 113, 108, 0.18);
        background: rgba(255, 251, 235, 0.96);
      }
      .dark .qa-reading-notes-header {
        background: rgba(120, 53, 15, 0.42);
      }
      .qa-reading-notes-header h3 {
        margin: 0.15rem 0 0;
        font-family: "EB Garamond", serif;
        font-size: 1.55rem;
        line-height: 1.05;
        font-weight: 800;
      }
      .qa-reading-notes-header button {
        border: 0;
        background: transparent;
        color: inherit;
        font-size: 1.8rem;
        line-height: 1;
        cursor: pointer;
      }
      .qa-reading-notes-body {
        flex: 1 1 auto;
        min-height: 0;
        overflow: auto;
        padding: 1rem 1.2rem 1.2rem;
        font-family: "EB Garamond", serif;
        font-size: 1.18rem;
        line-height: 1.36;
      }
      .qa-reading-notes-body section + section {
        margin-top: 1.1rem;
        padding-top: 1rem;
        border-top: 1px solid rgba(120, 113, 108, 0.2);
      }
      .qa-reading-notes-body h4 {
        margin: 0 0 0.45rem;
        font-size: 1.36rem;
        line-height: 1.1;
        font-weight: 800;
      }
      .qa-reading-notes-body p {
        margin: 0;
      }
      .qa-reading-notes-body p + p {
        margin-top: 0.7rem;
      }
      .qa-reading-notes-body em {
        font-style: italic;
      }
      .qa-commentary-popover-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem 1.1rem;
        border-bottom: 1px solid rgba(120, 113, 108, 0.18);
        background: rgba(238, 242, 255, 0.9);
      }
      .dark .qa-commentary-popover-header {
        background: rgba(49, 46, 129, 0.35);
      }
      .qa-commentary-popover-kicker {
        font-size: 0.66rem;
        text-transform: uppercase;
        letter-spacing: 0.14em;
        font-weight: 800;
        color: rgb(79, 70, 229);
      }
      .qa-commentary-popover-header h3 {
        margin: 0.15rem 0 0;
        font-family: "EB Garamond", serif;
        font-size: 1.6rem;
        line-height: 1;
        font-weight: 800;
      }
      .qa-commentary-popover-header button {
        border: 0;
        background: transparent;
        color: inherit;
        font-size: 1.8rem;
        line-height: 1;
        cursor: pointer;
      }
      .qa-commentary-popover-body {
        max-height: calc(min(70vh, 560px) - 76px);
        overflow: auto;
        padding: 0.85rem 1.1rem 1rem;
      }
      .qa-commentary-popover-body article + article {
        margin-top: 0.85rem;
        padding-top: 0.85rem;
        border-top: 1px solid rgba(120, 113, 108, 0.18);
      }
      .qa-commentary-line {
        margin-bottom: 0.25rem;
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 800;
        color: rgb(120, 113, 108);
      }
      .qa-commentary-popover-body p {
        margin: 0;
        font-family: "EB Garamond", serif;
        font-size: 1.18rem;
        line-height: 1.32;
      }
      .qa-commentary-popover-body strong {
        font-weight: 800;
      }
      .qa-commentary-popover-body em {
        font-style: italic;
      }
      .qa-native-reading-select {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      .qa-reading-picker {
        position: relative;
        width: 100%;
      }
      .qa-reading-picker-button {
        width: 100%;
        min-height: 2.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.5rem 0.75rem;
        border: 1px solid rgb(214 211 209);
        border-radius: 0.375rem;
        background: rgb(250 250 249);
        color: rgb(41 37 36);
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .dark .qa-reading-picker-button {
        border-color: rgb(87 83 78);
        background: rgb(41 37 36);
        color: rgb(245 245 244);
      }
      .qa-reading-picker-button:focus {
        outline: 2px solid rgb(245 158 11);
        outline-offset: 2px;
      }
      .qa-reading-picker-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .qa-reading-picker-icon {
        flex: 0 0 auto;
        color: rgb(120 113 108);
        font-size: 0.8rem;
      }
      .qa-reading-picker-panel {
        position: absolute;
        z-index: 99999;
        top: calc(100% + 0.35rem);
        left: 0;
        right: 0;
        max-height: min(430px, calc(100vh - 180px));
        overflow: hidden;
        border: 1px solid rgba(120, 113, 108, 0.3);
        border-radius: 0.5rem;
        background: rgb(255 255 255);
        box-shadow: 0 18px 45px rgba(28, 25, 23, 0.22);
      }
      .dark .qa-reading-picker-panel {
        background: rgb(28 25 23);
        border-color: rgba(214, 211, 209, 0.18);
      }
      .qa-reading-picker-search {
        width: calc(100% - 1rem);
        margin: 0.5rem;
        padding: 0.45rem 0.6rem;
        border: 1px solid rgb(214 211 209);
        border-radius: 0.375rem;
        background: rgb(250 250 249);
        color: rgb(41 37 36);
        font: inherit;
      }
      .dark .qa-reading-picker-search {
        border-color: rgb(87 83 78);
        background: rgb(41 37 36);
        color: rgb(245 245 244);
      }
      .qa-reading-picker-list {
        max-height: min(350px, calc(100vh - 245px));
        overflow: auto;
        padding: 0.25rem 0;
      }
      .qa-reading-picker-group {
        padding: 0.55rem 0.75rem 0.25rem;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: rgb(120 113 108);
      }
      .qa-reading-picker-option {
        display: block;
        width: 100%;
        padding: 0.48rem 0.75rem;
        border: 0;
        background: transparent;
        color: inherit;
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .qa-reading-picker-option:hover,
      .qa-reading-picker-option:focus,
      .qa-reading-picker-option[aria-selected="true"] {
        background: rgb(254 243 199);
        outline: 0;
      }
      .dark .qa-reading-picker-option:hover,
      .dark .qa-reading-picker-option:focus,
      .dark .qa-reading-picker-option[aria-selected="true"] {
        background: rgba(180, 83, 9, 0.35);
      }
      .qa-reading-picker-empty {
        padding: 0.9rem 0.75rem;
        color: rgb(120 113 108);
      }
    `;
    document.head.appendChild(style);
  }

  function watchApp() {
    let scheduled = false;
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        const key = inferCurrentReading();
        const words = getWordSpans();
        const editorSignature = `${key}:${words.map((span) => span.textContent).join(" ")}`;
        if (editorSignature !== STATE.lastEditorKey || words[0] !== STATE.firstEditorWord) {
          STATE.lastEditorKey = editorSignature;
          STATE.firstEditorWord = words[0];
          closePopover();
          closeReadingNotesPopup();
          updateMode();
        }
        ensureButton();
        ensureNotesButton();
        updateCreditNotice();
        updateDropdownLessonLabels();
        enhanceReadingPicker();
      });
    };
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    schedule();
  }

  function init() {
    installStyles();
    captureSelectedReading();
    installClickHandler();
    installCardDismiss();
    installReadingPickerDismiss();
    watchApp();
    if (window.LATIN_COMMENTARY_PROMISE) {
      window.LATIN_COMMENTARY_PROMISE
        .then((data) => {
          DATA = data || {};
          updateMode();
          updateDropdownLessonLabels();
          enhanceReadingPicker();
        })
        .catch((error) => {
          console.error("Unable to load commentary data.", error);
        });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
