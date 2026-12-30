# Boo Alert

*A little warning. A lot of love.*

A dark-mode cycle reminder for partners, with optional playful alerts at seven, four and two days before the estimated start and on the day itself. Use with permission. Dates are estimates.

<img src='preview.png' width='320' alt='Boo Alert demo with four days remaining'>

Open www/index.html in Chrome to try the demo. No server or account required. The preview exports 24 playful reminders or six discreet calendar events. Import once, check alerts and delete old events from your calendar after changing dates. Calendar providers may sync them.

## Build from source
Use Node 26 and npm. From this directory run

    npm ci
    npm run build

For Android with Android Studio and SDK 37

    npx cap add android
    node icons.cjs
    npx cap open android

For iPhone on macOS with Xcode

    npx cap add ios
    node icons.cjs
    npx cap open ios

Select a signing team and a device in Xcode. Use your own app ID before distributing. Platform directories are generated locally. After changes run npm run build and npx cap sync. Run npm test with Chrome installed for the web smoke test.

## On a phone
Enter the most recent start date and typical interval with permission. Allow notifications. Saving schedules the next 24 Boo alerts or six single check-ins, skipping elapsed alert times. Save again each cycle and after changing time zones. Device settings may delay alerts. Test on a real device by entering a start 25 days ago, 28 days per cycle, three days notice and a time several minutes ahead. Check delivery with the screen locked, then test cancellation.

The estimate uses calendar arithmetic only. It cannot predict moods, fertility or actual timing. No partner account or remote sync. Data is in local WebView storage without an app passcode or additional encryption. Device backups may include it. Deleting data cancels pending app alerts. Clear delivered notifications separately. Review privacy, backups, localization, signing and notification behavior on both platforms before release.
Android build note: Install JDK 21 for the notifications plugin. The bundled debug APK was built with Android Studio JBR 25 by changing jvmToolchain(21) to jvmToolchain(25) in node_modules/@capacitor/local-notifications/android/build.gradle after npm ci.



