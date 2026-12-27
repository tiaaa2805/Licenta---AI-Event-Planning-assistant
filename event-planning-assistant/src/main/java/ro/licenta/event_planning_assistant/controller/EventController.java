package ro.licenta.event_planning_assistant.controller;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import ro.licenta.event_planning_assistant.model.Event;
import ro.licenta.event_planning_assistant.service.EventService;


import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService eventService;

    public EventController(EventService eventService)
    {
        this.eventService=eventService;
    }
    @PostMapping
    public ResponseEntity<Event> createEvent(
            @RequestParam("description") String description)
    {
        Event savedEvent =eventService.createEvent(description);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedEvent);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String,String>> handleInvalidDescription(IllegalArgumentException exception)
    {
        return ResponseEntity.badRequest().body(Map.of("message", exception.getMessage()));
    }
}
