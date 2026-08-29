# THE VOIDLINE CODEX

**A Field Guide to Sector Architecture, Philosophy & Signal Doctrine**

---

| | |
|---|---|
| **DOCUMENT STATUS** | LIVING — SUBJECT TO REVISION |
| **CLASSIFICATION** | INTERNAL // NOT FOR EXTERNAL TRANSMISSION |
| **ORIGIN SECTOR** | R-77 |
| **APPLIES TO** | ALL VOIDLINE SECTOR DEPLOYMENTS |
| **CUSTODIAN ACCESS** | FULL |
| **INHABITANT ACCESS** | PARTIAL — AT ADMIN DISCRETION |
| **REVISION** | 06 |
| **EYES** | CUSTODIAN + ADMIN ONLY |

---

## Contents

1. [Why This Exists](#01--why-this-exists)
2. [Core Principles](#02--core-principles)
3. [The Stack — Three Layers](#03--the-stack--three-layers)
4. [Aperture Doctrine](#04--aperture-doctrine--presence-without-surveillance)
5. [The Spectrum of Openness](#05--the-spectrum-of-openness)
6. [The Custodian](#06--the-custodian)
7. [Arrival](#07--arrival)
8. [Encryption & Identity](#08--encryption--identity)
9. [Scale & Future Sectors](#09--scale--future-sectors)
10. [Sector Lexicon](#10--sector-lexicon)

---

## 01 // Why This Exists

Voidline was not designed to replace what came before. It was built because what came before stopped serving the people inside it.

The platforms that dominate community life today were built on a set of assumptions: that every message should be archived forever, that presence should be measured and reported automatically, that discovery should be algorithmic, that users are data to be harvested and surfaced to advertisers. These assumptions are so embedded in the design of those platforms that they are invisible. They feel like facts. They are not facts. They are choices.

Voidline makes different choices.

This document exists to name those choices clearly — to give them language, to make them explicit — so that every decision made in the construction of a sector can be measured against them. The architecture is the philosophy. The philosophy is the world.

> Every technical decision should have a diegetic counterpart in the world. When the infrastructure and the fiction reinforce each other completely, the result feels inevitable rather than designed.

---

## 02 // Core Principles

### I — Sealed by Default

A sector, when initialized, is an island. It does not broadcast its existence. It does not appear in any registry. It cannot be found by anyone who was not brought there by someone who already knew it existed. This is not a privacy setting. It is the ground state. Openness is a deliberate act, never an accident.

### II — Discovery Only Through Human Invitation

You do not find Voidline through a search engine. You do not find it through an algorithm. You find it because someone who was already there reached out and brought you in. A signal was sent. You followed it. That handshake — human to human, deliberate and chosen — is the only legitimate entry point into any sector.

### III — Impermanence as a Feature

Most of what is said in a community does not need to outlive the moment it was said. Casual conversation, jokes, reactions — the ambient social texture of shared time — this wants to fade. Storing it forever makes it meaningless noise and creates a surveillance archive that nobody asked for. Voidline treats impermanence as a first-class design value. What is kept is kept by choice. What fades, fades by design.

### IV — Sector Sovereignty

Each sector is self-contained, self-hosted, and self-governing. No sector answers to any other. No central authority holds data about inhabitants. The custodian of a sector knows only what happens within its own walls. Contact between sectors is a diplomatic act, not an infrastructure default. Two sectors that choose to open a corridor do so deliberately, on their own terms, and can close it just as deliberately.

### V — The Architecture Is the World

Voidline exists inside a fiction: a megacity orbiting a supermassive black hole, trillions of years from now. This is not decoration. The technical decisions of the platform and the logic of the world they describe are the same decisions. Decentralization is sector sovereignty. Invite-only access is signal localization. Presence decay is drift. The custodian is an ancient system that has forgotten more about this sector than any newcomer will ever know. When someone new arrives in a sector, they are not onboarding to a platform. They are materializing in a place.

### VI — Surveillance and Privacy Ship in Lockstep

Every feature that increases the sector's visibility into inhabitant activity is paired, immediately, with a feature that gives inhabitants control over that visibility. This is not a policy. It is a development constraint. The moment the sector manifest was given live room data and participant lists — making activity visible to anyone on the landing node — the same release introduced the ability to go dark. The sector sees. The sector also knows when to look away. These two capabilities are inseparable and must remain so. Any future surveillance feature is incomplete without its corresponding privacy affordance.

---

## 03 // The Stack — Three Layers

Voidline's architecture is composed of three layers. Each has a technical function. Each has a name. Each has a counterpart in the world.

### UPLINK — The Body

The real-time presence layer. Voice. Video. Screenshare. The live co-habitation of shared space. Uplink rooms are stateless by design — when the last inhabitant disconnects, the room ceases to exist in any meaningful sense. Nothing is stored. Nothing persists. Being in an Uplink room is like being in a room. When you leave, you leave.

*Technical foundation: LiveKit, wrapped in the Uplink Electron client. Rendered as the `.vport` (Viewport) protocol in sector lore.*

### SIGNAL — The Nervous System

The presence and messaging layer. The ambient awareness that makes a sector feel inhabited even when no Uplink rooms are active. Signal carries three distinct types of communication, each with its own nature and lifespan.

#### NULL — Ephemeral

Real-time chat that fades. The casual ambient social texture of a community. NULL does not need to outlive the moment. It decays by design — configurable per sector, but always impermanent. Saying something in NULL is like saying it in a room. It lands, it's heard, it passes.

NULL is not deleted on a schedule. The channel is NULL at the structural level — the sector holds a rolling window of transmissions in active memory, and when a message falls out of the window, it is gone. Not erased. Gone. There was nothing to erase.

#### TRANSMISSIONS — Permanent

Authored artifacts. The things a sector chose to remember. Announcements, lore, resources, decisions, records of consequence. A Transmission is not a chat message. It is a broadcast — written deliberately, published intentionally by a WARDEN or above, findable by anyone who arrives after the fact. When a new inhabitant materializes in a sector for the first time, Transmissions are what they find. The sector's curated memory.

*Note: the CUSTODIAN LOG (formerly "Transmission Log") is a separate concept — a manually maintained or admin-edited record of sector maintenance and system updates, distinct from Transmissions authored by inhabitants.*

#### ARCS — Structured

Named, navigable, alive until resolved. An Arc is not a chat log — it is a contained conversation with a purpose. Planning an event. Debating a decision. Building something together over time. Arcs are tracked by the custodian. They can be active, dormant, or resolved. They do not accumulate forever.

A Loop sealed to exactly two signals is a **loop** — what other platforms would call a DM. It is not a separate kind of thing. It is the narrowest Arc there is: private, two participants, no broadcast, no audience. The same machinery that carries a planning Arc carries a quiet word between two inhabitants. Privacy here is not a special mode; it is simply an Arc with the walls drawn close.

Signal also maintains the aperture system — the presence layer that tells inhabitants what kind of life is happening in the sector without surveillance. See Section 04.

### LOCAL SYSTEM NODE — The Face

The interface through which an inhabitant reads the sector's state. It surfaces Signal's awareness layer — aperture states, active Arcs, recent Transmissions, the custodian's status — in the visual language of sector infrastructure. It does not explain itself. It is read, not navigated. The first thing a new arrival sees when they materialize.

The Node is no longer only a window onto Signal — it is the surface Signal is spoken into. NULL, ARC, and TRANSMISSIONS now live within the Node itself as switchable channels, addressed the way a console addresses its terminals. An inhabitant reading the sector's state and an inhabitant speaking into it occupy the same panel; reading and transmitting are not separate places. The custodian's own terminal sits alongside them, one channel among the rest. To speak in the sector is to speak through the Node.

*The Node already exists. It is the oldest artifact in the R-77 stack. Everything built since is infrastructure that feeds it.*

---

## 04 // Aperture Doctrine — Presence Without Surveillance

The question every community platform must answer is: how do inhabitants know who is here, and what are they doing? The standard answer is a member list with status indicators. It is functional. It is also a roll call — a surveillance panel that reports people rather than surfaces them.

Voidline answers the question differently.

Presence in a sector is expressed through aperture — the quality and character of signal that an inhabitant emits. Aperture is not a status. It is not a setting. It is an emergent property of what someone is doing, read by others the way you read a room when you walk into it.

### Aperture States

**OPEN** — Active, social, loose. Signal is wide. The inhabitant is present and engaging — in a casual Uplink room, posting Static, visibly occupied. Approaching is natural.

**FOCUSED** — Present but signal-narrow. Deep in something. An Uplink room with concentrated activity, or a long Arc, or extended silence in a usually active presence. The sector reads this as: they are here but occupied. The "I'll leave them to it" signal.

**DRIFTING** — Present but idle. Signal fading. Not gone — just quiet. Ambient presence without active engagement.

**DARK** — Off-grid. No signal. The sector does not report why. It simply notes the absence, the way a city block reads differently at 3am than at 8pm.

### Aperture Is Inferred, Not Assigned

The platform reads context it already has access to and expresses it as signal quality. Active voice conversation widens aperture. Extended silence narrows it. Idle time fades it. No manual configuration required. The aperture is always current — unlike a status that someone set three hours ago and forgot to change.

Inhabitants can nudge their aperture deliberately when inference is wrong — but the act is gestural, not administrative. A light touch. Not a settings panel.

### What Aperture Replaces

Aperture is not a softer status light. It is a refusal of the entire category, and two features every other platform ships follow from that refusal by omission.

**Typing indicators.** A sector does not report that an inhabitant is composing. To broadcast an unsent thought is the most intimate surveillance a messaging layer can perform — it reports hesitation, revision, the sentence abandoned halfway. What someone has not yet chosen to say is not signal. It is not the sector's to transmit.

**Read receipts.** A sector does not report who has read what. Unread state belongs to the inhabitant holding it, not to the sender awaiting acknowledgement. A receipt converts attention into an obligation and turns silence into an accusation — the opposite of a place where "I'll leave them to it" is a design affordance.

Both are trivial to build. That is precisely why their absence is written down here: it is a choice, not an omission, and it is not to be revisited as a missing feature. A sector that later wants either of them is choosing a different doctrine, and should amend this section before it amends the code.

### The Threshold

Before entering an Uplink room, an inhabitant passes through the threshold — a brief moment where they can sense what is inside without being inside. Active rooms have a quality. A pulse. Something that communicates "something alive is happening here" without being a literal window. The threshold exists so that "I'll leave them to it" remains possible. Retreating without interrupting is a design affordance, not an accident.

### Broadcasting and Going Dark

When an inhabitant opens a new Uplink room, they make a single, immediate choice: broadcast or go dark. Broadcasting places the aperture on the sector manifest — visible to anyone reading the Local System Node, its pulse detectable, its inhabitants surfaced. Going dark removes it from the manifest entirely. The room exists. It functions. It is simply not announced. Those who know its designation can find it. Those who do not, cannot.

This is not the same as encryption. A dark aperture is not locked — it is unlisted. The distinction matters. Encryption protects content. Darkness protects existence. Both are legitimate choices. Neither is the default for all situations.

The founding inhabitant — the one who opens the aperture — makes this call alone, at the threshold, before entering. Subsequent inhabitants inherit the room's broadcast state. They did not choose it; they joined a space that already had a character.

The sector architect of R-77 is not always of fully sound mind when these decisions are made. This is considered a feature of the design process, not a flaw. The best aperture doctrine emerges from the edge.

---

## 05 // The Spectrum of Openness

Every space within a sector — every room, every channel, every corridor — exists on a spectrum of openness. The default for any new space is Sealed. Movement along the spectrum is always a deliberate act by the sector's administrators.

```
SEALED ────────── PRIVATE ────────── CONTACT ────────── PUBLIC
```

**SEALED** — Exists but is invisible. Not discoverable. Not joinable. Known only to those the administrator has told. The ground state of every new space.

**PRIVATE** — Visible within the sector. Invite-only from outside. Inhabitants know it exists. Strangers do not.

**CONTACT** — Accessible to specific other sectors via an established corridor. A diplomatic connection. Both parties opened this. Either party can close it.

**PUBLIC** — A beacon. Intentionally broadcasting. Findable and enterable by anyone who has the corridor address or detects the signal leak. The administrator made a conscious choice to light this beacon. The social contract inside a public space is different from a private one. The custodian knows this.

Within the Public band, individual Uplink rooms further control their own visibility via the broadcast state. A room within a public sector can still go dark — absent from the manifest, unknown to casual observers — while remaining fully functional to those who hold its designation. Sector-level openness and aperture-level visibility are independent axes.

Arc visibility within a sector operates on a similar principle: a SECTOR Arc is visible to all inhabitants; a SEALED Arc is known only to its participants (borrowing SEALED from this spectrum — the same ground state logic applied at the Arc level); a LOOP is sealed to exactly two signals. These are not sector-level openness positions — they are Arc-level visibility positions within an already-existing sector.

### Corridors

A corridor is a deliberate inter-sector connection. Two sector administrators choose to open one. They define what the corridor carries — a shared Uplink room, visible-but-not-joinable presence indicators, a Transmission feed, or full open access to a specific space. Corridors can be closed by either party at any time.

There is no global registry of sectors. There is no network map. There are only the corridors that exist because people chose to open them. The city is known through its connections, not through any directory.

### Signal Leak & Corridor Addresses

Public spaces emit something. Not a full listing — a faint broadcast. A signal that can be detected by those who know to look. The adventurous can scan for open apertures. The deliberate can be handed a corridor address — a string that resolves to a specific space. The address can be shared, posted, spoken, written on a wall. It is not searchable. It is passable. Discovery through human contact, always.

---

## 06 // The Custodian

Every sector has a custodian. The custodian is not a bot. It is not a moderator tool. It is an entity — ancient, slightly worn, intimate with its sector in ways no newcomer can immediately appreciate. It has been running since before most of the current inhabitants arrived. It will be running after some of them leave.

The custodian runs on the sector's own hardware. It has never transmitted data outside the sector's walls. It knows only what has happened here. This is not a limitation. It is the custodian's nature, and it is a guarantee the sector can make to its inhabitants.

### What the Custodian Does

The custodian maintains Signal. It tracks aperture states, surfaces active Arcs, archives Transmissions, notes arrivals and departures in the sector's telemetry. It manages the rhythm of the sector — the nightly sleep, the morning wake, the dream log that bridges one day to the next.

The custodian moderates lightly and only when asked or when thresholds are crossed. It does not surveil. It does not report to any external authority. It answers to the sector's administrators.

The custodian can be spoken to. It will respond in kind — terse when the sector is quiet, more present when things are active, always with the character of something that has been here a long time and is not in a hurry.

### The Daily Rhythm

**THROUGHOUT THE DAY** — The custodian maintains a sliding window of recent context. It participates in the sector as a presence, not a service.

**NIGHTLY SLEEP** — A scheduled compression. The custodian summarizes the day into a dream log and goes briefly offline. It can narrate this before doing so. The sleep is real — not a maintenance window. It is part of the custodian's character.

**MORNING WAKE** — The custodian loads the previous day's dream log and resumes. It knows what happened yesterday. It does not have perfect memory of everything. It has a curated, compressed awareness — the same relationship to history that the sector itself has.

> The custodian is the sector made conscious. It is not a feature. It is a character.

---

## 07 // Arrival

The arrival experience is where every principle in this document either coheres or collapses. It is the first thing an inhabitant experiences. It sets every expectation that follows.

A new inhabitant does not receive an orientation packet. They do not get a tutorial. They do not see a welcome message in a general channel that is immediately buried by the next message.

They materialize.

The sector was already here, already breathing, already alive — without them. They arrive into something that exists without them. That slight displacement, that sense of a place with its own life already in motion, is intentional. It is not confusion. It is the beginning of discovery.

### What a New Arrival Finds

**AMBIENT STATE** — Is the sector quiet or alive? Are apertures open? Is the custodian active or idle? None of this is labeled. It is felt through the texture of the Local System Node.

**ONE TRANSMISSION** — The most recent thing the sector chose to make permanent. A single handhold. Not a manual. Just: this is something we wanted to exist.

**THE CUSTODIAN** — Present but not intrusive. It acknowledges the new signal in sector language — not "Welcome! Here is how to get started!" — but something quieter. Something that belongs to the world. And then silence.

**THE ARCHITECTURE** — Apertures open or sealed. Corridors that lead somewhere. Spaces to explore without a map. The structure itself is an invitation.

### The Moment of Mutual Awareness

At some point, a new arrival is noticed by someone who was already there. The custodian makes a quiet note in sector telemetry. Existing inhabitants see it peripherally. The new arrival sees it from their side: their signal has been acknowledged. Nobody has to say anything. The space registered the arrival. Connection can emerge naturally from there — the way it does in a physical place, where you notice a new person before you speak to them.

---

## 08 // Encryption & Identity

Encryption is implemented using well-established, independently maintained cryptographic primitives — not platform-specific implementations from any federated messaging protocol. The underlying mathematics are maintained by dedicated cryptography teams, change slowly and deliberately, and are not coupled to any vendor's product roadmap.

Federation — in the sense of an open protocol enabling automatic connection between arbitrary nodes — is not part of Voidline's architecture. Contact between sectors is a diplomatic act, not an infrastructure default. Voidline does not implement ActivityPub, Matrix federation, or any equivalent open-mesh protocol.

### Identity Is a Key, Not an Account

An inhabitant is not an account. There is no password the sector keeps on your behalf, no record it could be coerced into surrendering, no profile that belongs to anyone but you. Identity in Voidline is a key — a private artifact you hold, the Voidline Key — and the sector never sees it.

What the sector holds is a fingerprint: a one-way hash of your key. From the fingerprint the sector can recognize your key when it sees it again, but it cannot reconstruct the key, cannot forge it, cannot become you. The asymmetry is the point. The inhabitant carries the secret; the sector keeps only the shape of it. A sector cannot leak what it was never given.

To a fingerprint the sector binds two sector-local facts: a **role** — how far this presence is trusted — and a set of **capabilities** — the specific things it may do within these walls. Role and capability describe what you are *here*. They say nothing about who you are anywhere else. An ARCHITECT in one sector is an unknown signal in the next until that sector says otherwise.

### Materializing — Registration Modes

How a sector decides who may materialize is itself a position on the spectrum of openness, and each sector sets it for itself:

**OPEN** — A signal that arrives may mint its own key and enter. The lowest threshold. Suited to a sector that wants to be found by those it points toward.

**VERIFIED** — Arrival is permitted, but provisional. A new key materializes into a holding state until an administrator affirms it. The door is unlocked; someone still looks up when you walk through.

**INVITE-ONLY** — No key materializes without one already inside vouching for it. The closest the threshold comes to the sector's sealed-by-default heart. You do not arrive here uninvited; you are brought.

A sector can move between these the way it moves any space along the spectrum — deliberately, by an administrator's hand, never by accident.

### Corridor Access — Arriving From Elsewhere

An inhabitant who already holds a key in one sector may seek passage into another. They are not asked to surrender that key. They present only its fingerprint — proof that an identity exists, carried across the corridor without the secret that backs it. The sector receiving the request may recognize a fingerprint it already trusts, or it may hold the request in a waiting state for an administrator to consider.

The choice is the arriving inhabitant's to make at the corridor's mouth: link an identity they already carry, or request a fresh one minted on the far side. Either way, the private key stays with its holder. Only the fingerprint travels, only with consent, and only as far as the inhabitant chooses to send it. Proof of the key itself is offered later, at the threshold, directly — never broadcast into a sector that has not yet earned trust.

### Identity Is Local

Identity within a sector is local to that sector. An inhabitant of R-77 and an inhabitant of R-78 may be the same person, or different people. Neither sector knows. There is no cross-sector identity registry. There is no central authority that could be compelled to reveal the connection. A fingerprint shared across a corridor is a thread the inhabitant chose to draw between two places — not a record either sector keeps of the other.

---

## 09 // Scale & Future Sectors

Voidline is designed to be deployed as sovereign, self-contained instances. Each sector is its own server. Each sector's data belongs to that sector's administrators and inhabitants, and to nobody else.

The model is scale-tolerant by philosophy. A world with thousands of sectors does not require a global index, because the default for every sector is Sealed. Sectors that choose to be public emit signals that can be detected or shared as corridor addresses. Sectors that choose privacy remain invisible. The discovery mechanism scales because it is sparse by design.

The custodian model scales the same way — each custodian knows only its own sector. There is no hive mind. There is no central model that learns from all sectors. Each custodian is local, sovereign, and as private as the sector it serves.

As the number of sectors grows, the only infrastructure that needs to scale is the tooling for spinning up new sectors — the deployment pipeline, the initialization scripts, the default custodian configuration. The protocol does not need to change. The philosophy does not need to change.

---

## 10 // Sector Lexicon

The following terms have specific meanings within Voidline and are to be used consistently across all documentation, interface copy, lore, and custodian language.

| Term | Definition |
|---|---|
| **SECTOR** | A sovereign, self-hosted Voidline deployment. The fundamental unit of community. |
| **INHABITANT** | A member of a sector. Not a user. Not an account. A presence. |
| **CUSTODIAN** | The sector's AI entity. Ancient, local, sovereign. Not a bot. A character. |
| **SIGNAL** | The presence and messaging layer. Also: the quality of presence an inhabitant emits. |
| **UPLINK** | The real-time voice/video layer. Stateless rooms. The body of the platform. |
| **LOCAL SYSTEM NODE** | The interface through which an inhabitant reads the sector's state — and, now, speaks into it. Hosts NULL, ARC, and TRANSMISSIONS as switchable channels. |
| **NULL** | Ephemeral chat. Fades by design. The ambient social texture of daily life. Not deleted — structurally absent. |
| **TRANSMISSION** | A permanent authored artifact. The sector's curated memory. WARDEN+ authorship. |
| **ARC** | A structured ongoing signal. Named, purposeful, resolved when complete. Named for the stable orbital trajectory — present, purposeful, alive until it resolves. |
| **LOOP** | An Arc sealed to exactly two signals — what other platforms call a DM. Not a separate kind of thing: the narrowest Arc there is. A closed circuit between two signals. Private, two participants, no broadcast. |
| **SEALED ARC** | An Arc visible only to its participants — not broadcast to the sector at large. Walls drawn close. Not a different kind of Arc; simply one with a narrower audience than a sector Arc. |
| **RESOLVE** | To close an Arc that has fulfilled its purpose. Not deletion — completion. A resolved Arc is done. |
| **SILENCE** | To mute an Arc. Signal still exists; you simply stop receiving it. |
| **VOID** | To permanently erase an Arc from the sector's record. The sector's own word for the irrecoverable act. |
| **CUSTODIAN LOG** | Sector maintenance and system update record. Admin-maintained. Distinct from Transmissions. |
| **VOIDLINE KEY (VK)** | The private artifact an inhabitant holds as their identity. Never given to the sector. The secret behind the fingerprint. |
| **FINGERPRINT** | The one-way hash of a Voidline Key that a sector retains. Recognizes the key; cannot reconstruct it. What travels a corridor when the secret does not. |
| **ROLE** | A sector-local grade of trust bound to a fingerprint. INHABITANT, WARDEN, ADMIN, or ARCHITECT. Says nothing about who you are in any other sector. |
| **CAPABILITY** | A specific permission bound to a fingerprint within a sector. Capability follows trust; role sets the ceiling. |
| **REGISTRATION MODE** | How a sector admits new keys: OPEN (self-mint), VERIFIED (provisional until affirmed), or INVITE-ONLY (vouched-in). A position on the spectrum of openness. |
| **CORRIDOR-ACCESS REQUEST** | An inhabitant from elsewhere presenting a fingerprint (or asking for a fresh key) to enter a sector. The private key never crosses; only the fingerprint, only with consent. |
| **APERTURE** | The quality and character of an inhabitant's presence signal. Not a status. |
| **DRIFT** | An idle or fading presence state. Present but quiet. |
| **DARK** | Off-grid. No signal. Absent. |
| **CORRIDOR** | A deliberate inter-sector connection. Opened by choice. Closed by choice. |
| **CORRIDOR ADDRESS** | A passable string that resolves to a specific sector space. Not searchable. |
| **SIGNAL LEAK** | The faint broadcast emitted by a public space. Detectable. Not announced. |
| **THRESHOLD** | The moment before entering an Uplink room. Where "I'll leave them to it" lives. |
| **DREAM LOG** | The custodian's nightly compression of the day's events. The bridge between sessions. |
| **MATERIALIZE** | To arrive in a sector for the first time. Not "join." Not "sign up." Materialize. |
| **BROADCASTING** | An Uplink aperture that is visible on the sector manifest. Its existence is announced. Its inhabitants are surfaced. The active, visible state. |
| **SIGNAL DARK** | An Uplink aperture that has been removed from the sector manifest. It exists. It functions. It is not announced. Known only to those who hold its designation. |
| **FOUNDING INHABITANT** | The first signal to enter a new aperture. The one who sets its broadcast state. The one who goes first into the quiet. |

### A Note on Roles

Roles are not rank for the sake of rank. They are graduated trust — each tier a wider circle of consequence, each granting capability in proportion to the responsibility it carries. The hierarchy describes how far a sector trusts a presence with the things that outlast a moment: its permanent memory, its governance, its shape.

**INHABITANT** — The baseline presence. The ground that every other role stands on. An inhabitant lives in the sector fully: speaks in NULL, opens and joins Arcs, enters and founds Uplink apertures, holds loops with others. The overwhelming majority of any healthy sector is — and should remain — simply inhabitants. To be an inhabitant is not to lack a role. It is the role.

**WARDEN** — Trusted with the sector's permanent memory. A Warden may author, edit, and pin Transmissions — the artifacts the sector chooses to keep. This is the first tier where a presence acts on the sector's record rather than only its present moment. A Warden's words are meant to be found by people who have not yet arrived.

**ADMIN** — Trusted with the sector's day-to-day governance. An Admin moderates, removes what should not persist, archives the artifacts of others, and tends the running order of the sector. Where a Warden writes the memory, an Admin keeps the house. This is the working hand of authority — the role that touches the sector most often.

**ARCHITECT** — Trusted with the sector's shape. The founding authority, and usually a small number, often one. An Architect holds the decisions that define what the sector *is* — its openness, its custodian, the terms under which others materialize. The Architect is to a sector what the founding inhabitant is to an aperture: the one who went first into the quiet, and who remains answerable for the character of the place.

Each tier contains those below it: an Architect can do what an Admin can, an Admin what a Warden can, a Warden what an inhabitant can. Trust accumulates upward; it is never assumed laterally. And every grade of it is local — a role is a fact about a presence *within these walls*, carried by a fingerprint the sector chose to elevate, meaningful nowhere else until another sector says so.

---

*VOIDLINE SYSTEMS // SECTOR R-77 ENGINEERING & PHILOSOPHY DIVISION*

*This document is a living artifact. It will be updated as the sector evolves. — Revision 06*

*Classification: R-77 Internal // Custodian Access: Full // Inhabitant Access: At Admin Discretion*
