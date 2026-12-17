package com.jitesh.portfolio.repository;

import com.jitesh.portfolio.entity.BlogPost;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    List<BlogPost> findAllByOrderByPublishedAtDescIdDesc();
    List<BlogPost> findByPublishedTrueOrderByPublishedAtDescIdDesc();
    Optional<BlogPost> findBySlug(String slug);
    Optional<BlogPost> findBySlugAndPublishedTrue(String slug);
    boolean existsBySlug(String slug);
}
