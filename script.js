const titles = {
    dashboard: "Dashboard Overview",
    business: "Business Onboarding",
    content: "AI Content Studio",
    campaign: "Campaign Planner",
    analytics: "Performance Analytics & AI Coach"
};

// Dashboard navigation
function showTab(tab) {
    document.querySelectorAll(".tab-page").forEach(page => {
        page.classList.remove("active-page");
    });

    document.querySelectorAll(".nav").forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(tab).classList.add("active-page");

    const nav = document.querySelector(`[data-tab="${tab}"]`);
    if (nav) nav.classList.add("active");

    document.getElementById("pageTitle").textContent = titles[tab];
}

document.querySelectorAll(".nav").forEach(button => {
    button.addEventListener("click", () => {
        showTab(button.dataset.tab);
    });
});

// Business profile
document.getElementById("businessForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const business = {
        name: document.getElementById("businessName").value,
        category: document.getElementById("category").value,
        location: document.getElementById("location").value,
        vibe: document.getElementById("vibe").value,
        description: document.getElementById("description").value
    };

    localStorage.setItem("marketMateBusiness", JSON.stringify(business));

    const result = document.getElementById("businessResult");
    result.classList.remove("hidden");
    result.innerHTML = `
        <h3>✓ Business Profile Saved!</h3>
        <p><b>Name:</b> ${escapeHTML(business.name)}</p>
        <p><b>Category:</b> ${escapeHTML(business.category)}</p>
        <p><b>Location:</b> ${escapeHTML(business.location)}</p>
        <p>Your business profile is ready for marketing.</p>
    `;
});

// Load previously saved business
const savedBusiness = localStorage.getItem("marketMateBusiness");

if (savedBusiness) {
    const business = JSON.parse(savedBusiness);
    document.getElementById("businessName").value = business.name;
    document.getElementById("category").value = business.category;
    document.getElementById("location").value = business.location;
    document.getElementById("vibe").value = business.vibe;
    document.getElementById("description").value = business.description;
}

// Safe text display
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Demo content generator
function generateContent() {
    const product = document.getElementById("product").value.trim();
    const platform = document.getElementById("platform").value;
    const language = document.getElementById("language").value;
    const type = document.getElementById("contentType").value;

    if (!product) {
        alert("Please enter your product or service first!");
        return;
    }

    const business = JSON.parse(localStorage.getItem("marketMateBusiness") || "{}");
    const name = business.name || "Our Business";

    let output = "";

    if (language === "Hindi") {
        if (type === "Hashtags") {
            output = "#व्यापार #ऑफर #खरीदारी #लोकलशॉप #स्पेशल";
        } else if (type === "WhatsApp Broadcast") {
            output = `नमस्ते! 🌸\n\n${name} पर आपके लिए खास ऑफर!\nहमारा ${product} जरूर आजमाएं।\nआज ही ऑर्डर करें!\n\nधन्यवाद ❤️`;
        } else {
            output = `✨ आपके लिए कुछ खास!\n\n${product} अब ${name} पर उपलब्ध है!\nस्वाद, गुणवत्ता और खुशी का शानदार अनुभव।\n\nआज ही विजिट करें! ❤️`;
        }
    } else if (language === "Kannada") {
        if (type === "Hashtags") {
            output = "#ನಮ್ಮಅಂಗಡಿ #ವಿಶೇಷಆಫರ್ #ಖರೀದಿ #ಸ್ಥಳೀಯವ್ಯಾಪಾರ";
        } else {
            output = `ನಮಸ್ಕಾರ! 🌸\n\n${name} ನಲ್ಲಿ ನಿಮಗಾಗಿ ವಿಶೇಷ!\n${product} ಈಗ ಲಭ್ಯವಿದೆ.\n\nಇಂದೇ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಆರ್ಡರ್ ಮಾಡಿ! ❤️`;
        }
    } else {
        if (type === "Hashtags") {
            output = `#${product.replace(/[^a-zA-Z0-9]/g, "")} #LocalBusiness #ShopLocal #SpecialOffer #MarketMateAI #SmallBusiness`;
        } else if (type === "WhatsApp Broadcast") {
            output = `Hello! 🌸\n\nSomething special is waiting for you at ${name}!\n\nTry our ${product} today and enjoy a wonderful experience.\n\nOrder now and share the happiness! ❤️`;
        } else if (type === "Special Promotional Offer") {
            output = `🎉 SPECIAL OFFER ALERT!\n\nGet ready to enjoy ${product} at ${name}!\n\nLimited-time special deal. Visit us today and don't miss out!\n\nOffer conditions apply.`;
        } else {
            output = `✨ Make your day extra special!\n\nDiscover ${product} at ${name}!\n\nQuality, happiness and a wonderful experience are waiting for you.\n\nVisit us today! ❤️\n\n#ShopLocal #${product.replace(/\s/g, "")} #SpecialOffer`;
        }
    }

    document.getElementById("generatedText").textContent = output;
    document.getElementById("contentResult").classList.remove("hidden");
}

