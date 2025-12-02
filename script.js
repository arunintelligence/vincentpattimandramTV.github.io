// ---------------- Random Motivational Quotes ----------------
const quotes = [
    "Believe in yourself!",
    "Every step counts!",
    "Motivation comes from action!",
    "Dream big and work hard!",
    "Success starts with determination!",
    "Your future is created by what you do today!",
    "Push yourself, because no one else will!"
];

// Generate a random quote
function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}

// Generate a new quote whenever called
function generateNewQuote() {
    generateQuote();
}

// ---------------- Videos Page ----------------
const videos = {
    shorts: [
        { id: "VIDEO_ID1", title: "Short Video 1", date: "2025-11-01", views: 1200 },
        { id: "VIDEO_ID2", title: "Short Video 2", date: "2025-11-15", views: 450 },
        { id: "VIDEO_ID3", title: "Short Video 3", date: "2025-10-20", views: 2300 }
    ],
    live: [
        { id: "VIDEO_ID4", title: "Live Session 1", date: "2025-09-01", views: 8000 },
        { id: "VIDEO_ID5", title: "Live Session 2", date: "2025-10-10", views: 4500 }
    ],
    playlist: [
        { id: "VIDEO_ID6", title: "Playlist Video 1", date: "2025-08-15", views: 12000 },
        { id: "VIDEO_ID7", title: "Playlist Video 2", date: "2025-07-20", views: 9500 }
    ]
};

let currentCategory = 'shorts';
let currentSort = 'popular';

function showCategory(category) {
    currentCategory = category;

    // Toggle category visibility
    document.querySelectorAll('.video-category').forEach(div => div.classList.remove('active'));
    document.getElementById(category).classList.add('active');

    // Toggle active category button
    document.querySelectorAll('.tabs:first-of-type .tab-button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Display videos & generate a new quote
    displayVideos();
    generateNewQuote();
}

function sortVideos(sortBy) {
    currentSort = sortBy;

    // Toggle active sort button
    document.querySelectorAll('#sortTabs .tab-button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    displayVideos();
}

function displayVideos() {
    const gridId = currentCategory + 'Grid';
    const grid = document.getElementById(gridId);
    let list = [...videos[currentCategory]];

    // Sort videos
    if(currentSort === 'popular') {
        list.sort((a,b) => b.views - a.views);
    } else if(currentSort === 'latest') {
        list.sort((a,b) => new Date(b.date) - new Date(a.date));
    } else if(currentSort === 'oldest') {
        list.sort((a,b) => new Date(a.date) - new Date(b.date));
    }

    grid.innerHTML = '';
    list.forEach(v => {
        const iframe = document.createElement('iframe');
        iframe.width = "420";
        iframe.height = "315";
        iframe.src = `https://www.youtube.com/embed/${v.id}`;
        iframe.title = v.title;
        iframe.frameBorder = "0";
        iframe.allowFullscreen = true;
        grid.appendChild(iframe);
    });
}

// ---------------- Initialize ----------------
window.onload = () => {
    displayVideos();
    generateQuote();  // Show initial quote
};
