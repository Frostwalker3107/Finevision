package com.finevision.backend.common.entity;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.Instant;

@Getter
@SuperBuilder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@MappedSuperclass
public abstract class SoftDeleteEntity extends AuditEntity {

    @Column(name = "deleted_on")
    private Instant deletedOn;

    public boolean isDeleted() {
        return deletedOn != null;
    }

    public void softDelete() {
        if (this.deletedOn == null) {
            this.deletedOn = Instant.now();
        }
    }

    public void restore() {
        this.deletedOn = null;
    }
}