# API utilizada

## Geocoding (búsqueda de ciudad)
GET https://geocoding-api.open-meteo.com/v1/search?name=<CITY>&count=5&language=es

**Ejemplo**
```
GET /v1/search?name=Bogota&count=5&language=es
```
**Respuesta (parcial)**
```json
{
  "results": [
    { "id": 123, "name": "Bogotá", "country": "Colombia", "latitude": 4.61, "longitude": -74.08 },
    { "id": 456, "name": "Bogota", "country": "USA", "latitude": 39.37, "longitude": -76.17 }
  ]
}
```

## Forecast (clima actual + 3 días)
GET https://api.open-meteo.com/v1/forecast?latitude=<LAT>&longitude=<LON>&current_weather=true&hourly=temperature_2m,relativehumidity_2m,weathercode&forecast_days=3&timezone=auto

**Ejemplo**
```
GET /v1/forecast?latitude=4.61&longitude=-74.08&current_weather=true&hourly=temperature_2m,relativehumidity_2m,weathercode&forecast_days=3&timezone=auto
```
**Respuesta (parcial)**
```json
{
  "current_weather": { "temperature": 18.3, "weathercode": 2 },
  "hourly": {
    "time": ["2025-09-30T12:00", "2025-09-30T13:00", "..."],
    "temperature_2m": [18.3, 18.1, "..."],
    "relativehumidity_2m": [70, 71, "..."]
  }
}
```
