Christensen & Cohen Wedding Website

Project Description: 
This is a wedding management web application developed using HTML, CSS, JavaScript, Node.js, Express, and MongoDB. The website allows invited guests to log in, submit RSVPs, select gifts from a wedding registry, and view wedding information.


1. Required Software
Before running the project, install the following software:
- Node.js (https://nodejs.org/en/download/)
- MongoDB Community Server (https://www.mongodb.com/try/download/community)

2. Install Project Dependencies
Download and extract source.zip.
Open a terminal and navigate to the extracted project directory.
Run:
```
npm ci
```

This installs all required Node.js packages, including:

- express
- express-session
- mongodb

The node_modules directory will be generated automatically.

3. Initialize the Database
Ensure MongoDB is running locally at:
```
mongodb://127.0.0.1:27017
```
Run:
```
node seed.js
```

This initializes the weddingDB database and sets up the following three collections:

- users
- rsvps
- registry

The script populates the initial guest list and registry items.

The expected output includes:

```
Database successfully initialized!
Guests processed: 88
Registry items processed: 15
```

Note: The seed script can be run again without resetting existing RSVPs or gift reservations.

4. Start the Server
Run:
```
node server.js
```
The expected terminal output is:
```
Connected to MongoDB
Server running at http://localhost:8080
```

5. Access the Website
Open a web browser and navigate to: http://localhost:8080

Because the website uses a predetermined guest list, the following information can be used to test the application:

- First Name: Gillian
- Last Name: Lyons
- Side: Bride
- *Plus One Allowed: Yes*

For a second guest, to test for functionality and whether login information is saved, you can use:

- First Name: Mike
- Last Name: Lyons
- Side: Bride
- *Plus One Allowed: No*

6. Stopping the Application
Press Ctrl+C in the terminal running the Node.js server.
Stored RSVP and registry data will remain in MongoDB after the application is stopped.
*Note: if server is not stopped but user exits webpage after logging in, when they try to return to
http://localhost:8080, it will automatically take them to http://localhost:8080/home.html without needing to login on device again. If server is stopped and started again, they will have to login again, although RSVP and registry data is still saved*
