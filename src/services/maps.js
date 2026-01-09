import { Loader } from '@googlemaps/js-api-loader'
import { MAPS_CONFIG } from '../config/api'

let googleMapsInstance = null
let mapInstance = null

// Initialize Google Maps
export const initGoogleMaps = async () => {
    if (googleMapsInstance) {
        return googleMapsInstance
    }

    const loader = new Loader({
        apiKey: MAPS_CONFIG.API_KEY,
        version: 'weekly',
        libraries: ['places', 'geometry']
    })

    try {
        googleMapsInstance = await loader.load()
        return googleMapsInstance
    } catch (error) {
        console.error('Error loading Google Maps:', error)
        throw error
    }
}

// Create map instance
export const createMap = async (elementId, options = {}) => {
    const google = await initGoogleMaps()

    const mapOptions = {
        center: options.center || MAPS_CONFIG.DEFAULT_CENTER,
        zoom: options.zoom || MAPS_CONFIG.DEFAULT_ZOOM,
        styles: MAPS_CONFIG.STYLES,
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
        ...options
    }

    const mapElement = document.getElementById(elementId)
    if (!mapElement) {
        throw new Error(`Map element with id '${elementId}' not found`)
    }

    mapInstance = new google.maps.Map(mapElement, mapOptions)
    return mapInstance
}

// Add marker to map
export const addMarker = (map, position, options = {}) => {
    const google = window.google

    const markerOptions = {
        position,
        map,
        animation: google.maps.Animation.DROP,
        ...options
    }

    const marker = new google.maps.Marker(markerOptions)

    // Add info window if content provided
    if (options.infoContent) {
        const infoWindow = new google.maps.InfoWindow({
            content: options.infoContent
        })

        marker.addListener('click', () => {
            infoWindow.open(map, marker)
        })
    }

    return marker
}

// Add multiple parking lot markers
export const addParkingMarkers = (map, parkingLots) => {
    const markers = []

    parkingLots.forEach((lot) => {
        const icon = getParkingIcon(lot.status)

        const infoContent = `
      <div style="padding: 10px; max-width: 250px;">
        <h3 style="margin: 0 0 8px 0; color: #1a1a1a;">${lot.name}</h3>
        <p style="margin: 4px 0; color: #666;">
          <strong>ID:</strong> ${lot.id}<br>
          <strong>Zone:</strong> ${lot.zone}<br>
          <strong>Capacity:</strong> ${lot.current}/${lot.max}<br>
          <strong>Status:</strong> <span style="color: ${getStatusColor(lot.status)}; font-weight: bold;">${lot.status.toUpperCase()}</span><br>
          <strong>Contractor:</strong> ${lot.contractor}<br>
          <strong>Revenue:</strong> ₹${lot.revenue.toLocaleString()}
        </p>
      </div>
    `

        const marker = addMarker(map, lot.position, {
            icon,
            title: lot.name,
            infoContent
        })

        markers.push({ marker, lot })
    })

    return markers
}

// Get parking icon based on status
const getParkingIcon = (status) => {
    const colors = {
        ok: '#10b981',      // Green
        warning: '#f59e0b', // Orange
        violation: '#ef4444', // Red
        offline: '#6b7280'  // Gray
    }

    const color = colors[status] || colors.ok

    return {
        path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
        fillColor: color,
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2,
        scale: 1.5,
        anchor: { x: 12, y: 24 }
    }
}

// Get status color
const getStatusColor = (status) => {
    const colors = {
        ok: '#10b981',
        warning: '#f59e0b',
        violation: '#ef4444',
        offline: '#6b7280'
    }
    return colors[status] || colors.ok
}

// Get user's current location
export const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser'))
            return
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                })
            },
            (error) => {
                reject(error)
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        )
    })
}

// Calculate distance between two points
export const calculateDistance = (point1, point2) => {
    const google = window.google
    if (!google) return null

    const distance = google.maps.geometry.spherical.computeDistanceBetween(
        new google.maps.LatLng(point1.lat, point1.lng),
        new google.maps.LatLng(point2.lat, point2.lng)
    )

    // Return distance in kilometers
    return (distance / 1000).toFixed(2)
}

// Find nearest parking lot
export const findNearestParking = async (parkingLots) => {
    try {
        const userLocation = await getCurrentLocation()

        let nearest = null
        let minDistance = Infinity

        parkingLots.forEach((lot) => {
            const distance = calculateDistance(userLocation, lot.position)
            if (distance < minDistance && lot.status !== 'offline') {
                minDistance = distance
                nearest = { ...lot, distance }
            }
        })

        return nearest
    } catch (error) {
        console.error('Error finding nearest parking:', error)
        return null
    }
}

// Search places
export const searchPlaces = async (query, location = MAPS_CONFIG.DEFAULT_CENTER) => {
    const google = await initGoogleMaps()

    return new Promise((resolve, reject) => {
        const service = new google.maps.places.PlacesService(document.createElement('div'))

        const request = {
            query,
            location: new google.maps.LatLng(location.lat, location.lng),
            radius: 5000
        }

        service.textSearch(request, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK) {
                resolve(results)
            } else {
                reject(new Error(`Places search failed: ${status}`))
            }
        })
    })
}

// Get directions
export const getDirections = async (origin, destination) => {
    const google = await initGoogleMaps()

    const directionsService = new google.maps.DirectionsService()

    return new Promise((resolve, reject) => {
        directionsService.route(
            {
                origin,
                destination,
                travelMode: google.maps.TravelMode.DRIVING
            },
            (result, status) => {
                if (status === google.maps.DirectionsStatus.OK) {
                    resolve(result)
                } else {
                    reject(new Error(`Directions request failed: ${status}`))
                }
            }
        )
    })
}

// Display directions on map
export const displayDirections = async (map, origin, destination) => {
    const google = window.google
    const directionsRenderer = new google.maps.DirectionsRenderer()
    directionsRenderer.setMap(map)

    try {
        const result = await getDirections(origin, destination)
        directionsRenderer.setDirections(result)
        return result
    } catch (error) {
        console.error('Error displaying directions:', error)
        throw error
    }
}

export default {
    initGoogleMaps,
    createMap,
    addMarker,
    addParkingMarkers,
    getCurrentLocation,
    calculateDistance,
    findNearestParking,
    searchPlaces,
    getDirections,
    displayDirections
}
