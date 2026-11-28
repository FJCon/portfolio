---
layout: ../../layouts/post.astro
title: Push notifications from WordPress to a mobile app
description: How I turned a WordPress site into a push notification backend for a React Native app, with deep links and delivery metrics.
dateFormatted: November 25th, 2026
---

![WordPress to React Native workflow](/portfolio/assets/images/WordPress-to-React-Native-Workflow.png)

## Introduction

Many mobile apps consume their content from a WordPress site. The editors already work there every day, so **why not send push notifications from WordPress too?**

In this post I explain how I implemented it. The editor writes a notification in the WordPress admin, chooses which screen of the app it should open, and the backend sends it through Expo. The app then reports back when the notification is received or opened.

## Architecture overview

```text
WordPress admin ──► WordPress plugin ──► Expo Push API ──► FCM / APNs ──► Mobile app
       ▲                                                                     │
       └──────────────── REST endpoint: "received" / "opened" ◄──────────────┘
```

* **WordPress plugin (PHP):** admin page, REST API, database tables and a scheduled task.
* **Expo Push Service:** a single API that sends to both Firebase (Android) and Apple (iOS).
* **Mobile app (React Native + Expo):** registers its token, handles taps and reports events.

## Step 1: Storing the Expo tokens

WordPress needs to know where to send each notification. For this, you have to implement a method that saves each device's **Expo push token** in the database. Saving the **operating system** (`android` or `ios`) is optional, but it makes it possible to see the metrics by platform later.

The app sends its token to a REST endpoint when it starts, and again whenever the token changes. I recommend signing these requests, so nobody can register fake devices.

## Step 2: The data model

I used four tables, keeping **the current state** separate from **the history**:

* `app_push_tokens`: each device's token, platform and whether it is active.
* `app_push_notifications`: one row for each notification written by the editor.
* `app_push_notification_attempts`: one row for each device a notification was sent to, with Expo's response.
* `app_push_notification_events`: `received` and `opened` events reported by the app.

The events table has a unique key on `notification_id + device_id + event_type`, so if the app sends the same event twice, it still counts only once.

## Step 3: Sending the notification

In the admin form, a **Destination** selector lets the editor choose between an **external URL** and an **internal screen** of the app. For detail screens, a search box finds the post by title or ID. The server builds a deep link and sends it to Expo:

```json
{
  "to": "ExponentPushToken[...]",
  "title": "New activity",
  "body": "Tap to see the details",
  "data": {
    "notification_id": 987,
    "url": "myapp://agenda/789"
  }
}
```

`notification_id` is used for metrics, and the ID in the URL is the post. They are different IDs, and mixing them up is an easy mistake to make.

## Step 4: Tickets, receipts and invalid tokens

Expo confirms delivery in two stages. A **ticket** means Expo accepted the message, but not that the phone received it. A **receipt** is the result from Firebase or Apple, available a few minutes later.

A WP-Cron task fetches the pending receipts every 15 minutes. Tokens that Expo reports as `DeviceNotRegistered` are deactivated, but their history is kept.

## Step 5: Deep linking in the app

When the user taps a notification, the app reads `data.url` and opens the right screen, whether the app is open, in the background or closed. The app only accepts known routes and valid IDs, waits until navigation is ready, and ignores duplicate taps.

## Step 6: Keeping the metrics in WordPress

The app reports `received` and `opened` to a REST endpoint, and the WordPress dashboard shows the last 30 days with charts and a breakdown by Android and iOS.

If your app is built with React Native and Expo, saving the metrics in your own WordPress database has an extra advantage: **you don't depend on how long Expo keeps the data (60 days)**. The full history of every notification stays on your site, and you can query it whenever you need.

## Lessons learned

* **"Sent" is not "delivered".** Only an event from the device proves the notification arrived.
* **Make events idempotent.** Mobile networks fail and apps retry, so duplicates will happen.
* **Validate on both sides.** The backend only builds valid links, and the app only accepts valid links.

This project showed me that WordPress can be much more than a CMS: with a custom plugin, it works as a complete backend for a mobile app.

What do you think? Would you use WordPress as a backend for push notifications?
