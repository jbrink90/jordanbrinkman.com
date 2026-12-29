const NAV_BAR = document.getElementById("navBar");
const NAV_LIST = document.getElementById("navList");
const HERO_HEADER = document.getElementById("heroHeader");
const HAMBURGER_BTN = document.getElementById("hamburgerBtn");
const NAV_LINKS = Array.from(document.querySelectorAll(".nav_list-link"));
const SERVICE_BOXES = document.querySelectorAll(".service-card_box");
const ACTIVE_LINK_CLASS = "active";
const BREAKPOINT = 576;

let currentServiceBG = null;
let currentActiveLink = document.querySelector(".nav_list-link.active");

document.getElementById("copyright-year").textContent = new Date().getFullYear();

// Modal utility functions
const openModal = (modalId, contentId) => {
  const modal = document.getElementById(modalId);
  const content = document.getElementById(contentId);
  modal.style.display = "flex";
  content.style.display = "flex";
};

const closeModal = (modalId, contentId) => {
  const modal = document.getElementById(modalId);
  const content = document.getElementById(contentId);
  modal.style.display = "none";
  content.style.display = "none";
};

// Resume listeners
document.getElementById("resume_closeBtn").addEventListener("click", () => {
  closeModal("resumeModal", "resume_modal_content");
});
document.getElementById("resumeLink").addEventListener("click", () => {
  openModal("resumeModal", "resume_modal_content");
});
document.getElementById("resumeButton").addEventListener("click", () => {
  openModal("resumeModal", "resume_modal_content");
});

// Portfolio listeners
document.getElementById("portfolio_closeBtn").addEventListener("click", () => {
  closeModal("portfolioModal", "portfolio_modal_content");
});
document.getElementById("portfolioLink").addEventListener("click", () => {
  openModal("portfolioModal", "portfolio_modal_content");
});

// Combined window click listener for both modals
window.addEventListener("click", (e) => {
  const resumeModal = document.getElementById("resumeModal");
  const portfolioModal = document.getElementById("portfolioModal");
  
  if (e.target === resumeModal) {
    closeModal("resumeModal", "resume_modal_content");
  }
  if (e.target === portfolioModal) {
    closeModal("portfolioModal", "portfolio_modal_content");
  }
});

document.getElementById("send_mail_btn").addEventListener("click", (event) => {
  event.preventDefault();

  var mailtoString = "mailto:jordan@jordanbrinkman.com?subject=Website%20Connect";
  mailtoString += "&body=Hello%20Jordan,%0D%0A%0D%0A";

  if (document.getElementById('contactDescriptionTxt').value != "") {
    mailtoString += document.getElementById('contactDescriptionTxt').value;
  } else {
    mailtoString += "I%20am%20interested%20in%20connecting%20with%20you.";
  }

  if (document.getElementById('contactNameTxt').value != "") {
    mailtoString += "%0D%0A%0D%0AThanks,%20" + document.getElementById('contactNameTxt').value;
  }
  var mailLink = document.createElement('a');
  mailLink.href = mailtoString;
  mailLink.style.display = 'none';
  mailLink.target = "_blank";
  document.body.appendChild(mailLink);
  mailLink.click();
});

// Remove the active state once the breakpoint is reached
const resetActiveState = () => {
  NAV_LIST.classList.remove("active");
  Object.assign(NAV_LIST.style, {
    height: null,
  });
  Object.assign(document.body.style, {
    overflowY: null,
  });
};

//Add padding to the header to make it visible because navbar has a fixed position.
const addPaddingToHeroHeaderFn = () => {
  const NAV_BAR_HEIGHT = NAV_BAR.getBoundingClientRect().height;
  const HEIGHT_IN_REM = NAV_BAR_HEIGHT / 10;

  // If hamburger button is active, do not add padding
  if (NAV_LIST.classList.contains("active")) {
    return;
  }
  Object.assign(HERO_HEADER.style, {
    paddingTop: HEIGHT_IN_REM + "rem",
  });
};

addPaddingToHeroHeaderFn();
window.addEventListener("resize", () => {
  addPaddingToHeroHeaderFn();

  // When the navbar is active and the window is being resized, remove the active state once the breakpoint is reached
  if (window.innerWidth >= BREAKPOINT) {
    addPaddingToHeroHeaderFn();
    resetActiveState();
  }
});

// As the user scrolls, the active link should change based on the section currently displayed on the screen.
window.addEventListener("scroll", () => {
  const sections = Array.from(document.getElementsByTagName("section")); // Convert to an array

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const NAV_BAR_HEIGHT = NAV_BAR.getBoundingClientRect().height;

    if (window.scrollY >= sectionTop - NAV_BAR_HEIGHT) {
      const ID = section.getAttribute("id");
      const LINK = NAV_LINKS.find((link) => link.href.includes("#" + ID)); // Use find() instead of filter()[0]

      if (LINK) {
        // Ensure the link exists before modifying classes
        currentActiveLink.classList.remove(ACTIVE_LINK_CLASS);
        LINK.classList.add(ACTIVE_LINK_CLASS);
        currentActiveLink = LINK;
      }
    }
  });
});

// Shows & hide navbar on smaller screen
HAMBURGER_BTN.addEventListener("click", () => {
  NAV_LIST.classList.toggle("active");
  if (NAV_LIST.classList.contains("active")) {
    Object.assign(document.body.style, {
      overflowY: "hidden",
    });
    Object.assign(NAV_LIST.style, {
      height: "100vh",
    });
    return;
  }
  Object.assign(NAV_LIST.style, {
    height: 0,
  });
  Object.assign(document.body.style, {
    overflowY: null,
  });
});

// When navbar link is clicked, reset the active state
NAV_LINKS.forEach((link) => {
  link.addEventListener("click", () => {
    resetActiveState();
    link.blur();
  });
});

// Handles the hover animation on services section
SERVICE_BOXES.forEach((service) => {
  const moveBG = (x, y) => {
    Object.assign(currentServiceBG.style, {
      left: x + "px",
      top: y + "px",
    });
  };
  service.addEventListener("mouseenter", (e) => {
    if (currentServiceBG === null) {
      currentServiceBG = service.querySelector(".service-card_bg");
    }
    moveBG(e.clientX, e.clientY);
  });
  service.addEventListener("mousemove", (e) => {
    const LEFT = e.clientX - service.getBoundingClientRect().left;
    const TOP = e.clientY - service.getBoundingClientRect().top;
    moveBG(LEFT, TOP);
  });
  service.addEventListener("mouseleave", () => {
    const IMG_POS = service.querySelector(".service-card_illustration");
    const LEFT =
      IMG_POS.offsetLeft + currentServiceBG.getBoundingClientRect().width;
    const TOP =
      IMG_POS.offsetTop + currentServiceBG.getBoundingClientRect().height;

    moveBG(LEFT, TOP);
    currentServiceBG = null;
  });
});

// Handles smooth scrolling
new SweetScroll({
  trigger: ".nav_list-link",
  easing: "easeOutQuint",
  offset: NAV_BAR.getBoundingClientRect().height - 80,
});
