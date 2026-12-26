
package com.finevision.backend.config;

import lombok.Getter;
import lombok.extern.slf4j.Slf4j;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@Slf4j
@Getter
@Component
public class ApplicationPaths {

    private final Path dataDirectory;

    private final Path databaseDirectory;
    private final Path databaseFile;

    private final Path logsDirectory;

    private final Path backupDirectory;
    private final Path databaseBackupDirectory;
    private final Path logsBackupDirectory;

    public ApplicationPaths(
            @Value("${finevision.data-directory:}") String configuredDirectory) {

        this.dataDirectory = resolveDataDirectory(configuredDirectory);

        this.databaseDirectory = dataDirectory.resolve("database");
        this.databaseFile = databaseDirectory.resolve("finevision.db");

        this.logsDirectory = dataDirectory.resolve("logs");

        this.backupDirectory = dataDirectory.resolve("backup");
        this.databaseBackupDirectory = backupDirectory.resolve("database");
        this.logsBackupDirectory = backupDirectory.resolve("logs");

        createRequiredDirectories();
    }

    private Path resolveDataDirectory(String configuredDirectory) {

        Path directory;

        if (configuredDirectory != null && !configuredDirectory.isBlank()) {

            directory = Path.of(configuredDirectory);

        } else {

            directory = Path.of(
                    System.getProperty("user.home"),
                    ".finevision"
            );
        }

        return directory.toAbsolutePath().normalize();
    }

    private void createRequiredDirectories() {

        try {

            Files.createDirectories(dataDirectory);

            Files.createDirectories(databaseDirectory);

            Files.createDirectories(logsDirectory);

            Files.createDirectories(backupDirectory);

            Files.createDirectories(databaseBackupDirectory);

            Files.createDirectories(logsBackupDirectory);

            log.info("Application directories initialized successfully");
            log.info("Application data directory: {}", dataDirectory);
            log.info("Database file: {}", databaseFile);
            log.info("Logs directory: {}", logsDirectory);
            log.info("Backup directory: {}", backupDirectory);

        } catch (IOException exception) {

            log.error("Failed to initialize application directories", exception);

            throw new IllegalStateException(
                    "Unable to initialize Finevision application directories",
                    exception
            );
        }
    }
}
