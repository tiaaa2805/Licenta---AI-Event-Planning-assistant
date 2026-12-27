package ro.licenta.event_planning_assistant.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.JoinColumn;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 3000)
    private String description;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name="event_type", length=30)
    private String eventType;

    @Column(name="guest_count")
    private Integer guestCount;

    @Column(name="event_day")
    private Integer day;

    @Column(name="event_month")
    private Integer month;

    @Column(name="event_year")
    private Integer year;

    @Column(length=150)
    private String city;

    @Column(precision=15, scale=2)
    private BigDecimal budget;

    @Column(length=3)
    private String currency;

    @Column(name="budget_flexibility", precision=15, scale=2)
    private BigDecimal budgetFlexibility;

    @Column(name="budget_flexibility_type", length=20)
    private String budgetFlexibilityType;

    @ElementCollection
    @CollectionTable(name = "event_preferences", joinColumns = @JoinColumn(name = "event_id"))
    @Column(name = "preference", length = 500)
    private List<String> preferences = new ArrayList<>();
    
    protected Event() {
    }

    public Event(String description) {
        this.description = description;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public String getDescription() {
        return description;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public Integer getGuestCount() {
        return guestCount;
    }

    public void setGuestCount(Integer guestCount) {
        this.guestCount = guestCount;
    }

    public Integer getDay() {
        return day;
    }

    public void setDay(Integer day) {
        this.day = day;
    }

    public Integer getMonth() {
        return month;
    }

    public void setMonth(Integer month) {
        this.month = month;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public BigDecimal getBudget() {
        return budget;
    }

    public void setBudget(BigDecimal budget) {
        this.budget = budget;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public BigDecimal getBudgetFlexibility() {
        return budgetFlexibility;
    }

    public void setBudgetFlexibility(BigDecimal budgetFlexibility) {
        this.budgetFlexibility = budgetFlexibility;
    }

    public String getBudgetFlexibilityType() {
        return budgetFlexibilityType;
    }

    public void setBudgetFlexibilityType(String budgetFlexibilityType) {
        this.budgetFlexibilityType = budgetFlexibilityType;
    }

    public List<String> getPreferences() {
        return preferences;
    }

    public void setPreferences(List<String> preferences) {
        if (this.preferences == preferences) {
            return;
        }

        this.preferences.clear();
        if (preferences != null) {
            this.preferences.addAll(preferences);
        }
    }
}
