document.addEventListener('DOMContentLoaded', function () {
    // Current date
    let currentDate = new Date();

    // Sample events data
    let events = [
        {
            id: 1,
            title: 'Team Meeting',
            date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 5),
            category: 'work',
            description: 'Weekly team meeting to discuss project progress.'
        },
        {
            id: 2,
            title: 'Dentist Appointment',
            date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8),
            category: 'personal',
            description: 'Regular dental checkup at 2:00 PM.'
        },
        {
            id: 3,
            title: 'Birthday Party',
            date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 12),
            category: 'social',
            description: "John's birthday celebration at his place."
        },
        {
            id: 4,
            title: 'Project Deadline',
            date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 18),
            category: 'work',
            description: 'Final submission for the client project.'
        },
        {
            id: 5,
            title: 'Yoga Class',
            date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 22),
            category: 'personal',
            description: 'Weekly yoga session at the community center.'
        }
    ];

    // DOM Elements
    const calendarDays = document.getElementById('calendar-days');
    const currentMonthElement = document.getElementById('current-month');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const addEventBtn = document.getElementById('add-event');
    const eventModal = document.getElementById('event-modal');
    const closeModalBtn = document.getElementById('close-modal');

    // Render calendar
    function renderCalendar() {
        // Clear previous calendar
        calendarDays.innerHTML = '';

        // Set current month text
        currentMonthElement.textContent = currentDate.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        });

        console.log(currentDate, currentMonthElement.textContent)

        // Get first day of month and number of days
        const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        console.log(firstDay, lastDay, daysInMonth);

        // Get day of week for first day (0 = Sunday, 6 = Saturday)
        const firstDayIndex = firstDay.getDay();
        console.log(firstDayIndex);

        // Get last day of previous month
        const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
        console.log(prevMonthLastDay);

        // Previous month days
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            // console.log(i);
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day other-month';
            dayElement.innerHTML = `
                        <div class="day-number">${prevMonthLastDay - i}</div>
                    `;
            calendarDays.appendChild(dayElement);
        }

        // Current month days
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';

            // Check if this is today
            if (currentDate.getFullYear() === today.getFullYear() &&
                currentDate.getMonth() === today.getMonth() &&
                i === today.getDate()) {
                dayElement.classList.add('today');
            }

            dayElement.innerHTML = `
                        <div class="day-number">${i}</div>
                    `;

            // Add events for this day
            const dayEvents = events.filter(event => {
                const eventDate = new Date(event.date);
                return eventDate.getDate() === i &&
                    eventDate.getMonth() === currentDate.getMonth() &&
                    eventDate.getFullYear() === currentDate.getFullYear();
            });

            dayEvents.forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.className = `event ${event.category}`;
                eventElement.textContent = event.title;
                eventElement.addEventListener('click', () => showEventDetails(event));
                dayElement.appendChild(eventElement);
            });

            calendarDays.appendChild(dayElement);
        }

        // Next month days
        const totalCells = 42; // 6 rows x 7 columns
        const nextMonthDays = totalCells - (firstDayIndex + daysInMonth);

        for (let i = 1; i <= nextMonthDays; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day other-month';
            dayElement.innerHTML = `
                        <div class="day-number">${i}</div>
                    `;
            calendarDays.appendChild(dayElement);
        }
    }

    // Show event details in modal
    function showEventDetails(event) {
        document.getElementById('modal-event-title').textContent = event.title;
        document.getElementById('modal-event-date').textContent = event.date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('modal-event-category').textContent =
            event.category.charAt(0).toUpperCase() + event.category.slice(1);
        // console.log(event.category.charAt(0).toUpperCase());
        document.getElementById('modal-event-description').textContent =
            event.description || 'No description provided.';

        eventModal.style.display = 'flex';
    }

    // Add new event
    function addNewEvent() {
        const title = document.getElementById('event-title').value;
        const date = document.getElementById('event-date').value;
        const category = document.getElementById('event-category').value;
        const description = document.getElementById('event-description').value;

        console.log(date);

        if (!title || !date) {
            alert('Please fill in at least the event title and date.');
            return;
        }

        const newEvent = {
            id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
            title: title,
            date: new Date(date),
            category: category,
            description: description
        };

        events.push(newEvent);

        // Clear form
        document.getElementById('event-title').value = '';
        document.getElementById('event-date').value = '';
        document.getElementById('event-category').value = 'work';
        document.getElementById('event-description').value = '';

        // Re-render calendar
        renderCalendar();

        alert('Event added successfully!');
    }

    // Обработчики событий
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    addEventBtn.addEventListener('click', addNewEvent);

    closeModalBtn.addEventListener('click', () => {
        eventModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === eventModal) {
            eventModal.style.display = 'none';
        }
    });

    // Set today's date as default in the form
    document.getElementById('event-date').valueAsDate = new Date();

    // Initial render
    renderCalendar();
});


// const oneDate = document.querySelector('#one');
// const eventOne = document.querySelector('#eventOne');
// const eventDiv = document.querySelector('#onediv');
// const modal = document.querySelector('.modalboss');
// const closeModal = document.querySelector('#modalClose');
// const modalTextOne = document.querySelector('#modalTextOne');
// const modalTextTwo = document.querySelector('#modalTextTwo');
// const modalTextThree = document.querySelector('#modalTextThree');
// const modalTextFour = document.querySelector('#modalTextFour');

// addEvent.addEventListener('click', function () {
//     let event = {

//     }
//     let eventId = 1;
//     event.name = eventName.value;
//     event.date = eventDate.value;
//     event.tag = eventTag.value;
//     event.description = eventDesc.value;

//     console.log(event);

//     localStorage.setItem(eventId, JSON.stringify(event));

//     let eventEl = `<p id=${eventId}>${JSON.parse(localStorage.getItem(eventId)).name}</p>`;

//     eventDiv.innerHTML += eventEl;

//     modalTextOne.textContent = JSON.parse(localStorage.getItem(eventId)).name;
//     modalTextTwo.textContent = JSON.parse(localStorage.getItem(eventId)).date;
//     modalTextThree.textContent = JSON.parse(localStorage.getItem(eventId)).tag;
//     modalTextFour.textContent = JSON.parse(localStorage.getItem(eventId)).description;

//     console.log(JSON.parse(localStorage.getItem(eventId)));
//     // eventOne.textContent = JSON.parse(localStorage.getItem(eventId)).name;
//     eventId++;
// })

// eventDiv.addEventListener('click', function () {
//     modal.classList.add("modalshow");
// })
// closeModal.addEventListener('click', function () {
//     modal.classList.remove("modalshow");
// })
