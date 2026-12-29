package com.finevision.backend.entity.base;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@MappedSuperclass
public abstract class SoftDeleteEntity extends AuditEntity {

    @Column(name = "deleted_on")
    private LocalDateTime deletedOn;
}