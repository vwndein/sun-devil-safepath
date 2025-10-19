<Map
  center={[33.4478, -111.9267]}
  zoom={15}
  markers={campusLocations}
  selectedRoute={activeRoute}
  showLightingOverlay={lightingEnabled}
  onMarkerClick={(location) => showLocationDetail(location)}
  onMapClick={() => clearSelection()}
/>;
