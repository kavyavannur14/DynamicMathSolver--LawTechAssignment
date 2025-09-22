LawTech Backend Developer Assignment:

Project Overview
This is a Node.js and Express application built to solve the backend developer assignment. The application provides an API that dynamically generates HTML solutions for two types of math problems (Trigonometry and Compound Interest) based on pre-defined templates.

The API is designed to be flexible, providing two distinct problem solutions for each category as required by the deliverables.

Prerequisites
Node.js (v18 or higher recommended)

npm (Node Package Manager)

Installation & Setup
Clone or Unzip the Project:
Extract the LawTechProject.zip file to your desired location.

Navigate to the Project Directory:
Open a terminal and cd into the LawTechProject folder.

cd path/to/LawTechProject

Install Dependencies:
Run the following command to install the necessary packages (Express, EJS) listed in package.json.

npm install

Running the Application
Once the dependencies are installed, you can start the server with the following command:

npm start

You will see a confirmation message in the terminal, and the server will be running on http://localhost:5000.

Note: The server runs on port 5000 to avoid potential conflicts with other applications that may use the default port 3000.

API Endpoints & Testing
This is a backend API and should be tested with an API client like Postman or Thunder Client. All endpoints require a POST request.

Template 1: Trigonometry Solutions
Problem 1 (7, 24, 25 Triplet)
URL: http://localhost:5000/solve/trigonometry

Method: POST

Problem 2 (5, 12, 13 Triplet)
URL: http://localhost:5000/solve/trigonometry?problem=2

Method: POST

Template 2: Compound Interest Solutions
Problem 1 (Principal: 12000)
URL: http://localhost:5000/solve/compound-interest

Method: POST

Problem 2 (Principal: 5000 - The Example Problem)
URL: http://localhost:5000/solve/compound-interest?problem=2

Method: POST

Deliverables:
Solutions
The four required screenshots of the rendered output can be found in the /screenshots directory.