---
name: IE Global System Proposal
overview: "A plan to implement the IE Global proposal: (A) an ISD-owned digital commerce platform for merch and essentials, and (B) an interactive system map with Narrative Focus Mode that introduces the system through three focused stories so stakeholders understand and decide before reading the written proposal."
todos: []
isProject: false
---

# IE Global System — Implementation Plan

## Scope

**Two deliverables, intentionally separated**


| Layer          | Deliverable                      | Purpose                                                                                                                 |
| -------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **A. Product** | **ISD Store Platform**           | Commerce, payments, automated order routing, supplier fulfilment, admin governance — **zero additional staff workload** |
| **B. Method**  | **Interactive System Narrative** | One visual system overview with three Focus Mode narratives; the written proposal becomes supporting material           |


**Key idea:**
The presentation layer (B) is the **attachment and alternative entry point**.
The platform (A) is the **system it describes**.

*Platform scope is defined by the ISD Webshop Proposal (v1.0); this plan aligns implementation with that document.*

---

## Part B — Interactive System Map

*(Priority: "proposal first" experience)*

### Baseline state — Full system map

A single, calm overview that answers:

> "What exists in this system?"

This is **orientation**, not documentation.

**Entities shown:**

- Parents & students
- ISD Store Platform (the product)
- Payment providers
- Suppliers
- ISD admin oversight

**Interaction rule:**
No hover tricks. The map is the default view.
Focus Mode is **explicit mode switching** (e.g. "Focus on this story").

---

## Narrative Focus Mode — Mechanics

When a narrative is selected:

- Background becomes white
- Non-relevant elements disappear
- Relevant elements move forward and align
- Layout collapses into a **single, linear narrative**
- Short explanatory copy replaces long proposal text

**Anchor line:**

> *"Here is the part that matters right now."*

---

## The Three Narratives (and only three)


| #   | Narrative                           | Purpose                    | Collapsed elements                                                      | Core message                                    |
| --- | ----------------------------------- | -------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------- |
| 1   | **How an order works**              | Remove operational fear    | Order placed → System processes → Supplier fulfils → Delivery completed | *"One action in. Everything else automated."*   |
| 2   | **What the platform actually does** | Justify custom build       | Payment confirmation → Routing logic → Status sync → Data ownership     | *"This is the brain. This is why it's custom."* |
| 3   | **What ISD controls**               | Authority without workload | Product approval → Supplier approval → Reporting → Governance           | *"Full control. No execution."*                 |


**Constraint:**
Never more than three narratives.
Each narrative is a **distinct mode** of the same map.

---

## Part A — ISD Store Platform

*(The product the map describes; scope from ISD Webshop Proposal v1.0)*

### One store, two product lanes


| Lane                           | Content                                                                                                 | Fulfillment                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Lane 1 — ISD Merch**         | Branded clothing, PE kit, bottles, bags, caps; e.g. "New Campus Collection"                             | Print-on-demand or bulk pre-orders; ship to home or campus pickup  |
| **Lane 2 — School Essentials** | Approved items for class & exams: calculators, geometry sets, stationery, year-group packs, DP/MYP kits | Supplier ships to home or bulk to campus; ISD chooses per category |


*Essentials lane is framed as solving stress for parents and students, not "shopping".*

### Core capabilities (from proposal)

- **Commerce**
Custom storefront; product and variant management; catalog and product approval controlled by ISD; visibility controls (Primary, Secondary, whole school); year-group packs and bundles.
- **Payments**
Certified PSP (Stripe, Adyen, or Mollie); iDEAL and card (optional Bancontact); VAT-ready receipts; refunds via admin; optional pay-by-invoice for internal/staff.
- **Order routing & fulfilment**
Flexible routing per category/campus/campaign; API, supplier portal, or email-based routing (MVP); order status flow: received → processing → shipped / ready for pickup; returns handled by suppliers with clear policies at checkout.
- **Admin & governance**
Dedicated admin dashboard; product/order management and approvals; role-based access (Admin, Finance, Fulfillment, Communications); exportable sales and finance reports (CSV); audit log; reporting and analytics (sales by category/campus/period, adoption trends, demand signals, campaign tracking).
- **Deployment & compliance**
Branded subdomain (e.g. store.internationalschooldelft.com); EU hosting; GDPR-compliant; ISD-owned database and source code; no dependency on Shopify/WooCommerce.

**Note:**
Detailed UX, supplier shortlist, and launch categories are confirmed in kickoff and Discovery Sprint; the map and narratives define the **conceptual system**.

### Roles & responsibilities (from proposal)


| Party              | Role                                                                                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ISD**            | Approves product categories and policies; chooses fulfillment model; approves suppliers; assigns 1–2 staff contacts for approvals and operations oversight. |
| **IE Global**      | Builds and maintains the platform; integrates payments and supplier routing; onboard suppliers and trains ISD staff; provides ongoing technical support.    |
| **Suppliers**      | Maintain stock/catalog where applicable; fulfill orders; handle shipping and returns per agreed SLA.                                                        |
| **House of GRATE** | Website and marketing site remain theirs; styling and link integration aligned (no overlap).                                                                |


---

## Recommended Phasing

### Phase 1 — Narrative experience (proposal entry point)

Build the interactive system map with three Focus Mode narratives as a **standalone web experience**.
No backend commerce yet.

**Outcome:**
A one-page visual you can send with:

> "I realised it might be easier to look at a visual system overview first, before diving into the written proposal."

---

### Phase 2 — Platform (the product)

Design and build the ISD Store Platform to match the map and the proposal.

*Launch scope (proposal Phase 1):* Storefront + ISD branding; product structure (merch + essentials); payment integration; supplier order routing (MVP); admin panel + training; reporting exports; policies (returns, shipping, pickup); launch support.

*Scale scope (proposal Phase 2):* Advanced supplier integrations (API where possible); year-group packs and seasonal drops; improved finance automation and reconciliation; optional multilingual UX (EN/NL).

**Outcome:**
The real system the narrative describes.

---

### Phase 3 — Alignment

Keep the narrative experience aligned with the live platform:

- Same entities
- Same three stories
(Optional: link narratives to real admin/reporting views.)

---

## Design & UX Principles

- Calm, complete overview first
- Mode switching, not hover gimmicks
- White background in Focus Mode
- Non-relevant elements removed, not dimmed
- Short copy; no paragraphs
- Respect for time: *"understand in under a minute"*
- Proposal becomes **supporting material**

---

## Technical Direction (to be finalised in implementation)

- **Narrative experience:**
  Lightweight front-end (React / Next / Vue / Svelte), state-driven modes, SVG/canvas map, copy defined in config.
- **Platform:**
  Custom web platform (no Shopify/WooCommerce); Next + API (or equivalent); PSP integration (Stripe / Adyen / Mollie); database and supplier integrations; admin UI; EU-based hosting and GDPR-aware architecture.

---

## One-sentence summary (final, locked)

**IE Global designs and builds school-owned digital systems and introduces them through interactive system narratives so stakeholders understand, trust, and decide—before they read the proposal.**