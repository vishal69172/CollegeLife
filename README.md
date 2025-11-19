# CampusLife Android App

A Jetpack Compose starter app that centralizes common campus workflows such as weekly timetable, assignment tracking, hostel mess menus, and campus events.

## Stack
- Kotlin + Jetpack Compose + Material 3
- Navigation Compose for bottom navigation
- Simple in-memory repository (`FakeCampusRepository`) to mock real data sources

## Project structure
```
Mini_Project/
├── app/
│   ├── build.gradle.kts
│   └── src/main/
│       ├── java/com/example/campuslife/
│       │   ├── MainActivity.kt
│       │   ├── ui/.. (Compose scaffolding & theme)
│       │   ├── screens/.. (Home, Timetable, Assignments, Mess, Events)
│       │   └── data/.. (models + fake repository)
│       └── res/.. (icons, strings, themes)
├── build.gradle.kts
├── settings.gradle.kts
└── gradle.properties
```

## Getting started
1. Install the latest **Android Studio** (or Gradle 8.5+) and open the folder as a project.
2. If you don't have the Gradle wrapper yet, run `gradle wrapper` once to generate `gradlew` + the wrapper JAR (the configuration files are already set up).
3. Use `./gradlew assembleDebug` or the Android Studio "Run" button to deploy to an emulator/device.

Feel free to swap the fake repository with a real backend or local database once your APIs are ready.
