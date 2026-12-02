// This needs to be a seperate file and needs to be called before navigation begins so import
// this into the app/_layout.tsx

import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const LOCATION_TASK_NAME = 'background-location-task';

// need to request permissions up here?
const requestPermissions = async() => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted'){
        return;
    }
    const { status: backgroundStatus } = await Location.getBackgroundPermissionsAsync();
    if (backgroundStatus !== 'granted'){
        return;
    }
    await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.Balanced;
    });
};

// This task needs to be called in global scope, not in a REACT component
TaskManager.defineTask(LOCATION_TASK_NAME, ({data, error}) => {
    if (error) {
        return;
    }
    if (data) {
        const { locations } = data;
        // DO something with locations captured in background
    }
});