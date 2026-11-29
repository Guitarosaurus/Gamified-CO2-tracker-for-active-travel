import { GoogleMaps } from 'expo-maps';
import { Platform, StyleSheet, Text } from "react-native";
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export default function MapScreen(){
  
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);
    

  useEffect(() => {
    async function getCurrentLocation() {
      const servicesEnabled = await Location.hasServicesEnabledAsync()
      if(servicesEnabled) {
        let {status} = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted'){  // !== checks both type and value instead of just value
          setErrMsg('Permission to access location was denied');
          return <Text>{"ForegroundPermissionsFailed.."}</Text>;
        }
      } else {
        console.error("Location services not enabled");
        setErrMsg('Location services are not enabled');
        return <Text>{"LocationServicesNotEnabled.."}</Text>;
      }
  
      <Text>{"Now Checking for location"}</Text>
      let location = await Location.getCurrentPositionAsync(
        {accuracy: Location.Accuracy.Low,
          mayShowUserSettingsDialog: true
        }
      );
      setLocation(location);
      console.log(location.coords.latitude);
      console.log(location.coords.longitude);
    }
  
    getCurrentLocation();
  }, []);
  
  let text = 'Waiting...'
  if(errMsg){
    text = errMsg; 
  } else if (location){
    text = JSON.stringify(location);
  }

  if (!location) {
    return <Text>{"Rendering the map..."}</Text>
  }

  let latitude = location?.coords.latitude
  let longitude = location?.coords.longitude

  if(Platform.OS === 'android') return <GoogleMaps.View style={styles.container} cameraPosition={{
    coordinates: {
      latitude: latitude,
      longitude: longitude,
    },
    zoom: 12,
  }}/> // userLocation={}/>
  else {
    return <text>The map cannot be loaded for this platform</text>
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: '#fff',
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
