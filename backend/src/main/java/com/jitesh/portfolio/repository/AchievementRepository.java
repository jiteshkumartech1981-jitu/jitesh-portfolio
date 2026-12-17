package com.jitesh.portfolio.repository;

import com.jitesh.portfolio.entity.Achievement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    List<Achievement> findAllByOrderByDisplayOrderAscIdAsc();
}
