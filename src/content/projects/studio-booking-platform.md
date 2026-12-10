---
status: in-development
title: Studio Booking Platform
order: 3
summary: A full-stack platform for studios to run classes, credits and payments.
client: Personal project
role: Full-stack development
year: "2026"
highlights:
  - "A multi-tenant Laravel and Vue app for studios to run classes, credits and Stripe payments"
  - "Credits kept as an auditable ledger, added only by a Stripe webhook that is safe to receive twice"
  - "Row locks for the last spot, schedules that survive the clocks changing, and a test for every business rule"
tags:
  - Laravel
  - Vue
  - Inertia
  - PostgreSQL
  - Stripe
video:
  mp4: /projects/studio-booking-platform/scroll.mp4
  large:
    webm: /projects/studio-booking-platform/scroll-1440.webm
    mp4: /projects/studio-booking-platform/scroll-1440.mp4
  poster: /projects/studio-booking-platform/poster.webp
links:
  - label: View code
    href: https://github.com/tac3563/studio-booking-platform
features:
  - title: Studios kept apart
    body: Signing up creates a studio, and owners invite instructors by email with signed links that expire. Every studio's data is scoped to it, with tests confirming a user from one studio gets a 404 for anything in another.
  - title: A timetable that survives the clocks changing
    body: Class types and weekly schedules ("Tuesdays 18:30"), with sessions generated a few weeks ahead by a scheduled job. A public week view filters by class type and instructor and shows spots left.
  - title: Credits you can audit
    body: Every credit given, spent, refunded or expired is its own row, and the balance is a sum. Owners can grant credits by hand, so booking works before payments exist.
  - title: Booking, cancelling and the waitlist
    body: Booking spends a credit and cancelling before the studio's window refunds it. When a class is full, members join the waitlist, and the next person with a credit is booked and emailed the moment a spot opens.
  - title: Buying credits with Stripe
    body: Credit packs through Stripe Checkout, with a drop-in as a one-credit pack. Credits are only ever added by Stripe's webhook, never by the redirect back to the site.
  - title: Instructor register and owner dashboard
    body: Instructors see today's classes, check people in and mark no-shows. Owners see bookings, how full classes are, credit sales and new members.
  - title: A public timetable API
    body: The same timetable as a read-only JSON API, with API Resources and rate limiting.
  - title: A demo anyone can try in a minute
    body: Two fictional studios in different timezones with a busy timetable, one-click logins for owner, instructor and member, and Stripe test cards for a full purchase.
stack:
  - name: Laravel
    reason: Policies, queues, the scheduler, mail and API Resources are all built in, so the time goes on the rules of the business rather than wiring.
  - name: Vue 3 & Inertia
    reason: Laravel's Vue starter kit gives me auth and components out of the box. Inertia lets controllers hand data straight to Vue pages, so there's no separate API to build and keep in step for the app itself.
  - name: TypeScript
    reason: Typed page props on the Vue side, so a change to what a controller sends shows up as an error rather than a blank on the page.
  - name: PostgreSQL
    reason: Real row locks, transactions and constraints for the booking and payment rules, and the same database in CI as in production.
  - name: Stripe Checkout
    reason: A hosted checkout keeps card details off my server entirely. One payment flow, done properly, rather than two done thinly.
  - name: Pest, Larastan & Pint
    reason: Every rule gets a Pest feature test named after it ("member can't book a full class"). Larastan catches type mistakes before they run, and Pint keeps the code style out of review.
  - name: GitHub Actions
    reason: From the first pull request, CI runs lint, static analysis and the tests against a real Postgres service.
challenges:
  - title: The last spot
    body: Two people book the final place at the same moment. Booking runs in a transaction with lockForUpdate on the session row, and a test fires both bookings at once to check that only one wins. The lock keeps the capacity check and the booking together, where a unique constraint or a counter would each cover only half of it.
  - title: Keeping studios apart
    body: A global scope on studio_id, route model binding scoped to the studio, and a policy on every action, all backed by tests. One shared database rather than one per studio, because it's simpler to run and query, with tests confirming one studio never sees another's data.
  - title: Timezones and clock changes
    body: Schedules are stored in local time with the studio's timezone, and each session gets a UTC start. A class at 18:30 stays at 18:30 through the March and October clock changes, with tests either side of each.
  - title: Webhooks that arrive twice
    body: Stripe retries events, so each event id is stored with a unique constraint. A repeated event does nothing, and credits only ever come from the webhook.
  - title: Jobs that fail halfway
    body: Cancelling a class with twenty people booked queues a refund and an email for each of them as separate jobs, so a retry never refunds anyone twice.
---

## Brief

A multi-tenant booking platform for small studios such as yoga, pilates and climbing gyms. Each studio runs its own timetable, members book classes with credits they buy through Stripe, instructors take the register, and owners see how the week is going.

Underneath, it's built around the parts of a product that have to be right: who owns which data, who can do what, money, timezones, and what happens when two people book the last spot at the same moment.

The design is done and the build is under way, in small, tested pull requests. This page sets out the plan, and a full case study will replace it once the app is live.

## Architecture

**One database, scoped by studio.** Every studio's data carries a `studio_id`, a global scope filters by it, and policies check every action. Studios live in the path (`/s/{studio}`) rather than on subdomains, so deploys need no wildcard DNS or certificates.

**Credits as a ledger, not a balance.** A balance column drifts and can't explain itself. A ledger of rows can be traced, audited and refunded, and expiry is just another row.

**Money only from the webhook.** The redirect back from Stripe can be skipped, faked or repeated, so it only shows a message. The `checkout.session.completed` webhook is the one place that adds credits, and it's safe to receive twice.

**Slow work on the queue.** Emails, reminders, waitlist promotion and generating upcoming sessions all run as queued or scheduled jobs, each small enough to retry safely.

**A rule, a test.** Every business rule has a Pest feature test named after it, such as "a member can't book a full class". CI runs them against a real Postgres on every pull request, alongside Larastan and Pint.
