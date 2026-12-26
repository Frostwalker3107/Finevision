# SQLite and JPA Configuration

## 1. Overview

This configuration establishes SQLite as the application's persistent database and configures Spring Data JPA and Hibernate to interact with it.

The database is stored locally on the user's machine, making it suitable for Finevision's desktop application architecture.

## 2. Technology Stack

- Java 21
- Spring Boot 4.1.3
- Spring Data JPA
- Hibernate ORM
- SQLite
- Xerial SQLite JDBC Driver
- HikariCP
- Flyway Database Migration

## 3. Package Structure

```text
com.finevision.backend
└── config
    ├── ApplicationPaths.java
    ├── DataSourceConfig.java
    └── JpaConfig.java
```

## 4. Database Storage Configuration

The application uses the `FINEVISION_DATA_DIR` environment variable to determine its data directory.

If the environment variable is not configured, the application uses the default directory:

```text
${user.home}/.finevision
```

### Directory Structure

```text
Finevision/
├── database/
│   └── finevision.db
│
├── logs/
│
└── backup/
    ├── database/
    └── logs/
```

All application directories are created automatically when the application starts.

### Environment Variable

```properties
FINEVISION_DATA_DIR=D:/Finevision
```

The environment variable allows the database location to be changed without modifying application code.

## 5. ApplicationPaths

`ApplicationPaths` centralizes application storage locations.

Responsibilities:

- Resolve the application data directory.
- Resolve the database file location.
- Resolve the logs directory.
- Resolve backup directories.
- Create required directories automatically.
- Provide reusable paths to other application components.

This avoids hardcoding storage paths across the application.

## 6. DataSourceConfig

`DataSourceConfig` configures the SQLite database connection.

### SQLite Configuration

| Configuration | Value |
|---|---|
| Database | SQLite |
| JDBC Driver | Xerial SQLite JDBC |
| Database file | finevision.db |
| Connection Pool | HikariCP |
| Pool name | FineVisionSQLitePool |
| Maximum pool size | 1 |
| Foreign keys | Enabled |
| Journal mode | WAL |
| Synchronous mode | NORMAL |
| Busy timeout | 5000 ms |

### Important Decisions

**Foreign Key Enforcement**

SQLite foreign key enforcement is enabled to maintain relational integrity between database tables.

**Write-Ahead Logging (WAL)**

WAL mode improves read/write concurrency and provides better behavior for a desktop application.

**HikariCP**

HikariCP manages database connections. A conservative pool size of one connection is used initially because SQLite supports only one active writer at a time.

The pool configuration can be adjusted later based on actual application workload.

## 7. JpaConfig

`JpaConfig` enables Spring Data JPA auditing.

```java
@Configuration(proxyBeanMethods = false)
@EnableJpaAuditing
public class JpaConfig {
}
```

This enables automatic management of audit fields inherited from `AuditEntity`.

The following fields are managed automatically:

- `createdOn`: Records when an entity is created.
- `updatedOn`: Records when an entity is last modified.

## 8. application.properties

The following properties configure the application:

```properties
spring.application.name=finevision

# Application storage
finevision.data-directory=${FINEVISION_DATA_DIR:}

# Server
server.address=127.0.0.1
server.port=8080

# JPA and Hibernate
spring.jpa.database-platform=org.hibernate.community.dialect.SQLiteDialect
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.jdbc.time_zone=UTC
spring.jpa.properties.hibernate.format_sql=true

# Flyway
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.validate-migration-naming=true

# Jackson
spring.jackson.time-zone=UTC

# Logging levels
logging.level.root=INFO
logging.level.com.finevision.backend=DEBUG
logging.level.org.hibernate.SQL=INFO
logging.level.org.flywaydb=INFO
```

The database connection is configured programmatically through `DataSourceConfig`. Therefore, a separate `spring.datasource.url` property is not required.

## 9. Database Schema Management

Hibernate is configured with:

```properties
spring.jpa.hibernate.ddl-auto=validate
```

This means:

- Hibernate validates entity mappings against the existing database schema.
- Hibernate does not automatically create tables.
- Hibernate does not modify existing database structures.
- Database schema changes are managed through Flyway migrations.

Migration files will be maintained under:

```text
src/main/resources/db/migration/
```

Example naming convention:

```text
V1__create_initial_schema.sql
V2__create_client_tables.sql
V3__add_client_indexes.sql
```

## 10. Design Decisions

1. SQLite is used as the local database because Finevision is a single-user desktop application.
2. Database storage is external to the application installation directory.
3. The database location is configurable through an environment variable.
4. Application directories are created automatically.
5. SQLite foreign key enforcement is enabled.
6. WAL mode is enabled for improved database concurrency.
7. HikariCP manages database connections.
8. Spring Data JPA handles persistence operations.
9. Hibernate validates the schema instead of generating it.
10. Flyway manages database schema migrations.
11. JPA auditing automatically maintains entity audit timestamps.
12. All application timestamps are handled using UTC.

## 11. Acceptance Criteria

- [x] SQLite JDBC dependency configured.
- [x] Hibernate SQLite dialect configured.
- [x] Centralized application path management implemented.
- [x] Configurable application data directory supported.
- [x] Database directory created automatically.
- [x] Database file location resolved centrally.
- [x] HikariCP DataSource configured.
- [x] SQLite foreign key enforcement enabled.
- [x] SQLite WAL mode configured.
- [x] SQLite synchronous mode configured.
- [x] JPA auditing enabled.
- [x] Hibernate schema validation enabled.
- [x] Flyway migration configuration added.
- [x] Database connection configuration separated from application properties.

---

**Status:** SQLite and JPA configuration foundation documented.

**Next Step:** Logging Configuration.