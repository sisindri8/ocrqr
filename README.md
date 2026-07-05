OCRQR – OCR & QR Code Processing System
📌 Project Overview

OCRQR is a full-stack web application that extracts text from images using Optical Character Recognition (OCR) and decodes QR codes to retrieve embedded information.

The system allows users to upload images or QR codes, automatically processes the content, and returns structured data through REST APIs. The extracted information can also be stored and retrieved from a database.

This project demonstrates practical implementation of Java backend development using Spring Boot, REST API design, and database integration.

🚀 Features

Image upload for OCR processing

Automatic text extraction from images

QR code scanning and decoding

RESTful API architecture

Data storage using PostgreSQL

Backend built using Spring Boot

API testing support via Postman

Clean layered architecture (Controller → Service → Repository)

🏗️ Tech Stack
Backend

Java

Spring Boot

Spring Data JPA

REST APIs

Database

PostgreSQL

Tools

Maven

Postman

Git

IntelliJ / Eclipse

Optional Integrations

OCR Library (e.g., Tesseract)

QR Code decoding library

📂 Project Structure
OCRQR
│
├── controller
│     └── Handles REST API requests
│
├── service
│     └── Business logic for OCR and QR processing
│
├── repository
│     └── Database operations using Spring Data JPA
│
├── model
│     └── Entity classes mapped to database tables
│
├── config
│     └── Configuration files
│
└── resources
      └── application.properties
⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/ocrqr.git
2️⃣ Navigate to Project Directory
cd ocrqr
3️⃣ Configure Database

Update application.properties

spring.datasource.url=jdbc:postgresql://localhost:5432/ocrqr
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
4️⃣ Run the Application
mvn spring-boot:run

Application will start at:

http://localhost:8080
📡 API Endpoints
Upload Image for OCR
POST /api/ocr/upload

Description:
Uploads an image and extracts text from it.

Scan QR Code
POST /api/qr/scan

Description:
Decodes a QR code and returns the embedded data.

Get Extracted Records
GET /api/data

Description:
Fetch stored OCR or QR scan results.

🧪 Testing APIs

You can test the APIs using:

Postman

cURL

Swagger (optional)

Example using curl:

curl -X POST http://localhost:8080/api/ocr/upload
📈 Future Improvements

Add authentication using Spring Security

Implement file storage system

Add Swagger API documentation

Deploy using Docker

Integrate Grafana & Prometheus monitoring

👨‍💻 Author

Sisindri

Java Backend Developer
Passionate about building scalable backend systems using Spring Boot and Java.
