/* Sonogen folliculometry folder fix 3.28.0 — loads after the main app */
(function () {
  if (window.__follFolderFix) return;
  window.__follFolderFix = true;

  function $(id) { return document.getElementById(id); }
  function setMsg(id, t) { var el = $(id); if (el) el.textContent = t || ""; }

  function enhanceEditorChrome() {
    var editor = $("f-patient-editor");
    if (!editor || $("f-save-patient")) return;
    var row = editor.querySelector(".btn-row");
    if (!row) return;
    var save = document.createElement("button");
    save.type = "button";
    save.className = "btn-primary";
    save.id = "f-save-patient";
    save.style.width = "auto";
    save.textContent = "Save folder";
    row.insertBefore(save, row.firstChild);
    var msg = document.createElement("p");
    msg.className = "note";
    msg.id = "f-patient-msg";
    msg.style.marginTop = "8px";
    row.parentNode.appendChild(msg);
    var status = $("f-folder-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "note";
      status.id = "f-folder-status";
      status.style.margin = "8px 0 0";
      var list = $("f-patient-list");
      if (list && list.parentNode) list.parentNode.insertBefore(status, list);
    }
    if ($("f-patient-search") && !$("f-clear-search")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-ghost";
      btn.id = "f-clear-search";
      btn.style.width = "auto";
      btn.style.display = "none";
      btn.textContent = "Clear search";
      var field = $("f-new-patient") && $("f-new-patient").parentNode;
      if (field) field.appendChild(btn);
    }
    var del = $("f-delete-patient");
    if (del) del.textContent = "Delete folder";
    var neu = $("f-new-patient");
    if (neu) neu.textContent = "New folder";
  }

  function install() {
    if (typeof fState !== "function" || typeof fSaveState !== "function") {
      setTimeout(install, 200);
      return;
    }
    enhanceEditorChrome();

    /* This file replaces the app's saver, so it must keep the app's record cap:
       without it the trim in index.html never runs and the store grows until
       localStorage throws and the save silently fails. */
    fSaveState = function (s) {
      try {
        if (typeof fTrimStore === "function") {
          var trimmed = fTrimStore(s);
          s = trimmed.store;
          if (trimmed.dropped > 0 && typeof announce === "function") {
            announce(trimmed.dropped + " older folder" + (trimmed.dropped === 1 ? "" : "s") + " removed to stay within this device's storage. Export a backup to keep the full archive.");
          }
        }
        localStorage.setItem(typeof F_STORE !== "undefined" ? F_STORE : "babsinogen.follicle.v2", JSON.stringify(s));
        return true;
      } catch (e) {
        setMsg("f-patient-msg", "Could not save on this device (storage full or blocked).");
        setMsg("f-save-msg", "Could not save on this device (storage full or blocked).");
        return false;
      }
    };

    window.fSavePatientFolder = function () {
      var st = fState();
      var rec = fActive(st);
      if (!rec) { setMsg("f-patient-msg", "Open or create a folder first."); return false; }
      st = fFlushActive();
      rec = fActive(st);
      var label = fPatientLabel(rec);
      if (!(rec.name || rec.mrn || rec.note || (rec.cycle && rec.cycle.cd1))) {
        setMsg("f-patient-msg", "Add a name, a number, a note, or day 1 so this folder can be found later.");
      } else {
        setMsg("f-patient-msg", "Folder saved: " + label + ".");
      }
      if (typeof fSearchQ !== "undefined") fSearchQ = "";
      var se = $("f-patient-search"); if (se) se.value = "";
      renderFolliculometry();
      return true;
    };

    fDeleteActivePatient = function () {
      var st = fState();
      var rec = fActive(st);
      if (!rec) { setMsg("f-patient-msg", "No folder is open to delete."); return; }
      var label = fPatientLabel(rec);
      var n = (rec.scans || []).length;
      /* In-page confirm: the Android WebView has no native dialog. uiConfirm
         is defined by index.html and falls back to window.confirm in tests. */
      var ask = (typeof uiConfirm === "function")
        ? uiConfirm("Delete folder “" + label + "” and its " + n + " scan" + (n === 1 ? "" : "s") + " from this device? This cannot be undone.", "Delete")
        : Promise.resolve(confirm("Delete folder “" + label + "” and its " + n + " scan" + (n === 1 ? "" : "s") + " from this device? This cannot be undone."));
      ask.then(function (ok) {
        if (!ok) return;
        var deadId = rec.id;
        st.records = (st.records || []).filter(function (r) { return r.id !== deadId; });
        st.activeId = null;
        if (!fSaveState(st)) return;
        fWriteIdentity({});
        fWriteCycle(fBlankCycle());
        fClearForm();
        if (typeof fEditingId !== "undefined") fEditingId = null;
        setMsg("f-patient-msg", "Deleted “" + label + "”.");
        setMsg("f-save-msg", "");
        renderFolliculometry();
      });
    };

    fSelectPatient = function (id) {
      var st = fState();
      if (st.activeId && st.activeId !== id) fFlushActive();
      st = fState();
      st.activeId = id || null;
      fSaveState(st);
      if (typeof fEditingId !== "undefined") fEditingId = null;
      if (typeof fSearchQ !== "undefined") fSearchQ = "";
      var se = $("f-patient-search"); if (se) se.value = "";
      var rec = fActive(st);
      if (rec) {
        fWriteIdentity(rec);
        fWriteCycle(rec.cycle || {});
        fClearForm();
        setMsg("f-patient-msg", "Opened “" + fPatientLabel(rec) + "”. Change the name if needed, then Save folder.");
        setMsg("f-save-msg", "");
      } else {
        fWriteIdentity({});
        fWriteCycle(fBlankCycle());
        fClearForm();
        setMsg("f-patient-msg", "");
      }
      renderFolliculometry();
    };

    fCreatePatient = function () {
      fFlushActive();
      var rec = fBlankRecord();
      var st = fState();
      st.records = st.records || [];
      st.records.unshift(rec);
      st.activeId = rec.id;
      fSaveState(st);
      if (typeof fSearchQ !== "undefined") fSearchQ = "";
      var se = $("f-patient-search"); if (se) se.value = "";
      fWriteIdentity(rec);
      fWriteCycle(rec.cycle);
      fClearForm();
      setMsg("f-save-msg", "");
      setMsg("f-patient-msg", "New folder. Type a name or number, then Save folder.");
      renderFolliculometry();
      var el = $("f-name"); if (el) { el.focus(); if (el.select) el.select(); }
    };

    fRenderPatientList = function () {
      var st = fState();
      var q = (typeof fSearchQ !== "undefined" ? fSearchQ : "").trim().toLowerCase();
      var all = (st.records || []).slice().sort(function (a, b) {
        return (b.updatedAt || "").localeCompare(a.updatedAt || "");
      });
      var rows = all;
      if (q) {
        rows = all.filter(function (r) {
          if (r.id === st.activeId) return true;
          return fRecordHaystack(r).indexOf(q) !== -1;
        });
      }
      var countEl = $("f-patient-count");
      if (countEl) countEl.textContent = all.length ? String(all.length) : "";
      var clearBtn = $("f-clear-search");
      if (clearBtn) clearBtn.style.display = q ? "inline-block" : "none";
      var statusEl = $("f-folder-status");
      var editor = $("f-patient-editor");
      var heading = $("f-patient-heading");
      var rec = fActive(st);
      if (editor) editor.style.display = rec ? "block" : "none";
      if (heading && rec) heading.textContent = fPatientLabel(rec);
      var ws = $("f-workspace");
      if (ws) ws.style.display = rec ? "block" : "none";
      if (statusEl) {
        if (rec) statusEl.textContent = "Open now: " + fPatientLabel(rec) + ". Use Save folder after changing the name.";
        else if (all.length) statusEl.textContent = all.length + " folder" + (all.length === 1 ? "" : "s") + " on this device. Open one to resume.";
        else statusEl.textContent = "No folders yet. Create a folder, enter a name, then Save folder.";
      }
      if (!all.length) {
        set("f-patient-list", '<p class="empty">No folders yet. Tap New folder, enter a name or number, then Save folder.</p>');
        return;
      }
      if (!rows.length) {
        set("f-patient-list", '<p class="empty">No folder matches. Clear search to see all folders.</p>');
        return;
      }
      set("f-patient-list", rows.map(function (r) {
        var n = (r.scans || []).length;
        var last = n && r.scans[n - 1] && r.scans[n - 1].date ? r.scans[n - 1].date : "no scans";
        var meta = [];
        if (r.cycle && r.cycle.cd1) meta.push("Day 1 " + r.cycle.cd1);
        if (r.cycle && r.cycle.type) meta.push(r.cycle.type);
        meta.push(n + " scan" + (n === 1 ? "" : "s"));
        meta.push("last " + last);
        var isOn = r.id === st.activeId;
        return '<div class="log-entry f-row' + (isOn ? " f-on" : "") + '" data-fopen="' + fEsc(r.id) + '" role="button" tabindex="0">' +
          '<div class="log-entry-top"><span class="log-entry-title">' + fEsc(fPatientLabel(r)) +
          (isOn ? ' <span class="chip">Open</span>' : "") + '</span>' +
          '<span class="log-entry-date">' + fEsc((r.updatedAt || "").slice(0, 10)) + '</span></div>' +
          '<div class="note" style="margin:0;">' + fEsc(meta.join(" · ")) + (r.note ? " · " + fEsc(r.note) : "") + '</div>' +
          '<div class="log-entry-actions"><button type="button" data-fopen="' + fEsc(r.id) + '">' +
          (isOn ? "Open now" : "Resume / edit") + '</button></div></div>';
      }).join(""));
      function openFrom(el) {
        var id = el.getAttribute("data-fopen");
        if (id) fSelectPatient(id);
      }
      document.querySelectorAll("[data-fopen]").forEach(function (b) {
        b.addEventListener("click", function (ev) { ev.stopPropagation(); openFrom(b); });
      });
      document.querySelectorAll(".log-entry.f-row").forEach(function (row) {
        row.addEventListener("click", function () { openFrom(row); });
        // The row is a custom button: give it the keyboard behaviour too.
        row.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") {
            ev.preventDefault();
            openFrom(row);
          }
        });
      });
    };

    var saveBtn = $("f-save-patient");
    if (saveBtn && !saveBtn.__bound) {
      saveBtn.__bound = true;
      saveBtn.addEventListener("click", function () { window.fSavePatientFolder(); });
    }
    var clearSearch = $("f-clear-search");
    if (clearSearch && !clearSearch.__bound) {
      clearSearch.__bound = true;
      clearSearch.addEventListener("click", function () {
        if (typeof fSearchQ !== "undefined") fSearchQ = "";
        var se = $("f-patient-search"); if (se) se.value = "";
        fRenderPatientList();
      });
    }
    ["f-name", "f-mrn", "f-pnote"].forEach(function (id) {
      var el = $(id);
      if (!el || el.__follDebounce) return;
      el.__follDebounce = true;
      var t = null;
      el.addEventListener("input", function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () { fFlushActive(); fRenderPatientList(); }, 400);
      });
    });

    if (typeof renderFolliculometry === "function") renderFolliculometry();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
  setTimeout(install, 500);
  setTimeout(install, 1500);
})();
