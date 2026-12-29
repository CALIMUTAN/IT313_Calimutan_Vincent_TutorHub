# TutorHub – Campus Peer Tutoring Application

TutorHub is a mobile application that allows students to discover, book, and manage peer tutoring sessions with schedule conflict detection, GPS check-in, and notification reminders.

**Developer:** Vincent S. Calimutan  
**Subject:** IT313 – Mobile Programming

## Screenshots

| Login | Sessions |
| :---: | :---: |
| <img src="screenshots/login.png" width="250"> | <img src="screenshots/sessions.png" width="250"> |

| My Bookings | Profile |
| :---: | :---: |
| <img src="screenshots/bookings.png" width="250"> | <img src="screenshots/profile.png" width="250"> |

## Features

- Register and log in using a student account.
- Browse available tutoring sessions.
- Search sessions by subject or tutor name.
- Filter sessions by category.
- Browse sessions grouped by weekday.
- View tutoring session details.
- Book sessions with student ID and topic validation.
- View and cancel personal bookings.
- Receive warnings when tutoring schedules overlap.
- Check in within 200 meters of the tutoring venue.
- Schedule and cancel local notification reminders.
- Change profile photos using the camera or gallery.
- Restore saved search filters and profile photos.
- Access personal bookings securely through Row Level Security.
- Retry failed server requests.
- Install and run the standalone Android application.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React Native | Builds the mobile application and its user interface. |
| Expo | Provides the development environment and native device integration. |
| TypeScript | Provides type safety for components, data, and navigation. |
| React Navigation | Manages stack navigation, bottom tabs, and modal screens. |
| Zustand | Manages shared search filters and profile photo state. |
| TanStack Query | Handles server requests, caching, mutations, and data refreshing. |
| Supabase | Provides authentication, database storage, and Row Level Security. |
| AsyncStorage | Persists filters and profile photo information locally. |
| Expo Image Picker | Provides access to the camera and photo gallery. |
| Expo Location | Retrieves the student's current GPS coordinates. |
| Expo Notifications | Schedules and cancels local notification reminders. |
| Jest | Runs automated unit and component tests. |
| React Native Testing Library | Tests component behavior and screen rendering. |
| Expo Vector Icons | Provides icons for application navigation. |
| EAS Build | Generates the standalone Android APK. |

## Project Structure

```text
TutorHub/
├── assets/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── types/
│   └── utils/
├── __tests__/
├── screenshots/
├── supabase/
│   └── schema.sql
├── App.tsx
├── app.json
├── eas.json
├── .env.example
├── package.json
└── README.md
```

## Navigation Structure

```text
RootNavigator
│
├── SplashScreen
│
├── AuthStack
│   ├── Login
│   └── Register
│
└── App Stack
    ├── AppTabs
    │   ├── Sessions
    │   ├── My Bookings
    │   └── Profile
    │
    ├── SessionDetails
    └── BookSession (Modal)
```

The RootNavigator determines which screens are displayed based on the authentication session. Unauthenticated users access the authentication stack, while authenticated users access the main application.

### Route Parameters

| Route | Parameters |
| --- | --- |
| Login | None |
| Register | None |
| Sessions | None |
| My Bookings | None |
| Profile | None |
| SessionDetails | `{ sessionId: number }` |
| BookSession | `{ sessionId: number }` |

Only the session ID is passed to the SessionDetails and BookSession screens. The corresponding session information is retrieved through the application's hooks.

This avoids passing entire session objects between screens and maintains type-safe navigation.

## State Management

| State | Location | Reason |
| --- | --- | --- |
| Form inputs and validation | React useState | Form values are only needed within their respective screens. |
| Search and category filters | Zustand | Filters can be shared and accessed independently of individual components. |
| Profile photo | Zustand | Provides centralized access to profile photo information. |
| Authentication session | React Context | Makes authentication information available throughout the application. |
| Sessions and bookings | TanStack Query | Manages remote data, caching, loading, errors, and mutations. |
| Persistent filters and profile photo | AsyncStorage | Restores locally saved information after restarting the application. |

Separating local, global, server, and persistent state makes the application easier to maintain and reduces unnecessary data duplication.

## Schedule Conflict Detection

TutorHub checks whether a new tutoring session overlaps with an existing booking.

A conflict occurs when two different sessions are scheduled on the same day and satisfy the following conditions:

```typescript
candidate.day === existing.day &&
candidate.start_time < existing.end_time &&
candidate.end_time > existing.start_time
```

The conflict detection function returns the first conflicting session or null if no conflict exists.

### Example

| Session | Day | Start | End |
| --- | --- | --- | --- |
| Data Structures | Monday | 3:00 PM | 4:30 PM |
| Calculus 1 | Monday | 3:30 PM | 5:00 PM |

These sessions overlap by one hour.

When a conflict is detected, TutorHub displays a warning containing the conflicting session and its schedule. Students can cancel the booking or continue by selecting Book Anyway.

Conflicting bookings are also identified using a Conflict label in the My Bookings screen.

Sessions scheduled on different days or sessions with touching time boundaries are not considered conflicting.

## Additional Enhancement

### Weekday Session Grouping

