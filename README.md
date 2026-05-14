# Personal Study App

Single-page study system built with HTML, CSS, and JavaScript, designed around your subject structure and study workflow.

## Subjects Included

- English HL
- isiZulu FAL
- Mathematics
- Physical Science
- IT
- Business Studies
- Life Orientation

## Current Features

### 1. Notes System

- Subject-based notes with topic structure.
- Search notes and topic names.
- Expand/collapse topics.
- Copy notes quickly.
- Add your own topics and notes.
- Mark topics as mastered.
- Track last reviewed date per topic.
- Import/export notes as JSON.
- Restore full starter note pack without losing custom topics.
- Saves data in localStorage.

### 2. Practice / Quiz System

- Topic Quiz mode.
- Full Exam mode (timed).
- Past Paper mode (subject + year).
- Question types: multiple-choice, short answer, long answer.
- Instant scoring and answer review.
- Retry support.
- Past-paper pacing analytics with warning when behind pace.
- Approximate time-per-question analytics.
- Past-paper sets per subject with mark allocations and memo-point feedback.
- Subject-by-subject printable exam pack PDF export (question paper + memo + mark scheme).
- Year-wide exam pack ZIP export (all subjects available for the selected year).
- Exam packs include weak-topic focus and printable answer sheets with writing space.

### 3. Answer Checker

- Compare your answer against a model answer.
- Breaks answers into marking-point coverage and structure feedback.
- Shows likely missing key points.
- Gives a short improvement suggestion.
- Subject-specific rubrics:
	- English essay rubric
	- isiZulu literature rubric
	- IT program trace and code quality rubric

### 4. Progress Tracker

- Tracks quiz scores per subject.
- Highlights weak topics.
- Shows best and weak subject.
- Displays simple progress bars.
- Logs study time.
- Smart next actions based on weak topics and goal gaps.
- Confidence trend graph per subject (0-5).
- Progress forecast per subject using recent score trend, overall average, and confidence.
- Error logbook with mistake type, root cause, corrected method, and re-test date.
- Weekly mastery audit with done topics, at-risk topics, and exact next 7-day plan.
- Weekly audit PDF export (manual and automatic weekly export).

### 5. Study Planner

- Exam countdown.
- Daily rotation plan suggestion.
- Weak-topic and goal-gap weighted study plan.
- Unified priority engine that drives both the daily rotation plan and today-session tasks.
- Exam blueprint weighting by mark weight and frequency.
- Adaptive today-session task generator from due topics, unresolved errors, and weak subjects.
- Daily target system for each subject (minutes, questions, accuracy target).
- End-of-day accountability task assignment if targets are incomplete.

### 6. Notifications + Accountability

- 2-hour reminder notifications for incomplete daily targets (while the app tab is open).
- Accountability list logs physical training tasks assigned for missed daily targets.

### 6. Goals System

- Set per-subject score targets.
- Compare current score vs target.

### 7. Revision System

- Flashcards from quiz content.
- Quick quiz prompt.
- Reminder list.
- Spaced repetition scheduler with automatic due dates per topic.
- Mistake drill queue for unresolved errors and low-scoring quiz topics.

### 8. Resource Library

- Save notes, PDF, video, and past paper links.
- Organize by subject and topic.

## Run Locally

1. Open this folder in a browser by running a local server, for example:

```bash
cd /workspaces/Study-App
python3 -m http.server 5500
```

2. Open:

```text
http://localhost:5500
```

## Project Files

- `index.html` - home dashboard showing subject cards and focus previews
- `dashboard.html` - full subject dashboard view
- `subjects/*.html` - dedicated subject entry pages that redirect to `dashboard.html` with the selected subject
- `home.js` - home page subject dropdown navigation
- `styles.css` - visual style and responsive layout
- `app.js` - dashboard logic, localStorage, rendering, and interactions

## Roadmap

- Version 2: more advanced answer checking + stronger planner automation
- Version 3: AI assistant and deeper analytics

## Recommended Pass-Rate Enhancements

To push toward very high performance, add these next:

- Daily streak + habit tracker with missed-day alerts.
- Question-by-question mark allocation for more exact grading in quizzes.
- Subject-specific oral and essay rubric templates for more subjects.
- Cross-subject revision packs generated from the forecast engine.