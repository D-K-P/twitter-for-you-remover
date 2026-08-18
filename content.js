(() => {
  "use strict";

  const FOR_YOU_LABEL = "for you";
  const FOLLOWING_LABEL = "following";
  const RETRY_DELAY_MS = 250;
  let updateQueued = false;
  let lastSwitchAttempt = 0;

  function normalizedLabel(element) {
    return (element?.textContent ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function isHomeTimeline() {
    return window.location.pathname === "/home";
  }

  function findTimelineTabs() {
    for (const tabList of document.querySelectorAll('[role="tablist"]')) {
      const tabs = [...tabList.querySelectorAll('[role="tab"]')];
      const forYou = tabs.find((tab) => normalizedLabel(tab) === FOR_YOU_LABEL);
      const following = tabs.find((tab) => normalizedLabel(tab) === FOLLOWING_LABEL);

      if (forYou && following) {
        return { forYou, following };
      }
    }

    return null;
  }

  function enforceFollowingTimeline() {
    updateQueued = false;

    if (!isHomeTimeline()) {
      return;
    }

    const tabs = findTimelineTabs();
    if (!tabs) {
      return;
    }

    const forYouContainer = tabs.forYou.closest('[role="presentation"]') ?? tabs.forYou;
    forYouContainer.style.setProperty("display", "none", "important");
    forYouContainer.setAttribute("aria-hidden", "true");

    if (tabs.forYou.getAttribute("aria-selected") !== "true") {
      return;
    }

    const now = Date.now();
    if (now - lastSwitchAttempt < RETRY_DELAY_MS) {
      return;
    }

    lastSwitchAttempt = now;
    tabs.following.click();
  }

  function queueUpdate() {
    if (updateQueued) {
      return;
    }

    updateQueued = true;
    requestAnimationFrame(enforceFollowingTimeline);
  }

  const observer = new MutationObserver(queueUpdate);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-selected"]
  });

  window.addEventListener("popstate", queueUpdate);
  window.addEventListener("pageshow", queueUpdate);
  queueUpdate();
})();
