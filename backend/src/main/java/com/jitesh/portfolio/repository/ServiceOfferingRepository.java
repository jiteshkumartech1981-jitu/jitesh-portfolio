package com.jitesh.portfolio.repository;

import com.jitesh.portfolio.entity.ServiceOffering;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceOfferingRepository extends JpaRepository<ServiceOffering, Long> {
    List<ServiceOffering> findAllByOrderByDisplayOrderAscIdAsc();
    List<ServiceOffering> findByActiveTrueOrderByDisplayOrderAscIdAsc();
}
