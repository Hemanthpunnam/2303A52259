# Campus Notifications System Design

## Overview

The Campus Notifications System is designed to get, show and sort notifications from the Affordmed Evaluation API. The Campus Notifications System uses ReactJS and Material UI to make a simple and easy to use interface for looking at campus announcements.

---

## Architecture

The application is made up of parts:

### Components

1. **App Component**

* This is the part of the application.

* It connects to the API.

* It manages the application state using React Hooks.

* It. Shows the notifications.

2. **FilterBar Component**

* This part lets users sort notifications by type.

* The types of notifications are:

* Event

* Result

* Placement

3. **NotificationCard Component**

* This part shows the details of each notification.

* It shows the type, message and time of the notification.

---

## Data Retrieval

The Campus Notifications System gets notifications from the Affordmed Evaluation API using Axios.

### Authentication

First the Campus Notifications System gets an access token using the Client ID and Client Secret. Then it adds the token to the Authorization header for all notification requests.

### API Flow

1. The Campus Notifications System connects to the evaluation service.

2. It gets a Bearer Access Token.

3. It sends a request to the Notifications API with the token.

4. It gets the notifications data.

5. It shows the notifications in the interface.

---

## State Management

The Campus Notifications System uses React Hooks to manage the state:

### useState

This is used to manage:

* The list of notifications

* The selected filter

* The loading state

* The error state

### useEffect

This is used to:

* Get notifications when the component loads.

* Update the data when the filters are changed.

---

## Filtering Strategy

The Campus Notifications System can sort notifications by type.

### Supported Filters

* Event

* Result

* Placement

* All Notifications

The Campus Notifications System sorts the notifications on the client side using JavaScript.

### Time Complexity

O(n)

where n is the number of notifications.

---

## Priority Notification Logic

The Campus Notifications System uses a priority system to highlight notifications.

### Priority Order

1. Placement

2. Result

3. Event

If two notifications are the type the latest one is shown first based on the time.

### Sorting Logic

Priority Weight:

* Placement = 3

* Result = 2

* Event = 1

Sorting Criteria:

1. Priority Weight (Descending)

2. Time (Descending)

### Time Complexity

Sorting:

O(n log n)

Filtering:

O(n)

---

## Error Handling

The Campus Notifications System handles errors for:

* requests

* API failures

* Network issues

* Empty notification responses

It shows error messages to users using Material UI Alert components.

---

## Loading State

The Campus Notifications System shows a loading spinner while getting data from the API to make the interface better and give feedback to users.

---

## Scalability Considerations

For a number of notifications:

* The Campus Notifications System can add pagination.

* It can add scrolling.

* It can cache notifications using storage.

* It can keep priority notifications using a Min Heap or Priority Queue.

### Heap-Based Optimization

For keeping the notifications:

* Adding a notification → O(log N)

* Removing the priority → O(log N)

* Getting the notifications → O(N log N)

This way the Campus Notifications System can handle real-time notifications efficiently.

---

## Security

* The Campus Notifications System sends access tokens using Bearer Authentication.

* It does not show credentials in the interface.

* It uses authenticated HTTP requests, for API communication.

---

## Technologies Used

* ReactJS

* Material UI

* Axios

* JavaScript

* React Hooks

---

##

The Campus Notifications System is an efficient way to manage campus notifications. It supports API communication, client-side sorting, priority-based notification ordering, loading and error handling and a scalable architecture that can be improved in the future. The Campus Notifications System is designed to make it easy for users to look at campus announcements.