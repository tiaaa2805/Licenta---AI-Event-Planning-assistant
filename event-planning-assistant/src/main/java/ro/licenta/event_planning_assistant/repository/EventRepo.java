package ro.licenta.event_planning_assistant.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ro.licenta.event_planning_assistant.model.Event;

public interface EventRepo extends JpaRepository<Event, Long> {
}