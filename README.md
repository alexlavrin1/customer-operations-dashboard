# Payment recovery demo

A small, adapted portfolio demonstration of a payment-recovery workflow. Every customer, contact, amount and activity is fictional. Select a customer to inspect a failed payment, then simulate a follow-up. The action changes the page in memory and resets on reload; it does not send an email or process a payment.

## Run locally

Open `index.html` in a modern browser. No dependencies, accounts, environment variables, backend or network services are required.

## Scope

The original workflow included Stripe for payment events, Slack for internal notifications, email for customer follow-ups, and AI-powered automations for contacting customers.

This standalone demo uses fictional data and simulates follow-ups locally. It does not use AI, connect to Stripe, Supabase, Slack or email, send messages, process payments, or store changes.
