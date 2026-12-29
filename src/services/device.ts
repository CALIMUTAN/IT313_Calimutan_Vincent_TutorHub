import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function getCurrentLocation() {
    const permission =
        await Location.requestForegroundPermissionsAsync();

    if (!permission.granted) {
        throw new Error('Location permission is required.');
    }

    const location =
        await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
        });

    return location.coords;
}

export async function cancelReminder(bookingId: number) {
    const reminders =
        await Notifications.getAllScheduledNotificationsAsync();

    const existing = reminders.find(
        (item) => item.content.data?.bookingId === bookingId
    );

    if (!existing) return false;

    await Notifications.cancelScheduledNotificationAsync(
        existing.identifier
    );

    return true;
}

export async function toggleReminder(
    bookingId: number,
    subject: string,
    room: string
) {
    if (await cancelReminder(bookingId)) {
        return false;
    }

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(
            'reminders',
            {
                name: 'Tutoring Reminders',
                importance: Notifications.AndroidImportance.HIGH,
                sound: 'default',
                vibrationPattern: [0, 250, 250, 250],
                enableVibrate: true,
            }
        );
    }

    const permission =
        await Notifications.requestPermissionsAsync();

    if (!permission.granted) {
        throw new Error('Notification permission is required.');
    }

    await Notifications.scheduleNotificationAsync({
        content: {
            title: 'TutorHub Reminder',
            body: `${subject} at ${room}`,
            sound: true,
            data: { bookingId },
        },

        trigger: {
            type: Notifications.SchedulableTriggerInputTypes
                .TIME_INTERVAL,
            seconds: 10,
            repeats: false,
            channelId: 'reminders',
        },
    });

    return true;
}