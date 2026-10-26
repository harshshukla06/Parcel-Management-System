# Parcel Management System

A full-stack Parcel Management System with an **Angular frontend** and a
**Spring Boot backend**. The backend uses Spring Data JPA and an H2
database.

## Project structure

``` text
done and final2/
├── Backend/       # Spring Boot application (Maven)
└── Frontend/      # Angular application (npm)
```

## Prerequisites

Install the following before running the project:

-   **Java 17 or newer**. The backend log shows Java 21 and compilation
    with Java release 17.
-   **Apache Maven** (unless the `Backend` folder includes `mvnw.cmd`).
-   **Node.js and npm**.
-   A web browser.

Check your installations:

``` powershell
java -version
mvn -version
node -v
npm -v
```

## 1. Run the backend (Spring Boot)

Open a PowerShell terminal and navigate to the backend directory:

``` powershell
cd "path\to\done and final2\Backend"
```

Use the Maven wrapper if the project contains `mvnw.cmd`:

``` powershell
.\mvnw.cmd spring-boot:run
```

Otherwise, run:

``` powershell
mvn spring-boot:run
```

The backend should start at:

-   Base URL: `http://localhost:8081`
-   H2 Console: `http://localhost:8081/h2-console`

Keep this terminal open while using the application.

### H2 database connection

The startup log reports this JDBC URL:

``` text
jdbc:h2:./data/parcel_db
```

Open the H2 Console and enter the JDBC URL above. Use the username and
password configured in
`Backend/src/main/resources/application.properties` or `application.yml`
(if credentials are configured there).

> **Note:** Opening `http://localhost:8081/` may show a Whitelabel 404
> page if the application does not define a route for `/`. This does not
> by itself mean the backend failed to start. Use the API endpoints
> defined in the controller classes, or the Swagger UI URL below if
> Swagger is configured.

Try Swagger UI at `http://localhost:8081/swagger-ui/index.html` if the
project includes the Springdoc/Swagger dependency.

## 2. Run the frontend (Angular)

Open a **second** PowerShell terminal. Navigate to the frontend
directory:

``` powershell
cd "path\to\done and final2\Frontend"
```

Confirm that `package.json` exists in this directory, then install
dependencies:

``` powershell
npm install
```

Start the Angular development server:

``` powershell
npx ng serve
```

Open the URL printed in the terminal. The default Angular development
URL is usually:

``` text
http://localhost:4200
```

Keep both frontend and backend terminals running.

## 3. Use the application

1.  Start the backend and wait until the logs say the application has
    started.
2.  Start the Angular frontend.
3.  Open the frontend URL, usually `http://localhost:4200`.
4.  If pages load but data does not, check the browser developer console
    and confirm that the frontend API base URL points to
    `http://localhost:8081` (or to the configured backend URL).

## Troubleshooting

### `npm install` says `package.json` cannot be found

Run npm commands from the `Frontend` directory, not the project root.
Check the folder contents:

``` powershell
dir
```

If `package.json` is missing, locate it before running `npm install`.

### `mvn` is not recognized

Ensure Maven's `bin` directory is added to the Windows `Path`, then
close and reopen PowerShell:

``` text
C:\Program Files\apache-maven-3.10.0\bin
```

Check with:

``` powershell
mvn -version
```

### The backend URL shows a Whitelabel Error Page / 404

A 404 at `http://localhost:8081/` commonly means there is no controller
mapped to `/`. Check the controller mappings for valid API routes. If
available, try `http://localhost:8081/swagger-ui/index.html`.

### npm reports audit vulnerabilities

Inspect the details first:

``` powershell
npm audit
```

Avoid `npm audit fix --force` unless you have reviewed the proposed
changes; it may introduce breaking dependency updates.

### Hibernate logs a schema warning for `customer_feedback.feedback_id`

The startup log showed H2 rejecting a Hibernate `ALTER COLUMN` operation
for `customer_feedback.feedback_id`. The application nevertheless
continued starting in that log. Test feedback-related functionality and
review the entity mapping and existing database schema if that feature
fails. Do not delete or reset the database unless you are comfortable
losing its data.

## Notes

-   Backend port observed in the startup log: **8081**.
-   Frontend development port: typically **4200**, unless configured
    otherwise.
-   Actual API routes, login credentials, and environment-specific
    settings should be confirmed from the project's controller classes
    and configuration files.
