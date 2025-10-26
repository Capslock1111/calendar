"use strict"
const currentDate = new Date();
let events = [
    {
        id: 1,
        name: "1123123123",
        date: new Date(currentDate.getFullYear(), currentDate.getMonth(), 5),
        tag: "personal",
        description: "3"
    }
]
let event = {
    id: 0,
    name: "",
    date: "",
    tag: "",
    description: ""
}


const eventName = document.querySelector("#event-title");
const eventDate = document.querySelector("#event-date");
const eventTag = document.querySelector("#event-category");
const eventDesc = document.querySelector("#event-description");
const addEvent = document.querySelector('#add-event');
const calendarDays = document.querySelector('#calendar-days');
const currentMounthElement = document.querySelector('#current-month');
const prevMounthBtn = document.querySelector('#prev-month');
const nextMounthBtn = document.querySelector('#next-month');
const eventModal = document.querySelector('#event-modal');
const closeModalBtn = document.querySelector('#close-modal');


console.log(currentDate);

function renderCalendar() {
    currentMounthElement.textContent = currentDate.toLocaleDateString('us-US', {
        month: "long",
        year: "numeric"
    })
    console.log(currentMounthElement.textContent);

    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const daysInMonth = lastDay.getDate();
    console.log(firstDay);
    console.log(lastDay);
    console.log(daysInMonth);
    const firstDayIndex = firstDay.getDay();
    console.log(firstDayIndex);
    const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
    console.log(prevMonthLastDay);

    for (let i = firstDayIndex - 1; i >= 0; i--) {
        console.log(i);
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day other-month'
        dayElement.innerHTML = `<div class='day-number'>${prevMonthLastDay - i}</div>`;
        calendarDays.appendChild(dayElement);
    }
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        // Проверка, является ли дата текущей
        if (currentDate.getFullYear() === today.getFullYear() &&
            currentDate.getMonth() === today.getMonth() &&
            i === today.getDate()) {
            dayElement.classList.add('today');
        }
        dayElement.innerHTML = `
                        <div class="day-number">${i}</div>
                    `;
        const dayEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.getDate() === i &&
                eventDate.getMonth() === currentDate.getMonth() &&
                eventDate.getFullYear() === currentDate.getFullYear();
        });
        dayEvents.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = `event ${event.tag}`;
            eventElement.textContent = event.name;
            // eventElement.addEventListener('click', () => showEventDetails(event));
            dayElement.appendChild(eventElement);
        });
        calendarDays.appendChild(dayElement);
    }
    // Рендерим следующий месяц
    const totalCells = 42; // 6 рядов x 7 столбцов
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
renderCalendar()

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
