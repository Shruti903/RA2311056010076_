# Notification System Design

## 1. Overview

The Campus Notification System is a frontend application built using React to display and manage notifications related to campus activities such as events, placements, and results. The system provides a clean and user-friendly interface to view, filter, and prioritize notifications efficiently.

---

## 2. Features Implemented

### 2.1 View All Notifications

* Displays all available notifications fetched from the API.
* Each notification shows:

  * Type (Event, Result, Placement)
  * Message
  * Timestamp

---

### 2.2 Priority Notifications (Top N)

* Displays the top 10 most important notifications.
* Priority is determined based on:

  * Recency (latest notifications first)
  * Sorting by timestamp
* Ensures users see the most relevant updates first.

---

### 2.3 Filter Notifications

* Users can filter notifications by type:

  * Event
  * Result
  * Placement
* Filtering is implemented on the frontend to ensure reliability even when API filtering is unavailable.

---

### 2.4 Read / Unread Functionality

* Notifications are initially marked as unread.
* When a user clicks a notification:

  * It is marked as read.
  * UI updates dynamically (color change).
* Read state is managed using React state in the parent component.

---

### 2.5 Logging Middleware

* A custom logging middleware is implemented.
* Logs are generated for:

  * API calls
  * User interactions
  * Errors
* Log format includes:

  * Stack
  * Level
  * Package
  * Message

---

## 3. Architecture

The application follows a modular structure:

```
src/
│
├── components/
│   └── NotificationCard.js
│
├── pages/
│   ├── Home.js
│   ├── Priority.js
│   └── Filter.js
│
├── hooks/
│   └── useNotifications.js
│
├── services/
│   └── api.js
│
├── middleware/
│   └── logger.js
```

---

## 4. Data Flow

1. UI triggers data fetch using custom hook (`useNotifications`).
2. Hook calls API via `api.js`.
3. API returns notifications or fallback data.
4. Data is stored in component state.
5. Components render notifications dynamically.

---

## 5. Error Handling

* API failures are handled gracefully.
* Fallback mock data is used if API fails.
* Errors are logged using logging middleware.
* Loading state is displayed using a spinner.

---

## 6. UI/UX Design

* Built using Material UI components.
* Clean card-based layout.
* Color-coded notification types.
* Hover effects for better interactivity.
* Responsive design for desktop and mobile views.

---

## 7. Assumptions

* Users are already authenticated (as per requirements).
* API may not always be reliable; hence fallback data is used.
* Read/unread state is maintained only during session.

---

## 8. Future Enhancements

* Persistent read/unread state using localStorage or backend.
* Real-time notifications using WebSockets.
* Pagination for large datasets.
* User-specific notification preferences.
* Search functionality.

---

## 9. Conclusion

The system successfully implements all required features including notification display, prioritization, filtering, logging, and user interaction handling. The modular architecture ensures scalability and maintainability, making it suitable for real-world deployment.
