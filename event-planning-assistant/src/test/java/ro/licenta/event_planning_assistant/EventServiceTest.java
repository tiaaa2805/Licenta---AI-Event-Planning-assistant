package ro.licenta.event_planning_assistant;

import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;
import ro.licenta.event_planning_assistant.dto.EventDetailsDTO;
import ro.licenta.event_planning_assistant.model.Event;
import ro.licenta.event_planning_assistant.repository.EventRepo;
import ro.licenta.event_planning_assistant.service.EventService;
import ro.licenta.event_planning_assistant.service.GeminiService;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EventServiceTest {
    private final EventRepo repo = mock(EventRepo.class);
    private final GeminiService gemini = mock(GeminiService.class);
    private final EventService service = new EventService(repo, gemini);

    @Test
    void savesExtractedDetailsWithoutInventingADay() {
        String text = "Aniversare in Sibiu in septembrie 2028, 35 de persoane, 4000 EUR, marja 10%, terasa.";
        var details = new EventDetailsDTO("BIRTHDAY", 35, null, 9, 2028, "Sibiu",
                new BigDecimal("4000"), "EUR", BigDecimal.TEN, "PERCENT", List.of("terasa"));
        when(gemini.extractEventDetails(text)).thenReturn(details);
        when(repo.save(any(Event.class))).thenAnswer(call -> call.getArgument(0));

        Event event = service.createEvent("  " + text + "  ");

        verify(repo).save(event);
        assertEquals(text, event.getDescription());
        assertEquals(details.eventType(), event.getEventType());
        assertEquals(details.guestCount(), event.getGuestCount());
        assertNull(event.getDay());
        assertEquals(details.month(), event.getMonth());
        assertEquals(details.year(), event.getYear());
        assertEquals(details.city(), event.getCity());
        assertEquals(details.budget(), event.getBudget());
        assertEquals(details.currency(), event.getCurrency());
        assertEquals(details.budgetFlexibility(), event.getBudgetFlexibility());
        assertEquals(details.budgetFlexibilityType(), event.getBudgetFlexibilityType());
        assertEquals(details.preferences(), event.getPreferences());
    }

    @Test
    void rejectsInvalidInputBeforeCallingGemini() {
        assertThrows(IllegalArgumentException.class, () -> service.createEvent("  "));
        assertThrows(IllegalArgumentException.class, () -> service.createEvent("a".repeat(3001)));
        verifyNoInteractions(gemini, repo);
    }

    @Test
    void skipsSaveWhenExtractionReturnsNull() {
        when(gemini.extractEventDetails("Nunta")).thenReturn(null);
        assertThrows(IllegalStateException.class, () -> service.createEvent("Nunta"));
        verifyNoInteractions(repo);
    }
}