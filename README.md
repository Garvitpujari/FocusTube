# FocusTube 🎯

> An intent-aware YouTube focus extension that reduces distractions based on what you are using YouTube for.

## 🎥 Demo

[▶️ Watch the FocusTube Demo](https://drive.google.com/file/d/1UDm74_vmUkn6EnejvQSna4l3WlqT5AVG/view?usp=sharing)

---

## 💡 Problem

YouTube is a powerful platform for learning, listening, and entertainment.

However, when using YouTube for a specific purpose, features such as Shorts, recommendations, comments, autoplay, and other sections can become distractions.

For example, someone opening YouTube to watch a tutorial may end up scrolling through unrelated recommendations or Shorts.

## 🎯 Solution

**FocusTube** is a Chrome extension that lets users choose their current intent and automatically adapts the YouTube interface accordingly.

Users can choose from predefined modes such as:

- 📚 Learning
- 🎧 Listening
- 🎬 Entertainment
- 🎯 Specific Video

Individual settings can also be changed manually, creating a **Custom** configuration.

---

## 🚀 Features

### Intent Modes

#### 📚 Learning Mode

Designed to minimize distractions while learning.

- Hide Shorts
- Hide Home Feed
- Hide Recommendations
- Hide Sidebar
- Hide Trending
- Hide Explore
- Hide Comments
- Hide End Screen
- Disable Autoplay

#### 🎧 Listening Mode

Designed for music, podcasts, lectures, and other listening-focused use.

- Hide Shorts
- Hide Recommendations
- Hide Sidebar
- Hide Trending
- Hide Explore
- Keep Comments visible
- Keep End Screen visible
- Keep Autoplay enabled

#### 🎬 Entertainment Mode

Provides the normal YouTube experience.

- Shorts visible
- Home Feed visible
- Recommendations visible
- Sidebar visible
- Trending visible
- Explore visible
- Comments visible
- End Screen visible
- Autoplay enabled

#### 🎯 Specific Video Mode

Designed for watching one particular video while minimizing surrounding distractions.

- Hide Shorts
- Hide Home Feed
- Hide Recommendations
- Hide Sidebar
- Hide Trending
- Hide Explore
- Hide Comments
- Hide End Screen
- Disable Autoplay

---

## ⚙️ Custom Settings

Instead of selecting a predefined mode, individual settings can be changed manually.

Changing an individual setting automatically switches the intent to:

**⚙️ Custom**

Available controls:

- Hide Shorts
- Hide Home Feed
- Hide Recommendations
- Hide Sidebar
- Hide Trending
- Hide Explore
- Hide End Screen
- Hide Comments
- Disable Autoplay

---

## 🧠 How It Works

FocusTube has two main parts:

```text
                    FocusTube
                       │
             ┌─────────┴─────────┐
             ↓                   ↓
        Popup UI             YouTube Page
             │                   │
         popup.js            content.js
             │                   │
             └─────────┬─────────┘
                       ↓
              chrome.storage.local
