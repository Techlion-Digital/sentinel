**SENTINEL**

Cybersecurity Dashboard

This project is written in React with a Python FastAPI and PostgreSQL DB, all containerized on a Linux VPS. 

We're using Rechart in order to show the data from the endpoints. 

There is also a python worker which manipulates the data every second in order to simulate an ever changing, live dashboard. 

The data is manipulated in the backend endpoints, and React is polling those endpoints. 

- FUTURE UPDATES 
It doesn't make sense beyond this demonstration to make so many API requests, this is meant as an example to show a full stack solution. However, if data like this was ever changing and was meant to be viewed in a way that shows consistent real time changes, I would change this to a subscription type architecture, or a web socket. 