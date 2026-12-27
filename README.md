# AI-Powered Event Planning Assistant

Proiect de aplicație care va transforma o descriere liberă a unui eveniment într-un plan editabil cu sarcini, dependențe, termene, buget și resurse necesare. Aplicația folosește deja Gemini API pentru extragerea informațiilor din descriere și le salvează în PostgreSQL. Generarea planului și verificarea datelor calendaristice, totalurilor și dependențelor sunt etape planificate.


## Cuprins

1. [Problema](#1-problema)
2. [Documentare](#2-documentare)
3. [Proiectare](#3-proiectare)
4. [Implementare](#4-implementare)

---

## 1. Problema

### Ce problemă va rezolva aplicația?

Organizarea unei nunți sau aniversări presupune sarcini legate între ele, resurse necesare, un buget limitat și termene care se pot schimba. 
Aplicația va porni de la o descriere în limbaj natural, de aproximativ 3–4 propoziții, fără un chestionar obligatoriu la început. Va prezenta informațiile înțelese pentru confirmare și va solicita clarificări scurte doar dacă lipsesc informații esențiale. După confirmare, va genera un plan editabil și va permite urmărirea progresului și replanificarea la schimbarea cerințelor.

### Utilizatori țintă

- persoane care își organizează nunta sau o aniversare;
- organizatori mici care pregătesc astfel de evenimente;
- persoane care au nevoie de ajutor pentru structurarea și actualizarea planului.

### Scenariu de demonstrație planificat

Utilizatorul va descrie în 3–4 propoziții o aniversare pentru 60 de persoane, cu buget de 5.000 EUR, precizând data și locul. Aplicația va afișa un rezumat pentru confirmare și va cere scurt eventualele informații esențiale lipsă. După corectare și apăsarea butonului „Generează planul”, va propune sarcini cu dependențe, termene, buget și resurse necesare. Dacă numărul de invitați va crește la 80, aplicația va identifica elementele afectate și va propune ajustări ale planului.

### În afara scopului inițial

Aplicația nu va rezerva și nu va plăti furnizori și nu va presupune antrenarea unui model AI propriu. Costurile fără o sursă verificabilă vor fi marcate drept estimări, iar ipotezele folosite vor fi afișate explicit.

---

## 2. Documentare

### Aplicații de analizat

| Aplicație | Aspecte de analizat pentru proiect |
|---|---|
| [Trello](https://trello.com), [Asana](https://asana.com) | Organizarea sarcinilor, termenele și urmărirea progresului |
| [Notion](https://www.notion.so) | Șabloanele și organizarea informațiilor despre eveniment |
| [Zola](https://www.zola.com), [The Knot](https://www.theknot.com) | Planificarea nunților, listele de sarcini și bugetul |
| Chatbot-uri generale | Generarea unui plan din descriere liberă și limitele unui rezultat în text liber |

### Lucrări relevante

- [TravelPlanner (2024)](https://arxiv.org/abs/2402.01622): reper pentru studierea planificării cu constrângeri de către modele de limbaj.
- [On the Planning Abilities of LLMs (2023)](https://arxiv.org/abs/2302.06706): reper pentru studierea capacităților și limitelor de planificare ale modelelor de limbaj.


### Direcția propusă pentru proiect

Proiectul va combina planificarea asistată de AI cu verificări în cod. Planul va conține sarcini structurate, dependențe, termene, buget și resurse, va putea fi editat și va putea fi actualizat când se schimbă cerințele. Estimările și ipotezele vor fi vizibile pentru utilizator.

---

## 3. Proiectare

### Funcționalități principale urmărite pentru MVP

- [x] descriere liberă a unei nunți sau aniversări în aproximativ 3–4 propoziții;
- [ ] rezumat al informațiilor înțelese, cu posibilitatea de corectare înainte de generare;
- [ ] clarificări scurte doar pentru informațiile esențiale lipsă;
- [ ] generare la apăsarea butonului „Generează planul”;
- [ ] plan editabil cu sarcini corelate prin dependențe, termene, buget și resurse necesare;
- [ ] urmărirea progresului prin starea sarcinilor și termenele apropiate;
- [ ] urmărirea bugetului planificat și a cheltuielilor reale;
- [ ] verificarea în cod a datelor calendaristice, totalurilor și dependențelor;
- [ ] afișarea explicită a estimărilor și ipotezelor;
- [ ] replanificare la schimbarea datei, numărului de invitați, bugetului sau altor cerințe;
- [ ] rezumat exportabil al planului.

### Arhitectura actuală

Interfața este alcătuită din fișiere HTML, CSS și JavaScript din folderul `src/main/resources/static`, servite de Spring Boot. JavaScript gestionează interacțiunile din browser și comunică cu backendul prin Fetch API.

```text
[ Browser — HTML, CSS și JavaScript ]
                   |
                   | HTTP POST /api/events
                   v
[ EventController → EventService ]
                         |
                         | extragerea informațiilor
                         v
[ GeminiService → Gemini API → EventDetailsDTO ]
                         |
                         | completarea entității Event
                         v
[ EventRepo → JPA / Hibernate → JDBC și driver PostgreSQL ]
                         |
                         v
[ PostgreSQL — events și event_preferences ]
```

- **Interfața** permite introducerea și revizuirea descrierii, trimiterea acesteia către backend și afișarea confirmării salvării.
- **Backendul** este organizat în controlere, servicii, DTO-uri, entități și repository-uri.
- **Integrarea AI** folosește Gemini API pentru extragerea informațiilor din descriere în format JSON. Jackson transformă răspunsul în `EventDetailsDTO`.
- **Persistența** folosește Spring Data JPA și Hibernate pentru salvarea entității `Event` și a preferințelor în PostgreSQL.
- **Validarea actuală** verifică prezența descrierii și limita de 3.000 de caractere. Validarea completă a datelor extrase și verificările planului sunt etape viitoare.

### Tehnologii utilizate în implementarea actuală

| Componentă | Tehnologie / abordare |
|---|---|
| Limbaj backend | Java 17 |
| Aplicație web | Spring Boot și Spring Web MVC |
| Construirea proiectului și dependențe | Gradle și Gradle Wrapper |
| Bază de date | PostgreSQL |
| Administrarea bazei de date | pgAdmin |
| Acces la date | Spring Data JPA |
| ORM | Hibernate, implementare Jakarta Persistence |
| Conectare la baza de date | JDBC și driverul PostgreSQL |
| Structura interfeței | HTML |
| Stilizare și adaptare la ecran | CSS propriu |
| Interacțiuni și comunicare cu backendul | JavaScript, DOM API, Fetch API, async/await |
| Preferința de temă vizuală | localStorage |
| Interpretarea limbajului natural | Gemini API, apelat din backend prin RestClient |
| Prelucrarea JSON | Jackson, JsonNode și ObjectMapper |
| Teste unitare pentru serviciu | JUnit și Mockito |
| Versionare | Git și GitHub |

Thymeleaf este prezent ca dependență în proiect, însă paginile actuale sunt HTML static și nu utilizează șabloane Thymeleaf. Stilizarea este realizată prin CSS propriu. Bootstrap nu este utilizat în interfața actuală.

### Fluxul utilizatorului planificat

1. Utilizatorul va descrie evenimentul în aproximativ 3–4 propoziții, fără completarea unui chestionar obligatoriu.
2. Aplicația va afișa un rezumat al informațiilor înțelese de AI. Dacă vor lipsi informații esențiale, va solicita clarificări scurte.
3. Utilizatorul va putea corecta informațiile și răspunde la clarificări, apoi va apăsa **„Generează planul”**.
4. AI-ul va propune planul, iar codul aplicației va verifica datele calendaristice, totalurile și dependențele. Estimările și ipotezele vor fi indicate clar.
5. Utilizatorul va putea edita planul și urmări progresul. La schimbarea cerințelor, aplicația va propune ajustări și va verifica din nou planul.

Exemplu de confirmare scurtă pe care aplicația o va afișa după descriere și înainte de generarea planului:

> Am înțeles: nuntă, august 2027, 120 de invitați, Brașov, buget 20.000 EUR.
>
> Locație în aer liber, muzică live.
>
> **Ce flexibilitate accepți pentru buget?**

Întrebarea despre flexibilitatea bugetului va apărea doar dacă această informație va fi necesară și nu va fi deja precizată. Dacă pentru calculul termenelor va fi necesară ziua exactă a evenimentului, aplicația va cere și această clarificare. Utilizatorul va putea corecta rezumatul înainte de a apăsa **„Generează planul”**.

### Principii de proiectare

- **Intrare simplă:** descriere liberă, urmată de confirmare și clarificări doar când sunt necesare.
- **Plan structurat:** sarcinile vor avea dependențe, termene, buget și resurse necesare.
- **Verificare în cod:** regulile pentru date calendaristice, totaluri și dependențe vor fi verificate în backend și după editarea planului.
- **Transparență:** estimările și ipotezele vor fi diferențiate de informațiile confirmate de utilizator.
- **Replanificare:** modificările cerințelor vor conduce la identificarea elementelor afectate și la propunerea unor ajustări.

### Extensie planificată: invitații
--generarea unor invitatii personalizate in functie de eveniment


---

## 4. Implementare

### Funcționalități implementate

- Introducerea descrierii în limbaj natural, exemple de mesaje și revizuirea textului înainte de trimitere.
- Validarea descrierii în backend, inclusiv respingerea textului gol și a descrierilor peste 3.000 de caractere.
- Extragerea prin Gemini a tipului evenimentului, numărului de invitați, datei sau perioadei, orașului, bugetului, monedei, flexibilității bugetare și preferințelor.
- Transformarea răspunsului JSON în `EventDetailsDTO` și transferul informațiilor în entitatea `Event`.
- Salvarea descrierii și a câmpurilor extrase în PostgreSQL, cu preferințele într-o tabelă separată.
- Afișarea confirmării salvării și a identificatorului evenimentului în interfață.

Fluxul descriere → extragere Gemini → DTO → entitate → PostgreSQL a fost verificat manual. Serviciul are și teste unitare cu Gemini și repository-ul simulate pentru transferul câmpurilor, păstrarea zilei necunoscute ca `null`, respingerea descrierilor invalide și oprirea salvării când extragerea returnează `null`.

În implementarea actuală, informațiile extrase sunt salvate automat. Afișarea lor pentru confirmare și corectare înainte de salvare urmează să fie implementată.

### Funcționalități demonstrative ale interfeței

Pagina `plan.html` oferă un exemplu cu sarcini, bifare, filtrare, buget, introducerea totalurilor achitate și export TXT. Datele sunt fixe și modificările se resetează la reîncărcare.

Pagina `texte.html` compune texte din șabloane locale, cu editare, copiere și descărcare. Integrarea generării acestor texte prin AI rămâne o extensie.

### Etapele următoare

1. Validarea datelor extrase și afișarea lor pentru confirmare și corectare.
2. Clarificări conversaționale pentru informațiile esențiale lipsă.
3. Modelarea și persistența planurilor, sarcinilor, dependențelor, resurselor și cheltuielilor.
4. Generarea unui plan personalizat și verificarea în Java a termenelor, totalurilor și dependențelor.
5. Conectarea dashboardului la datele reale și salvarea progresului și a plăților.
6. Replanificare conversațională, activități apropiate și notificări, urmate de exportul rezumatului real.
7. Testarea scenariilor complete și evaluarea calității planurilor, a timpului și a costului generării.
8. Extinderea invitațiilor cu texte și modele vizuale generate prin AI, după stabilizarea fluxului principal.