// Copy generated content
function copyContent() {
    const text = document.getElementById("generatedText").textContent;

    navigator.clipboard.writeText(text)
        .then(() => alert("Content copied successfully!"))
        .catch(() => alert("Copy was not available. Please select and copy the text."));
}

// Demo promotional offers
function generateOffer() {
    const goal = document.getElementById("goal").value;

    const offers = {
        "Increase Sales": "🔥 Try a 15% discount on selected products to encourage more purchases.",
        "Attract New Customers": "🎁 Offer a first-purchase discount to welcome new customers.",
        "Increase Weekend Footfall": "🎉 Launch a Buy 2 Get 1 Free weekend special.",
        "Clear Old Stock": "🛍️ Create a limited-time clearance sale on selected products.",
        "Reward Regular Customers": "❤️ Give loyal customers a special loyalty discount or reward."
    };

    const result = document.getElementById("offerResult");
    result.textContent = offers[goal];
    result.classList.remove("hidden");
}

// Seven-day campaign calendar
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const plans = [
    "Product introduction post",
    "Behind-the-scenes video",
    "Customer review or testimonial",
    "Special offer announcement",
    "Instagram Reel promotion",
    "Weekend combo offer",
    "Thank-you post and feedback"
];

function generateCalendar() {
    const calendar = document.getElementById("calendar");

    calendar.innerHTML = days.map((day, index) => `
        <div class="day">
            <b>${day}</b>
            <p>${plans[index]}</p>
        </div>
    `).join("");
}

generateCalendar();

// Demo AI optimization coach
function getTips() {
    const tips = [
        "📱 Post more short videos and Reels to improve customer reach.",
        "🎯 Target college students with affordable combo offers during evening hours.",
        "🎟️ Use limited-time coupon codes to encourage customers to purchase.",
        "💬 Share WhatsApp promotions to reconnect with existing customers.",
        "📊 Compare campaign results weekly and focus on the content that performs best."
    ];

    const result = document.getElementById("tipsResult");

    result.innerHTML = `
        <h3>Recommended Improvements</h3>
        ${tips.slice(0, 3).map((tip, index) =>
            `<p>${index + 1}. ${tip}</p>`
        ).join("<br>")}
    `;

    result.classList.remove("hidden");
}

// CSV analytics import
function loadCSV() {
    const fileInput = document.getElementById("csvFile");
    const message = document.getElementById("csvMessage");
    const file = fileInput.files[0];

    if (!file) {
        message.textContent = "Please select a CSV file first.";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        try {
            const lines = event.target.result.trim().split(/\r?\n/);
            const headers = lines[0].split(",").map(h => h.trim().toLowerCase());

            const values = lines[1].split(",").map(v => v.trim());

            const data = {};
            headers.forEach((header, index) => {
                data[header] = values[index];
            });

            if (!("reach" in data) ||
                !("engagement" in data) ||
                !("redemptions" in data) ||
                !("sales_lift" in data)) {
                throw new Error("Required columns are missing.");
            }

            document.getElementById("reach").textContent = data.reach;
            document.getElementById("engagement").textContent = data.engagement + "%";
            document.getElementById("redemptions").textContent = data.redemptions;
            document.getElementById("sales").textContent = data.sales_lift + "%";

            message.textContent = "✓ Analytics imported successfully!";
        } catch (error) {
            message.textContent = "Invalid CSV. Please check the required column names.";
        }
    };

    reader.readAsText(file);
}