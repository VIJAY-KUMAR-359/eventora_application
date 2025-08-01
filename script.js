function preloadDefaultEvents() {
    const existingEvents = JSON.parse(localStorage.getItem("events"));
    if (!existingEvents || existingEvents.length === 0) {
        const sampleEvents = [{
                title: "Tech Summit 2025",
                venue: "Auditorium A",
                date: "2025-08-15",
                time: "10:00",
                description: "A national-level tech event with guest speakers, workshops, and exhibitions.",
                organizer: "Global Tech Institute",
                contact: "techsummit@globaltech.com"
            },
            {
                title: "Startup Expo",
                venue: "Innovation Hub",
                date: "2025-08-20",
                time: "09:00",
                description: "Pitch your startup ideas, meet investors, and attend growth workshops.",
                organizer: "Startup Network",
                contact: "info@startupexpo.com"
            },
            {
                title: "Music Fiesta",
                venue: "Open Air Grounds",
                date: "2025-09-05",
                time: "17:00",
                description: "An evening of music, food stalls, and cultural performances.",
                organizer: "XYZ University",
                contact: "events@xyzuniv.edu"
            }
        ];
        localStorage.setItem("events", JSON.stringify(sampleEvents));
    }
}


function getStoredEvents() {
    return JSON.parse(localStorage.getItem('events')) || [];
}

function displayEvents(filteredEvents = getStoredEvents()) {
    const container = document.getElementById("eventList");
    container.innerHTML = "";

    filteredEvents.forEach((event, index) => {
        container.innerHTML += `
      <div class="event-card">
        <h2>${event.title}</h2>
        <p><strong>Venue:</strong> ${event.venue}</p>
        <p><strong>Date:</strong> ${event.date} ${event.time}</p>
        <p><strong>Organizer:</strong> ${event.organizer}</p>
        <p><strong>Contact:</strong> ${event.contact}</p>
        <p>${event.description}</p>
        <button onclick="registerForEvent(${index})">Register</button>
      </div>
    `;
    });
}

function registerForEvent(eventIndex) {
    const events = getStoredEvents();
    const selectedEvent = events[eventIndex];

    const registeredEvents = JSON.parse(localStorage.getItem("registeredEvents")) || [];

    // Check for duplicates
    const alreadyRegistered = registeredEvents.some(
        e => e.title === selectedEvent.title && e.date === selectedEvent.date
    );

    if (alreadyRegistered) {
        alert("You have already registered for this event.");
        return;
    }

    registeredEvents.push(selectedEvent);
    localStorage.setItem("registeredEvents", JSON.stringify(registeredEvents));

    alert("✅ Successfully registered for the event!");
}


function searchEvents() {
    const keyword = document.getElementById("searchBar").value.toLowerCase();

    const filtered = getStoredEvents().filter(event =>
        event.title.toLowerCase().includes(keyword) ||
        event.venue.toLowerCase().includes(keyword)
    );

    displayEvents(filtered);
}


// Initial render
window.onload = () => {
    preloadDefaultEvents(); // 👈 this line ensures demo events show up if none exist
    displayEvents(); // render the events to home page
};