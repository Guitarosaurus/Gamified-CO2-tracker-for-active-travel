// This needs to be a seperate file and needs to be called before navigation begins so import
// this into the app/_layout.tsx

import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const LOCATION_TASK_NAME = 'background-location-task';

// need to request permissions up here?
export const requestPermissions = async() => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted'){
        console.log("Foreground permissions not granted");
        return false;
    }
    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus !== 'granted'){
        console.log("Background permissions not granted");
        return false;
    }
    console.log(backgroundStatus, "- Background location permission status");
    const started = await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 1000,
        distanceInterval: 1,
        foregroundService: {
            notificationTitle: "Route tracking active",
            notificationBody: "Locations is being recorded by my app in the background",
            notificationColor: "#0000FF"
        }
    });
    console.log("Location updates registered:", started);
    console.log(await TaskManager.getTaskOptionsAsync(LOCATION_TASK_NAME));

    const running = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
    console.log('Location task running: ', running);
};

// This task needs to be called in global scope, not in a REACT component
TaskManager.defineTask<{ locations: Location.LocationObject[] }>(LOCATION_TASK_NAME, async ({data, error}) => {
    if (error) {
        console.log(error);
        return;
    }
    if(data){
        // This logs very frequently
        const { locations } = data;
        // DO something with locations captured in background
        console.log('Received new locations', locations);
        const previousLocation = await Location.getLastKnownPositionAsync();
        if(locations[0] != previousLocation){
            console.log("You have moved!");
        }
    };
});

export default function getLocationPermissions(){
    requestPermissions();
}

export function stopLocationPermissions(){
    Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
    console.log("Stopping location updates");
}