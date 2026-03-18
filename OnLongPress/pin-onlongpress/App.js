import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function App() {
  const [markers, setMarkers] = useState([]);

  const locations = [
    {
      id: 1,
      title: "Casa",
      description: "Onde eu moro",
      latitude: -21.750446893724497,
      longitude: -43.33336329835905,
    },
    {
      id: 2,
      title: "São Januário",
      description: "Vasco da Gama",
      latitude: -22.89070164548005, 
      longitude: -43.22837112216689,
    },
    {
      id: 3,
      title: "Faculdade",
      description: "Local de estudo",
      latitude: -21.762700403517055, 
      longitude: -43.35309743043538,
    },
    {
      id: 4,
      title: "Academia",
      description: "Treino diário",
      latitude: -21.754347390710034, 
      longitude: -43.344100738278485,
    },
    {
      id: 5,
      title: "Maracanã",
      description: "Lazer e futebol",
      latitude: -22.912150657524595, 
      longitude: -43.22988421571011,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -21.762700403517055,
          longitude: -43.35309743043538,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        onLongPress={(event) => {
          const { latitude, longitude } = event.nativeEvent.coordinate;

          const newMarker = {
            id: Date.now(),
            latitude,
            longitude,
          };

          setMarkers([...markers, newMarker]);
        }}
      >
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            coordinate={{
              latitude: loc.latitude,
              longitude: loc.longitude,
            }}
            title={`${loc.icon} ${loc.title}`}
            description={loc.description}
          />
        ))}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            title="Ponto selecionado"
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});