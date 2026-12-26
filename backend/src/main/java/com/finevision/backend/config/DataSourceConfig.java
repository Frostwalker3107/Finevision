
package com.finevision.backend.config;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;

import lombok.extern.slf4j.Slf4j;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.sqlite.SQLiteConfig;
import org.sqlite.SQLiteDataSource;

@Slf4j
@Configuration(proxyBeanMethods = false)
public class DataSourceConfig {

    private final ApplicationPaths applicationPaths;

    public DataSourceConfig(ApplicationPaths applicationPaths) {
        this.applicationPaths = applicationPaths;
    }

    @Bean(destroyMethod = "close")
    public HikariDataSource dataSource() {

        SQLiteConfig sqliteConfig = new SQLiteConfig();

        // Enable foreign key constraints.
        sqliteConfig.enforceForeignKeys(true);

        // Wait for database locks.
        sqliteConfig.setBusyTimeout(5000);

        // Enable Write-Ahead Logging.
        sqliteConfig.setJournalMode(SQLiteConfig.JournalMode.WAL);

        // Balance performance and durability.
        sqliteConfig.setSynchronous(
                SQLiteConfig.SynchronousMode.NORMAL
        );

        SQLiteDataSource sqliteDataSource =
                new SQLiteDataSource(sqliteConfig);

        sqliteDataSource.setUrl(
                "jdbc:sqlite:" + applicationPaths.getDatabaseFile()
        );

        HikariConfig hikariConfig = new HikariConfig();

        hikariConfig.setPoolName("FineVisionSQLitePool");
        hikariConfig.setDataSource(sqliteDataSource);

        hikariConfig.setMaximumPoolSize(1);
        hikariConfig.setMinimumIdle(1);

        hikariConfig.setConnectionTimeout(30000);
        hikariConfig.setIdleTimeout(600000);
        hikariConfig.setMaxLifetime(1800000);

        hikariConfig.setAutoCommit(true);

        log.info("Initializing Finevision SQLite database");
        log.info(
                "Database location: {}",
                applicationPaths.getDatabaseFile()
        );

        try {

            return new HikariDataSource(hikariConfig);

        } catch (Exception exception) {

            log.error("Failed to initialize SQLite DataSource", exception);

            throw new IllegalStateException(
                    "Unable to initialize Finevision database",
                    exception
            );
        }
    }
}
