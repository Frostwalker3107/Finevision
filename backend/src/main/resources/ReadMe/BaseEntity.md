# Common Entity Architecture

Finevision provides reusable abstract base entities to maintain consistent auditing and soft deletion across business modules.

The entity architecture uses Lombok `@SuperBuilder` to support inheritance-aware builders.

## 1. Package Structure

```text
common/
└── entity/
    ├── AuditEntity.java
    └── SoftDeleteEntity.java
```

## 2. AuditEntity

`AuditEntity` is the base entity for all entities that require automatic creation and modification timestamps.

### Package

`com.finevision.common.entity.AuditEntity`

### Inherited Fields

| Field | Type | Description |
|---|---|---|
| createdOn | Instant | Timestamp when the record was created. |
| updatedOn | Instant | Timestamp when the record was last modified. |

### Features

- Automatically populates `createdOn` when a record is inserted.
- Automatically populates `updatedOn` when a record is inserted or updated.
- Prevents modification of `createdOn` through JPA updates.
- Uses `Instant` for UTC timestamp representation.
- Uses Spring Data JPA Auditing.
- Uses Lombok `@SuperBuilder` for inheritance-aware builders.
- Does not expose setters for audit fields.

### Configuration

JPA auditing is enabled through `@EnableJpaAuditing` in `JpaConfig`.

```java
@Configuration
@EnableJpaAuditing
public class JpaConfig {
}
```

### Usage

Extend `AuditEntity` for entities that require auditing but do not require soft deletion.

```java
@Getter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "application_settings")
public class ApplicationSettings extends AuditEntity {

    @Id
    private Long id;

    @Column(nullable = false)
    private String settingName;

    private String settingValue;
}
```

No need to declare `createdOn` or `updatedOn` in individual entities.

## 3. SoftDeleteEntity

`SoftDeleteEntity` extends `AuditEntity` and provides soft deletion functionality.

### Package

`com.finevision.common.entity.SoftDeleteEntity`

### Inherited Fields

| Field | Type | Description |
|---|---|---|
| createdOn | Instant | Record creation timestamp. |
| updatedOn | Instant | Last modification timestamp. |
| deletedOn | Instant | Timestamp when the record was soft-deleted. |

### Features

- Inherits automatic auditing from `AuditEntity`.
- Supports soft deletion without physically removing database records.
- Records the deletion timestamp.
- Supports restoring previously deleted records.
- Automatically updates `updatedOn` when deletion or restoration is persisted.
- Uses Lombok `@SuperBuilder` for inheritance-aware builders.

### Soft Deletion Convention

| deletedOn | Record Status |
|---|---|
| NULL | Active |
| Non-NULL | Deleted |

### Available Methods

| Method | Description |
|---|---|
| `isDeleted()` | Returns whether the record is deleted. |
| `softDelete()` | Marks the record as deleted and sets `deletedOn`. |
| `restore()` | Restores the record by setting `deletedOn` to NULL. |

### Usage

Extend `SoftDeleteEntity` for entities that require soft deletion.

```java
@Getter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "clients")
public class Client extends SoftDeleteEntity {

    @Id
    private Long id;

    @Column(nullable = false)
    private String name;

    private String mobileNumber;
}
```

## 4. Performing Soft Deletion

Soft deletion must be performed through the service layer.

```java
@Transactional
public void deleteClient(Long id) {

    Client client = clientRepository
            .findByIdAndDeletedOnIsNull(id)
            .orElseThrow(() ->
                    new EntityNotFoundException(
                            "Client not found with ID: " + id
                    )
            );

    client.softDelete();
}
```

The record remains in the database, and `deletedOn` receives the deletion timestamp.

## 5. Restoring Deleted Records

Restoration sets `deletedOn` back to NULL.

```java
@Transactional
public void restoreClient(Long id) {

    Client client = clientRepository.findById(id)
            .orElseThrow(() ->
                    new EntityNotFoundException(
                            "Client not found with ID: " + id
                    )
            );

    client.restore();
}
```

The original `createdOn` timestamp remains unchanged.

## 6. Repository Conventions

Soft-deletable entities should expose explicit queries for active and deleted records.

```java
public interface ClientRepository
        extends JpaRepository<Client, Long> {

    Optional<Client> findByIdAndDeletedOnIsNull(Long id);

    List<Client> findAllByDeletedOnIsNull();

    List<Client> findAllByDeletedOnIsNotNull();
}
```

### Query Guidelines

- Use `findByIdAndDeletedOnIsNull()` for normal entity retrieval.
- Use `findAllByDeletedOnIsNull()` for active-record listings.
- Use `findAllByDeletedOnIsNotNull()` for deleted-record listings.
- Use `findById()` when restoration or deleted-record inspection is required.
- Avoid bulk JPQL updates for soft deletion and restoration because they bypass normal entity lifecycle auditing.

## 7. Database Column Requirements

Flyway migration scripts must define the inherited columns explicitly.

### Normal Entity

```sql
created_on TEXT NOT NULL,
updated_on TEXT NOT NULL
```

### Soft-Delete Entity

```sql
created_on TEXT NOT NULL,
updated_on TEXT NOT NULL,
deleted_on TEXT
```

Use appropriate indexes on `deleted_on` when active/deleted filtering becomes frequent.

## 8. Development Guidelines

- Extend `AuditEntity` for entities requiring only auditing.
- Extend `SoftDeleteEntity` for entities requiring soft deletion.
- Do not duplicate inherited audit fields in business entities.
- Use Lombok `@SuperBuilder` throughout the entity inheritance hierarchy.
- Use `@NoArgsConstructor(access = AccessLevel.PROTECTED)` for concrete JPA entities and abstract base entities.
- Do not expose public setters for audit and deletion fields.
- Do not physically delete records when soft deletion is required.
- Use service-layer methods to perform deletion and restoration.
- Always filter deleted records explicitly during normal business operations.
- Let Spring Data JPA manage audit timestamps.
- Do not use bulk updates for audited entity state changes.

## 9. Entity Inheritance Architecture

```text
AuditEntity
│
├── ApplicationSettings
├── SystemConfiguration
│
└── SoftDeleteEntity
    │
    ├── Client
    ├── Category
    └── Other soft-deletable entities
```

**Architecture principle:** Auditing is common infrastructure, while soft deletion is an optional capability. Every entity receives auditing, but only entities that require recoverable deletion should extend `SoftDeleteEntity`.