const $ = (selector) => document.querySelector(selector);

function visible(element) {
  if (!element || element.hidden) return false;
  const style = getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden";
}

function goBack() {
  // Close the top-most native dialog first, just like Android's Back action.
  const dialogs = [...document.querySelectorAll("dialog[open]")];
  if (dialogs.length) {
    dialogs[dialogs.length - 1].close();
    return true;
  }

  const notification = $("#notificationDialog");
  if (notification && !notification.hidden) {
    notification.hidden = true;
    return true;
  }

  // Inbox: return from a conversation to the inbox list, then leave the inbox.
  const inbox = $("#inboxApp");
  if (inbox && visible(inbox)) {
    if (inbox.classList.contains("chat-open")) {
      $("#inboxBack")?.click();
    } else {
      $("#inboxClose")?.click();
    }
    return true;
  }

  // Legacy direct chat view.
  if (document.body.classList.contains("inchat") && visible($("#chat"))) {
    $("#back")?.click();
    return true;
  }

  // Profile and secondary sections already expose the page-back control.
  const pageBack = $("#pageBackButton");
  if (pageBack && visible(pageBack)) {
    pageBack.click();
    return true;
  }

  // If a non-home tab is active, return to Home.
  const activePage = document.querySelector('[data-page].active');
  if (activePage && activePage.dataset.page !== "home") {
    document.querySelector('[data-page="home"]')?.click();
    return true;
  }

  return false;
}

// Keep one in-app history entry so Android/browser Back is handled inside the app.
function armBackEntry() {
  try {
    history.pushState({ jogajogBackEntry: true }, "", location.href);
  } catch (_) {
    // Some embedded browsers may disable History API writes.
  }
}

window.addEventListener("popstate", () => {
  goBack();
  armBackEntry();
});

// Also support Escape on devices/keyboards without native dialog handling.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.querySelector("dialog[open]")) return;
  goBack();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", armBackEntry, { once: true });
} else {
  armBackEntry();
}
