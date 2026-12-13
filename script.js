
const translations = {

    en: {
        home: "Home",
        services: "Services",
        about: "About us",
        contact: "Contact",

        heroLabel: "Digital solutions for business",

        heroTitle:
            "Technology that works for your business.",

        heroDescription:
            "Simplify your daily operations and improve customer communication with NexBot.",

        getInTouch: "Get in touch",
        explore: "Explore services",

        servicesTitle: "What we do",

        servicesDescription:
            "Practical digital solutions designed around your business.",

        service1: "Chatbots",

        service1Description:
            "Improve customer communication with automated responses and digital assistants.",

        service2: "Automation",

        service2Description:
            "Reduce repetitive tasks and make your everyday business processes more efficient.",

        service3: "Custom solutions",

        service3Description:
            "Get digital tools and integrations tailored to your specific requirements.",

        learnMore: "Learn more ↗",

        aboutTitle:
            "Less complexity. More possibilities.",

        aboutDescription:
            "NexBot focuses on making modern technology accessible and useful for businesses. Our approach is simple: understand your needs and build solutions that make a difference.",

        contactTitle:
            "Let's discuss your project.",

        contactDescription:
            "Have a question or a project in mind? Send us a message.",

        emailUs: "Email us",
        formTitle: "Send a message",

        name: "Full name",
        email: "Email address",
        phone: "Phone number (optional)",
        message: "Message",

        namePlaceholder: "Your name",

        messagePlaceholder:
            "Tell us about your project...",

        consent:
            "I agree to NexBot and FormSubmit processing my contact details to respond to my inquiry.",

        send: "Send message ↗",
        sending: "Sending...",
        rights: "All rights reserved.",
        backToTop: "Back to top ↑",

        themeLabel: "Switch theme",
        menuLabel: "Menu"
    },

    ka: {
        home: "მთავარი",
        services: "სერვისები",
        about: "ჩვენ შესახებ",
        contact: "კონტაქტი",

        heroLabel:
            "ციფრული გადაწყვეტილებები ბიზნესისთვის",

        heroTitle:
            "ტექნოლოგია, რომელიც მუშაობს თქვენი ბიზნესისთვის.",

        heroDescription:
            "გაამარტივეთ ყოველდღიური პროცესები და გააუმჯობესეთ მომხმარებელთან კომუნიკაცია NexBot-ის დახმარებით.",

        getInTouch: "დაგვიკავშირდით",
        explore: "იხილეთ სერვისები",

        servicesTitle: "რას ვაკეთებთ",

        servicesDescription:
            "თქვენს ბიზნესზე მორგებული პრაქტიკული ციფრული გადაწყვეტილებები.",

        service1: "ჩატბოტები",

        service1Description:
            "გააუმჯობესეთ მომხმარებელთან კომუნიკაცია ავტომატური პასუხებისა და ციფრული ასისტენტების დახმარებით.",

        service2: "ავტომატიზაცია",

        service2Description:
            "შეამცირეთ განმეორებადი სამუშაო და გახადეთ ყოველდღიური ბიზნესპროცესები უფრო ეფექტური.",

        service3: "ინდივიდუალური გადაწყვეტილებები",

        service3Description:
            "მიიღეთ თქვენს საჭიროებებზე მორგებული ციფრული ხელსაწყოები და ინტეგრაციები.",

        learnMore: "გაიგეთ მეტი ↗",

        aboutTitle:
            "ნაკლები სირთულე. მეტი შესაძლებლობა.",

        aboutDescription:
            "NexBot-ის მიზანია თანამედროვე ტექნოლოგიები ბიზნესისთვის ხელმისაწვდომი და სასარგებლო გახადოს. ჩვენი მიდგომა მარტივია: გავიგოთ თქვენი საჭიროებები და შევქმნათ ეფექტური გადაწყვეტილებები.",

        contactTitle:
            "განვიხილოთ თქვენი პროექტი.",

        contactDescription:
            "გაქვთ შეკითხვა ან პროექტის იდეა? გამოგვიგზავნეთ შეტყობინება.",

        emailUs: "მოგვწერეთ",
        formTitle: "შეტყობინების გაგზავნა",

        name: "სახელი და გვარი",
        email: "ელფოსტა",
        phone: "ტელეფონის ნომერი (არასავალდებულო)",
        message: "შეტყობინება",

        namePlaceholder: "თქვენი სახელი",

        messagePlaceholder:
            "მოგვიყევით თქვენი პროექტის შესახებ...",

        consent:
            "ვეთანხმები NexBot-ისა და FormSubmit-ის მიერ ჩემი საკონტაქტო მონაცემების დამუშავებას ჩემს შეტყობინებაზე პასუხის გასაცემად.",

        send: "გაგზავნა ↗",
        sending: "იგზავნება...",
        rights: "ყველა უფლება დაცულია.",
        backToTop: "ზემოთ დაბრუნება ↑",

        themeLabel: "თემის შეცვლა",
        menuLabel: "მენიუ"
    }
};


// SAVED PREFERENCES

function getPreference(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Continue if browser storage is unavailable.
    }
}

let currentLanguage = getPreference("nexbot-language", "en");
let currentTheme = getPreference("nexbot-theme", "light");

const languageButton = document.getElementById("language");
const themeButton = document.getElementById("theme");
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");

const form = document.getElementById("contact-form");
const submitButton = form.querySelector(".submit");


// LANGUAGE SWITCHER

function setLanguage(language) {

    currentLanguage = language === "ka" ? "ka" : "en";

    document.documentElement.lang = currentLanguage;

    const dictionary = translations[currentLanguage];

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }

    });

    document.querySelectorAll("[data-placeholder]").forEach(element => {

        const key = element.dataset.placeholder;

        if (dictionary[key]) {
            element.placeholder = dictionary[key];
        }

    });

    languageButton.textContent =
        currentLanguage === "en" ? "ქართული" : "English";

    themeButton.setAttribute(
        "aria-label",
        dictionary.themeLabel
    );

    menuButton.setAttribute(
        "aria-label",
        dictionary.menuLabel
    );

    document.title = currentLanguage === "ka"
        ? "NexBot — ციფრული გადაწყვეტილებები"
        : "NexBot — Digital Solutions";

    if (submitButton.disabled) {
        submitButton.textContent = dictionary.sending;
    }

    savePreference("nexbot-language", currentLanguage);
}

languageButton.addEventListener("click", () => {

    setLanguage(
        currentLanguage === "en" ? "ka" : "en"
    );

});


// LIGHT AND DARK MODE

function setTheme(theme) {

    currentTheme = theme === "dark" ? "dark" : "light";

    document.documentElement.dataset.theme = currentTheme;

    themeButton.textContent =
        currentTheme === "dark" ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-pressed",
        String(currentTheme === "dark")
    );

    savePreference("nexbot-theme", currentTheme);
}

themeButton.addEventListener("click", () => {

    setTheme(
        currentTheme === "light" ? "dark" : "light"
    );

});


// MOBILE MENU

function closeMenu() {

    navigation.classList.remove("open");

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// CONTACT FORM

form.addEventListener("submit", () => {

    submitButton.disabled = true;

    submitButton.textContent =
        translations[currentLanguage].sending;

});

window.addEventListener("pageshow", () => {

    submitButton.disabled = false;

    submitButton.textContent =
        translations[currentLanguage].send;

});


// INITIALIZE WEBSITE

document.getElementById("year").textContent =
    new Date().getFullYear();

setLanguage(currentLanguage);
setTheme(currentTheme);
