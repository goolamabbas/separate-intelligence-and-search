document.querySelectorAll('button[data-copy-target]').forEach((copyButton) => {
  const copyLabel = [...copyButton.childNodes];
  const isUrl = copyButton.dataset.copyKind === 'url';
  copyButton.addEventListener('click', async () => {
    const target = document.getElementById(copyButton.dataset.copyTarget);
    const status = document.getElementById(copyButton.dataset.statusTarget);
    if (!target || !status) return;
    status.textContent = 'Copying…';
    let timer;
    try {
      await Promise.race([
        navigator.clipboard.writeText(target.textContent),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Clipboard unavailable')), 1000); })
      ]);
      status.textContent = isUrl
        ? 'Copied URL. Paste it into your app’s custom MCP settings.'
        : 'Copied. Paste it into a fresh chat with your search provider enabled.';
      copyButton.textContent = 'Copied ✓';
    } catch {
      copyButton.replaceChildren(...copyLabel);
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = isUrl
        ? 'URL selected. Use your browser’s Copy command.'
        : 'Prompt selected. Use your browser’s Copy command.';
    } finally {
      clearTimeout(timer);
    }
  });
});

// Add the same accessible copy interaction to source-derived skill installation prompts.
document.querySelectorAll('.skill-copy pre').forEach((pre) => {
  const wrap = document.createElement('div');
  wrap.className = 'copy-box';
  const bar = document.createElement('div');
  bar.className = 'copy-bar';
  const label = document.createElement('span');
  label.textContent = 'INSTALL PROMPT';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-example';
  button.textContent = 'Copy prompt ⧉';
  const status = document.createElement('p');
  status.className = 'example-copy-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  bar.append(label, button);
  pre.before(wrap);
  wrap.append(bar, pre);
  wrap.after(status);
  button.addEventListener('click', async () => {
    let timer;
    try {
      await Promise.race([
        navigator.clipboard.writeText(pre.textContent),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Clipboard unavailable')), 1000); })
      ]);
      status.textContent = 'Copied. Paste it into any app or agent with local file access.';
      button.textContent = 'Copied ✓';
    } catch {
      button.textContent = 'Copy prompt ⧉';
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Prompt selected. Use your browser’s Copy command.';
    } finally {
      clearTimeout(timer);
    }
  });
});

// Expand the collapsed skill install drawer whenever someone jumps to #quick-install.
const openInstallDrawer = () => {
  const drawer = document.getElementById('quick-install');
  if (drawer && drawer.tagName === 'DETAILS') drawer.open = true;
};
if (location.hash === '#quick-install') openInstallDrawer();
document.querySelectorAll('a[href="#quick-install"]').forEach((link) => {
  link.addEventListener('click', openInstallDrawer);
});

// Accessible tab switching with roving tabindex, arrow keys, and hash deep-linking.
const activateTab = (group, targetId, focusTab = false) => {
  if (!group) return;
  group.querySelectorAll('[role="tab"]').forEach((btn) => {
    const active = btn.dataset.tabTarget === targetId;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.setAttribute('tabindex', active ? '0' : '-1');
    if (active && focusTab) btn.focus();
  });
  group.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
};

document.querySelectorAll('[data-tab-group]').forEach((group) => {
  const tabs = [...group.querySelectorAll('[role="tab"]')];
  tabs.forEach((btn, idx) => {
    btn.setAttribute('tabindex', btn.getAttribute('aria-selected') === 'true' ? '0' : '-1');
    btn.addEventListener('click', () => activateTab(group, btn.dataset.tabTarget));
    btn.addEventListener('keydown', (ev) => {
      let next = null;
      if (ev.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (ev.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else if (ev.key === 'Home') next = 0;
      else if (ev.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        ev.preventDefault();
        activateTab(group, tabs[next].dataset.tabTarget, true);
      }
    });
  });
});

const activateFromHash = () => {
  const hash = location.hash.slice(1);
  if (!hash) return;
  const el = document.getElementById(hash);
  if (!el) return;
  const group = el.closest('[data-tab-group]');
  if (!group) return;
  if (el.getAttribute('role') === 'tab' && el.dataset.tabTarget) {
    activateTab(group, el.dataset.tabTarget);
  } else if (el.getAttribute('role') === 'tabpanel') {
    activateTab(group, el.id);
  }
};
activateFromHash();
window.addEventListener('hashchange', activateFromHash);

// Clicking "Run this test" pre-selects the matching prompt tab before scrolling.
document.querySelectorAll('[data-select-prompt]').forEach((link) => {
  link.addEventListener('click', () => {
    const promptGroup = document.querySelector('[data-tab-group="prompts"]');
    activateTab(promptGroup, link.dataset.selectPrompt);
  });
});
