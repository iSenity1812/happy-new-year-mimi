
# 🎯 Project Plan: Scrolltelling Web App – Lunar New Year 2026

## Project Name

**Blazing Journey 2026 – A Personalized Lunar Scroll Experience**

---

## 1. Project Overview

An interactive scroll-based storytelling web app that delivers a romantic Lunar New Year 2026 greeting.

Users scroll through animated scenes, and at the end, they can choose between two predefined Vietnamese love messages. A floating music card enhances the emotional experience.

Primary Goal:

* Create an emotional, shareable New Year experience
* Allow message selection
* Integrate a free music API
* Mobile-first design

---

## 2. Core Experience Flow

### Section 1 – Opening Scene

* Sunrise animation
* Firework particles
* Text fades in:

> “Tết 2026 đang đến…”

---

### Section 2 – Journey Animation

* Running horse (Year of the Horse theme)
* Warm golden lighting
* Subtle romantic instrumental music starts (muted until user clicks play)

---

### Section 3 – Emotional Build-up

Text appears line by line:

> “Một năm mới…”
> “Một hành trình mới…”
> “Và anh vẫn muốn đi cùng em.”

---

### Section 4 – Message Selection (New Feature)

User sees:

**“Chọn lời chúc anh muốn gửi đến em:”**

Two selectable cards:

---

### Option 1

> **Chúc em yêu năm mới 2026 luôn xinh đẹp, rạng rỡ như ánh nắng đầu xuân.
> Mong mọi điều may mắn, hạnh phúc và thành công sẽ đến với em.
> Anh sẽ luôn ở bên cạnh em, không chỉ năm nay mà là thật nhiều năm sau nữa.**

---

### Option 2

> **Năm mới đến rồi, chúc cô gái anh thương luôn vui vẻ, bình an và đạt được mọi ước mơ.
> Hy vọng 2026 sẽ là một năm chúng ta cùng nhau tạo thêm thật nhiều kỷ niệm đẹp.**

---

When user selects one:

* Card glows softly
* Scroll continues to final cinematic section
* Selected message is displayed full screen with animated typography

---

## 3. Music Card Integration (Free API)

### Recommended: Deezer Public API (Free)

Why:

* No login required
* 30-second preview MP3
* Album cover available
* Fully customizable UI

Music Card Component:

Displays:

* Album cover
* Song title (e.g. “Xuân Yêu Thương – Instrumental”)
* Play / Pause button
* Subtle glowing border animation

Behavior:

* Appears after first scroll
* Auto-muted (user must click to play)
* Volume fades slightly during final message reveal

---

## 4. Tech Stack

Frontend:

* Next.js
* Tailwind CSS
* Framer Motion (scroll animations)
* Lottie (horse animation)

Music:

* Deezer API fetch
* HTML5 audio element

Routing:

```
/2026/[name]
```

Example:

```
/2026/Mi
```

Final message auto-inserts name if needed:

> “Mi, năm 2026 này…”

---

## 5. UX Details

### Mood Direction

Romantic – Warm – Intimate

Color palette:

* Deep red
* Champagne gold
* Soft sunset orange

Typography:

* Serif headline (romantic)
* Clean sans-serif body

---

## 7. Future Enhancements

* Add background voice reading the message
* Export as vertical video
* Add custom background photo upload
* Share-to-Instagram story format

---


Bạn muốn đi tiếp theo hướng kỹ thuật hay tối ưu cảm xúc trước?
