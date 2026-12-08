# Christensen & Cohen Wedding Website

## Project Description

This is a wedding management web application developed using HTML, CSS, JavaScript, Node.js, Express, and MongoDB. The website allows invited guests to log in, submit RSVPs, select gifts from a wedding registry, and view wedding information.

## 1. Required Software

Before running the project, install the following software:

### Node.js

Download and install the LTS version of Node.js (22 or newer recommended):

https://nodejs.org/en/download/

Verify the installation by running:

```
node -v
npm -v
```

### MongoDB Community Server

Download MongoDB Community Server (version 8.0 recommended):

https://www.mongodb.com/try/download/community

**For macOS:**

Install Homebrew if it is not already installed:

https://brew.sh/

Then run the following commands in the terminal:

```
brew tap mongodb/brew
brew install mongodb-community@8.0
brew services start mongodb-community@8.0
```

If Homebrew reports outdated Xcode Command Line Tools, update them before continuing.

**For Windows:**

1. Download the MongoDB Community Server MSI installer.
2. Run the installer.
3. Select the Complete installation option.
4. Enable the Install MongoDB as a Service option.
5. Complete the installation.

Ensure MongoDB is running before starting the application.

## 2. Install Project Dependencies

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

## 3. Initialize the Database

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

The seed script can be run again without resetting existing RSVPs or gift reservations.

## 4. Start the Server

Run:

```
node server.js
```

Alternatively, run:

```
npm start
```

The expected terminal output is:

```
Connected to MongoDB
Server running at http://localhost:8080
```

## 5. Access the Website

Open a web browser and navigate to:

http://localhost:8080

Because the website uses a predetermined guest list, the following information can be used to test the application:

- First Name: Gillian
- Last Name: Lyons
- Side: Bride
- Plus One Allowed: Yes

## 6. Application Features

### User Module

- Guest-list authentication
- Login and logout
- Session management
- Restricted access to authenticated pages

### RSVP Module

- Attendance confirmation
- Plus-one selection based on invitation permissions
- Dietary restrictions
- Song requests
- Updating previously submitted RSVPs

### Registry Module

- Viewing available wedding gifts
- Selecting and reserving gifts
- Preventing duplicate gift reservations
- Persistently storing registry selections
- Allowing multiple guests to select monetary gifts

## 7. Stopping the Application

Press Ctrl+C in the terminal running the Node.js server.

On macOS, MongoDB can optionally be stopped by running:

```
brew services stop mongodb-community@8.0
```

Stored RSVP and registry data will remain in MongoDB after the application is stopped.

## 8. Troubleshooting

If the application cannot connect to MongoDB, verify that the MongoDB service is running and listening on port 27017.

If a Node.js dependency is missing, run:

```
npm ci
```

If login fails for an invited guest, verify that the database was initialized by running:

```
node seed.js
```