The additional enhancement implemented in TutorHub is weekday session grouping using React Native's SectionList.

Instead of displaying all tutoring sessions in a single continuous list, sessions are organized according to their scheduled weekday.

This improves readability and helps students identify available tutoring sessions throughout the week.

Search and category filtering remain functional within the grouped session list.

## Device Features

### GPS Check-in

The application retrieves the student's current location using Expo Location and calculates the distance from the tutoring venue using the Haversine formula.

- Distance of 200 meters or less: Check-in is accepted.
- Distance greater than 200 meters: Check-in is refused.

Successful check-ins update the booking status and display a Checked In badge.

### Local Notification Reminders

Students can schedule a local notification containing the tutoring subject and room.

For demonstration purposes, the reminder is scheduled with a 10-second delay.

Students can also cancel a pending reminder.

### Profile Photo

Students can select a profile photo using the camera or photo gallery.

The selected photo URI is managed through Zustand and persisted locally using AsyncStorage.

## Database and Security

TutorHub uses Supabase for authentication and database management.

The application contains two main database tables:

- `sessions` – Stores tutoring session information, schedules, rooms, coordinates, and available seats.
- `bookings` – Stores student bookings, topics, user information, and check-in status.

Row Level Security policies restrict students to their own booking records.

The four booking policies control the following operations:

- SELECT – View personal bookings.
- INSERT – Create personal bookings.
- UPDATE – Update personal bookings.
- DELETE – Delete personal bookings.

The database schema, policies, and starter data are provided in `supabase/schema.sql`.

## Requirements

- Node.js
- npm
- Expo Go
- Supabase account
- Android device

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/CALIMUTAN/IT313_Calimutan_Vincent_TutorHub.git
cd IT313_Calimutan_Vincent_TutorHub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a Supabase project and execute the SQL commands from the following file using the Supabase SQL Editor:

```text
supabase/schema.sql
```

This creates the database tables, Row Level Security policies, and starter tutoring sessions.

### 4. Configure environment variables

Copy `.env.example` to `.env`.

Windows CMD:

```cmd
copy .env.example .env
```

Git Bash:

```bash
cp .env.example .env
```

Provide the required Supabase environment variables:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Only the Supabase public anon key should be used in the application. Do not commit the actual `.env` file or private service role key.

### 5. Run the application

```bash
npx expo start
```

Scan the generated QR code using Expo Go on an Android device.

## Demo Account

A dedicated student demo account is available for application testing.

**Email:** INSERT_DEMO_EMAIL

The demo password is provided separately to the instructor for security purposes.

Users may also register a new student account through the registration screen.

## Automated Testing

The application uses Jest and React Native Testing Library to verify business logic and component behavior.

| Test | Number of Tests |
| --- | ---: |
| Session filtering | 6 |
| Schedule conflict detection | 4 |
| Distance calculation | 3 |
| SessionCard component | 2 |
| SessionsScreen component | 2 |
| **Total** | **17** |

### Run the tests

```bash
npm test -- --runInBand
```

### Verify TypeScript

```bash
npx tsc --noEmit
```

### Verify Expo compatibility

```bash
npx expo-doctor
```

## Performance and Error Handling

The application implements the following features:

- `React.memo` to reduce unnecessary SessionCard rendering.
- `useMemo` to optimize derived data.
- `useCallback` to maintain reusable event handlers.
- Error Boundary to handle unexpected rendering errors and provide a retry option.
- TanStack Query to manage loading, error, empty, and retry states.

## Debugging Experience

### Android Prebuild Failure

**1. Reproduce**

The initial Android APK build was started using:

```bash
eas build --platform android --profile preview
```

The build failed during the Prebuild phase.

**2. Locate**

The EAS build logs identified two issues:

- The application icon could not be accessed at `./assets/icon.png`.
- The required `expo-font` peer dependency was missing.

**3. Explain**

The icon filename had a capitalization mismatch. Windows accepted the filename, but the Linux-based EAS build environment required an exact filename match.

The application also required `expo-font` as a dependency for its vector icons.

**4. Fix**

The icon filename was corrected to `icon.png`, and the missing dependency was installed using:

```bash
npx expo install expo-font
```

The project configuration was verified using:

```bash
npx expo-doctor
```

All 20 Expo Doctor checks passed, and the subsequent Android APK build completed successfully.

## Android Preview Build

| Property | Value |
| --- | --- |
| Application Name | TutorHub |
| Version | 1.0.0 |
| Android Package | com.calimutan.tutorhub |
| Build Profile | Preview |
| Build Type | APK |

The project uses three EAS build profiles:

- Development
- Preview
- Production

The preview profile generates an installable Android APK.

### Build Command

```bash
eas build --platform android --profile preview
```

### APK Download

[Download TutorHub Android APK](https://expo.dev/accounts/vince_calimutan/projects/tutorhub/builds/41b46845-84d6-4976-aa89-dc16e0e7c1fa)

The standalone application can run without Expo Go or a development server. An internet connection is required for Supabase authentication and database operations.

## GitHub Repository

https://github.com/CALIMUTAN/IT313_Calimutan_Vincent_TutorHub

Developed by Vincent S. Calimutan as part of IT313 – Mobile Programming.