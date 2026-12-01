import { GoogleMaps } from 'expo-maps';
import { Platform, StyleSheet, Text } from "react-native";
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import Ionicons from '@react-native-vector-icons/ionicons/static';
import { Image, ImageRef, useImage } from 'expo-image';

export default function MapScreen(){
  
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);
   const icon = useImage(require('../../../assets/images/ellipse.svg'), {maxWidth: 48, maxHeight: 48});

  useEffect(() => {
    async function getCurrentLocation() {
      const servicesEnabled = await Location.hasServicesEnabledAsync()
      if(servicesEnabled) {
        let {status} = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted'){  // !== checks both type and value instead of just value
          console.log('Permission to access location was denied');
          return <Text>{"ForegroundPermissionsFailed.."}</Text>;
        } // call enableNetworkProviderAsync()?
      } else {
        console.error("Location services not enabled");
        console.log('Location services are not enabled');
        return <Text>{"LocationServicesNotEnabled.."}</Text>;
      }
  
      console.log("Now Checking for location")
      let location = await Location.getCurrentPositionAsync(
        {accuracy: Location.Accuracy.Low,
          mayShowUserSettingsDialog: true
        }
      );

      setLocation(location);
    }
  
    getCurrentLocation();
  }, []);

  console.log("Showing location not within useEffect");
  console.log(location?.coords.latitude);
  console.log(location?.coords.longitude);
  
  let text = 'Waiting...'
  if(errMsg){
    text = errMsg; 
  } else if (location){
    text = JSON.stringify(location);
  }

  if (!location) {
    return <Text>{errMsg}</Text>
  }

  let latitude = location?.coords.latitude
  let longitude = location?.coords.longitude

  if(Platform.OS === 'android') return <GoogleMaps.View style={styles.container} cameraPosition={{
    coordinates: {
      latitude: latitude,
      longitude: longitude,
    },
    zoom: 15,
  }} markers={
    [{
      coordinates: {latitude: latitude, longitude: longitude},
      icon: icon ?? undefined,
    }]
  }/> // userLocation={}/>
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
