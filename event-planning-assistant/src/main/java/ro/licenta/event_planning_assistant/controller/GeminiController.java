package ro.licenta.event_planning_assistant.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ro.licenta.event_planning_assistant.dto.EventDetailsDTO;
import ro.licenta.event_planning_assistant.service.GeminiService;
@RestController
@RequestMapping("/api/gemini")

public class GeminiController {
    private final GeminiService geminiService;

    public GeminiController(GeminiService geminiService)
    {
        this.geminiService=geminiService;
    }
    @GetMapping("/test")
    public String testConnection()
    {
        String prompt= "Raspunde in limba romana, fara diacritice. "
                + "Enumera trei activitati importante pentru "
                + "organizarea unei nunti.";

        return geminiService.generateResponse(prompt);
    }
    @GetMapping("/extract")
    public EventDetailsDTO testExtraction()
    {
        String description= """
                Organizez o nunta in august 2028, 
                in Timisoara, pentru 150 de invitati.
                Bugetul este de 50000 EUR, cu o flexibilitate de maxim 10%.
                Imi doresc muzica live si o locatie in aer liber.""";

        return geminiService.extractEventDetails(description);
    }
}
