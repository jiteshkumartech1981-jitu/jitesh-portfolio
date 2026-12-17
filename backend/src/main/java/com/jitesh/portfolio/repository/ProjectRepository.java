package com.jitesh.portfolio.repository;

import com.jitesh.portfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findAllByOrderByDisplayOrderAscIdAsc();
    List<Project> findByCategoryOrderByDisplayOrderAscIdAsc(Project.ProjectCategory category);
    Optional<Project> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
