package ro.licenta.event_planning_assistant.dto;
import java.math.BigDecimal;
import java.util.List;

public record EventDetailsDTO(
    String eventType,
    Integer guestCount,
    Integer day,
    Integer month,
    Integer year,
    String city,
    BigDecimal budget,
    String currency,
    BigDecimal budgetFlexibility,
    String budgetFlexibilityType,
    List<String> preferences){
}
