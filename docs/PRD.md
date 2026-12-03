# Product Requirements Document (PRD) - Utsav Darshan

## 1. Overview
Utsav Darshan is a web-based, crowdsourced calendar of city-level festivals, fairs, yatras, melas, temple events and cultural programs in India. Citizens and organizers list events, admins verify them, and visitors discover them in one place.

## 2. Problem
- There is no centralized calendar for city-level festivals and melas.
- Information is scattered across posters, WhatsApp and social media.
- Tourists miss authentic local events.
- Small community events lack digital visibility.
- There is no verification or structured listing of cultural events.
- Planning travel around local festivals is difficult.

## 3. Goals
**Primary**
- Provide a centralized cultural event calendar for cities.
- Enable discovery of local fairs, yatras and festivals.
- Encourage community participation through crowdsourcing.
- Preserve and promote cultural heritage digitally.

**Secondary**
- Support local tourism and city branding.
- Increase participation in cultural events.
- Digitize informal cultural knowledge.
- Create awareness of regional traditions.

## 4. Users
| User | Description |
|---|---|
| Visitor | Browses and searches events, views details, saves, shares and reports |
| Contributor | Registers, submits, edits and cancels events |
| Admin | Moderates submissions, manages categories, handles reports, views analytics |

## 5. Scope
**In scope**
- Responsive web platform
- City-wise festival and event listings
- Crowdsourced event submission
- Event calendar and list views
- Admin moderation and approvals

**Out of scope (Phase 1)**
- Native mobile applications
- Ticket booking or payments
- Live streaming of events
- AI-based event recommendations
- Event sponsorship management

## 6. Functional Requirements
**Visitor**
- Browse approved events in list, monthly and weekly views
- Filter by city and category, and search by event name or city
- View event details with poster, description, cultural significance and venue map
- Save, share and report an event

**Contributor**
- Register and log in
- Submit an event with dates, venue, description, significance and poster
- Pick the venue location on a map
- Track status: pending, approved, rejected or cancelled
- Edit (re-sent for review) or cancel their own events

**Admin**
- Secure login and dashboard
- Approve, reject, cancel, edit or delete events
- Manage categories
- Handle abuse and misinformation reports
- View live events, pending events, users, reports, views, saves, events per city, top events and an activity log

## 7. Non-Functional Requirements
| Area | Requirement |
|---|---|
| Usability | Easy navigation for all age groups |
| Performance | Fast loading with large event data: pagination, debounced search, lazy-loaded images |
| Security | JWT authentication, hashed passwords, validation, rate limiting, moderation before publishing |
| Scalability | Support multiple cities and states |
| Accessibility | Mobile-first and low-data optimized |
| Reliability | Accurate dates and verified information |

## 8. Data Requirements
**Event:** name, city and location, category, start and end date, description, cultural significance, poster.
**Contributor:** name, contact (optional), submission history.

## 9. User Flow
1. User visits the platform.
2. User selects a city.
3. User browses the festival calendar.
4. User views event details.
5. Contributor submits a new event.
6. Admin verifies and publishes the event.
7. Users see the updated listings.

## 10. Technology Stack
React (Vite) and Tailwind CSS, Node.js and Express, MongoDB Atlas, Leaflet maps, deployed on Vercel (frontend) and Render (backend).

## 11. KPIs
- Number of events listed per city
- Monthly active users
- Event submission rate
- Calendar views per user
- User engagement (shares and saves)

## 12. Assumptions and Constraints
**Assumptions:** citizens are willing to contribute, cultural events occur regularly, tourists seek authentic local experiences.
**Constraints:** verification of crowdsourced data, language and regional diversity, event date changes and cancellations.

## 13. Risks and Mitigation
| Risk | Mitigation |
|---|---|
| Unverified crowdsourced data | Every submission starts as pending and needs admin approval; visitors can report misinformation |
| Date changes and cancellations | Contributors can edit (re-reviewed) or cancel, and cancelled events are clearly marked |
| Slow loading with large data | Pagination, date-range calendar queries, lazy-loaded images |

## 14. Deliverables
- Fully functional web platform
- Admin moderation dashboard
- Cultural event calendar system
- PRD and technical documentation
- Deployment-ready build

## 15. Expected Impact
- Increased visibility of local cultural events
- Improved cultural tourism planning
- Preservation of regional traditions
- Stronger community engagement

## 16. Future Enhancements
Mobile application, multi-language support, event reminders and notifications, user reviews and photos, integration with tourism departments, AI-based event suggestions, offline printable city festival calendars.