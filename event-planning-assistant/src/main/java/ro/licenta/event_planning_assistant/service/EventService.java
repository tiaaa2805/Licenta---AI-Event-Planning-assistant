package ro.licenta.event_planning_assistant.service;
import org.springframework.stereotype.Service;
import ro.licenta.event_planning_assistant.dto.EventDetailsDTO;
import ro.licenta.event_planning_assistant.model.Event;
import ro.licenta.event_planning_assistant.repository.EventRepo;

@Service
public class EventService {
    private final EventRepo eventRepo;
    private final GeminiService geminiService;

    public EventService(EventRepo eventRepo, GeminiService geminiService) {
        this.eventRepo = eventRepo;
        this.geminiService = geminiService;
    }

    public Event createEvent(String description)
    {
        if(description == null || description.isBlank())
        {
            throw new IllegalArgumentException("Descrierea este obligatorie! Va rog sa introduceti o descriere a evenimentului!");
        }
        String cleanedDescription= description.strip();
        if(cleanedDescription.length() >3000)
        {
            throw new IllegalArgumentException("Descrierea nu poate sa fie mai lunga de 3000 de caractere!");

        }
        EventDetailsDTO details = geminiService.extractEventDetails(cleanedDescription);
        if (details == null) {
            throw new IllegalStateException("Gemini nu a returnat detaliile evenimentului.");
        }

        Event event = new Event(cleanedDescription);
        event.setEventType(details.eventType());
        event.setGuestCount(details.guestCount());
        event.setDay(details.day());
        event.setMonth(details.month());
        event.setYear(details.year());
        event.setCity(details.city());
        event.setBudget(details.budget());
        event.setCurrency(details.currency());
        event.setBudgetFlexibility(details.budgetFlexibility());
        event.setBudgetFlexibilityType(details.budgetFlexibilityType());
        event.setPreferences(details.preferences());

        return eventRepo.save(event);
    }
}
